import test from 'node:test'
import assert from 'node:assert/strict'
import { filterApplications, recruiterMetrics } from '../src/recruiterLogic.ts'

const rows = [
  { id: 1, vacancy_id: 10, title: 'Backend Engineer', candidate: 'Alex Morgan', status: 'submitted', cv_version_id: 1, validated: true, created_at: '2026-11-01T23:59:59Z', assessments: [{ id: 1 }] },
  { id: 2, vacancy_id: 20, title: 'Data Engineer', candidate: 'Sam Taylor', status: 'under_review', cv_version_id: null, validated: false, created_at: '2026-11-02T00:00:00Z', assessments: [] },
  { id: 3, vacancy_id: 10, title: 'Backend Engineer', candidate: 'Maya Chen', status: 'under_review', shortlisted: true, cv_version_id: 3, validated: true, created_at: '2026-11-03T12:00:00Z', assessments: [] },
]
const defaults = { query: '', status: 'all', vacancyId: 'all', cv: 'all', assessment: 'all', from: '', to: '' }
const ids = filters => filterApplications(rows, { ...defaults, ...filters }).map(row => row.id)

test('inbox filters combine without ranking or mutating the input', () => {
  assert.deepEqual(ids({ query: '  BACKEND ', vacancyId: '10', cv: 'validated' }), [1, 3])
  assert.deepEqual(ids({ query: 'maya', status: 'under_review' }), [3])
  assert.deepEqual(ids({ status: 'submitted', cv: 'awaiting' }), [])
  assert.deepEqual(rows.map(row => row.id), [1, 2, 3])
})

test('CV and assessment availability filter independently', () => {
  assert.deepEqual(ids({ cv: 'awaiting' }), [2])
  assert.deepEqual(ids({ assessment: 'available' }), [1])
  assert.deepEqual(ids({ assessment: 'none', cv: 'validated' }), [3])
  assert.deepEqual(filterApplications([{ ...rows[1], cv_version_id: 2 }], { ...defaults, cv: 'pending' }).map(r => r.id), [2])
})

test('date bounds include the entire UTC day', () => {
  assert.deepEqual(ids({ from: '2026-11-01', to: '2026-11-01' }), [1])
  assert.deepEqual(ids({ from: '2026-11-02', to: '2026-11-03' }), [2, 3])
  assert.deepEqual(ids({ from: '2026-11-04' }), [])
})

test('dashboard metrics count applications and handle empty workspaces', () => {
  assert.deepEqual(recruiterMetrics({ applications: rows }), { total: 3, awaiting: 1, shortlisted: 1, assessed: 1 })
  assert.deepEqual(recruiterMetrics({ applications: [] }), { total: 0, awaiting: 0, shortlisted: 0, assessed: 0 })
})
