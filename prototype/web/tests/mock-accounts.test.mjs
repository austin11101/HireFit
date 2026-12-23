import test from 'node:test'
import assert from 'node:assert/strict'
import { demoAccounts, mockAccountFor, mockEmail, mockPassword } from '../src/demoAccounts.ts'

test('each demo credential resolves to its own prototype identity', () => {
  assert.equal(new Set(demoAccounts.map(account => mockEmail(account.token))).size, 8)
  for (const account of demoAccounts) {
    assert.equal(mockAccountFor(mockEmail(account.token).toUpperCase(), mockPassword), account)
  }
})

test('mock login rejects unknown emails and invalid passwords', () => {
  assert.equal(mockAccountFor('unknown@hirefit.example.test', mockPassword), undefined)
  assert.equal(mockAccountFor(mockEmail(demoAccounts[0].token), 'wrong'), undefined)
})
