import test from 'node:test'
import assert from 'node:assert/strict'
import { availableMvpRoles, authorisedWorkspace } from '../src/mvpAccess.ts'

const user = { id: 1, name: 'Synthetic', email: 'synthetic@example.test', verified: true,
  profileRevision: 'test', role: null, workspaceEligible: true, workspaceRoles: ['candidate'] }

test('MVP access is disabled by default and filters unknown roles', () => {
  assert.deepEqual(availableMvpRoles(null), [])
  assert.deepEqual(availableMvpRoles({ enabled: false, availableRoles: ['admin'] }), [])
  assert.deepEqual(availableMvpRoles({ enabled: true, availableRoles: ['candidate', 'unknown'] }), ['candidate'])
})

test('selected labels cannot grant workspace access', () => {
  assert.equal(authorisedWorkspace(user, 'admin'), null)
  assert.equal(authorisedWorkspace(user, 'candidate'), 'candidate')
  assert.equal(authorisedWorkspace({ ...user, verified: false }, 'candidate'), null)
  assert.equal(authorisedWorkspace({ ...user, workspaceEligible: false }, null), null)
  assert.equal(authorisedWorkspace({ ...user, workspaceRoles: [] }, null), null)
  assert.equal(authorisedWorkspace(null, 'admin'), null)
})
