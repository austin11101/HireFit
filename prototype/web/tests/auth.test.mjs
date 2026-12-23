import test from 'node:test'
import assert from 'node:assert/strict'
import { authRequest } from '../src/authClient.ts'
import { entryPath, initialAuthRoute } from '../src/authRoute.ts'

const response = (status, data) => ({ ok: status >= 200 && status < 300, status, json: async () => data })

test('auth writes obtain a CSRF token and send same-origin credentials', async () => {
  const original = globalThis.fetch
  const calls = []
  globalThis.fetch = async (url, options) => {
    calls.push([url, options])
    return calls.length === 1 ? response(200, { token: 'synthetic-token' }) : response(200, { user: { id: 1 } })
  }
  try {
    assert.deepEqual(await authRequest('profile', { name: 'Test' }, 'PUT'), { user: { id: 1 } })
    assert.equal(calls[0][0], '/api/v1/auth/csrf')
    assert.equal(calls[1][1].method, 'PUT')
    assert.equal(calls[1][1].credentials, 'same-origin')
    assert.equal(calls[1][1].headers['X-CSRF-TOKEN'], 'synthetic-token')
  } finally { globalThis.fetch = original }
})

test('CSRF failure prevents credential submission', async () => {
  const original = globalThis.fetch
  let calls = 0
  globalThis.fetch = async () => { calls++; return response(503, {}) }
  try {
    await assert.rejects(authRequest('login', { email: 'test@example.invalid', password: 'synthetic' }), /secure session/)
    assert.equal(calls, 1)
  } finally { globalThis.fetch = original }
})

test('expired sessions receive a safe retry message', async () => {
  const original = globalThis.fetch
  globalThis.fetch = async () => response(419, {})
  try { await assert.rejects(authRequest('me'), /Session expired/) }
  finally { globalThis.fetch = original }
})

test('reset and verification parameters are accepted only on their routes', () => {
  assert.deepEqual(initialAuthRoute('/reset-password', '?token=test&email=a%40example.invalid'),
    { mode: 'reset-password', token: 'test', email: 'a@example.invalid', verified: false })
  assert.deepEqual(initialAuthRoute('/login', '?verified=1&token=ignored'),
    { mode: 'login', token: '', email: '', verified: true })
  assert.deepEqual(initialAuthRoute('/', '?token=ignored'),
    { mode: 'landing', token: '', email: '', verified: false })
})

test('account and profile routes resolve independently of demo identity', () => {
  assert.equal(initialAuthRoute('/workspace', '').mode, 'account')
  assert.equal(initialAuthRoute('/profile', '').mode, 'profile')
  assert.equal(initialAuthRoute('/register', '').mode, 'register')
  assert.equal(initialAuthRoute('/forgot-password', '').mode, 'forgot-password')
  assert.equal(entryPath('account'), '/workspace')
  assert.equal(entryPath('profile'), '/profile')
})

test('failed authentication preserves field errors without exposing a session', async () => {
  const original = globalThis.fetch
  globalThis.fetch = async () => response(422, { message: 'Invalid input.', errors: { email: ['Invalid email.'] } })
  try {
    await assert.rejects(authRequest('me'), error => error.status === 422 && error.fields.email[0] === 'Invalid email.')
  } finally { globalThis.fetch = original }
})

test('profile writes pass cancellation through both CSRF and write requests', async () => {
  const original = globalThis.fetch
  const controller = new AbortController()
  const signals = []
  globalThis.fetch = async (_url, options) => {
    signals.push(options.signal)
    return signals.length === 1 ? response(200, { token: 'synthetic' }) : response(200, { user: { id: 1 } })
  }
  try {
    await authRequest('profile', { name: 'Synthetic' }, 'PUT', controller.signal)
    assert.deepEqual(signals, [controller.signal, controller.signal])
  } finally { globalThis.fetch = original }
})

test('cancelled profile response cannot expire a newer session', async () => {
  const original = globalThis.fetch
  const originalWindow = globalThis.window
  const controller = new AbortController()
  let calls = 0
  let expired = 0
  globalThis.window = { dispatchEvent: () => { expired++ } }
  globalThis.fetch = async () => {
    if (++calls === 1) return response(200, { token: 'synthetic' })
    controller.abort()
    return response(401, {})
  }
  try {
    await assert.rejects(authRequest('profile', {}, 'PUT', controller.signal))
    assert.equal(expired, 0)
  } finally {
    globalThis.fetch = original
    if (originalWindow === undefined) delete globalThis.window
    else globalThis.window = originalWindow
  }
})
