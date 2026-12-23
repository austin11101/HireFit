import test from 'node:test'
import assert from 'node:assert/strict'
import { RequestGeneration, SessionEpoch } from '../src/requestGeneration.ts'

test('a cross-tab identity change invalidates pending account responses', () => {
  const epoch = new SessionEpoch()
  const pending = epoch.current()
  epoch.invalidate()
  assert.equal(epoch.isCurrent(pending), false)
  assert.equal(epoch.isCurrent(epoch.current()), true)
})

test('changing identity invalidates pending session and workspace responses', () => {
  const requests = new RequestGeneration()
  const session = requests.currentSession()
  const workspace = requests.beginWorkspace()
  requests.invalidateSession()
  assert.equal(requests.isCurrentSession(session), false)
  assert.equal(requests.isCurrentWorkspace(workspace), false)
  assert.equal(requests.isCurrentSession(requests.currentSession()), true)
})

test('older workspace responses cannot replace a newer refresh', () => {
  const requests = new RequestGeneration()
  const first = requests.beginWorkspace()
  const second = requests.beginWorkspace()
  assert.equal(requests.isCurrentWorkspace(first), false)
  assert.equal(requests.isCurrentWorkspace(second), true)
})
