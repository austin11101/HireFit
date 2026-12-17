import test from 'node:test'
import assert from 'node:assert/strict'
import { formatScore, categoryLabels } from '../src/api.ts'

test('scores preserve zero and display missing values distinctly', () => {
  assert.equal(formatScore(0), '0')
  assert.equal(formatScore(null), '—')
  assert.equal(formatScore(83.333333), '83.33')
})

test('all five scoring categories have labels', () => {
  assert.deepEqual(Object.keys(categoryLabels), ['skills', 'experience', 'education', 'responsibilities', 'additional'])
})
