import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeProfileName, profileGuidance } from '../src/profileLogic.ts'
import { authRequest, AuthRequestError } from '../src/authClient.ts'

test('profile names are trimmed without inventing components', () => {
  assert.equal(normalizeProfileName('  Ada Example  '), 'Ada Example')
  assert.equal(normalizeProfileName('  '), '')
})

test('guidance distinguishes missing account information from unavailable sections', () => {
  assert.equal(profileGuidance(' ')[0].state, 'Needs attention')
  assert.equal(profileGuidance('Ada')[0].state, 'Provided')
  assert.ok(profileGuidance('Ada').slice(1).every(section => section.state === 'Editing pending'))
})

test('profile validation and conflict responses retain their status and field errors', async () => {
  const original = globalThis.fetch
  try {
    globalThis.fetch = async url => url.endsWith('/csrf')
      ? { ok: true, json: async () => ({ token: 'synthetic' }) }
      : { ok: false, status: 422, json: async () => ({ message: 'Invalid', errors: { name: ['Name is required.'] } }) }
    await assert.rejects(authRequest('profile', { name: '' }, 'PUT'), e =>
      e instanceof AuthRequestError && e.status === 422 && e.fields.name[0] === 'Name is required.')
    globalThis.fetch = async () => ({ ok: false, status: 409, json: async () => ({ message: 'Conflict' }) })
    await assert.rejects(authRequest('me'), e => e instanceof AuthRequestError && e.status === 409)
  } finally { globalThis.fetch = original }
})
