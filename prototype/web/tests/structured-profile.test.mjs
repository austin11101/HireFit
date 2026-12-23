import test from 'node:test'
import assert from 'node:assert/strict'
import { profileSections, profileCompletion, validateProfileValue } from '../src/candidateProfileFields.ts'

const empty = () => ({ revision: 'initial', personal: {}, summary: {}, experience: [], education: [], skills: [], projects: [] })
test('structured sections include repeatable professional records', () => {
  assert.deepEqual(profileSections.filter(s => s.singular).map(s => s.id), ['experience', 'education', 'skills', 'projects'])
})
test('date, required field and experience validation', () => {
  assert.ok(validateProfileValue('experience', {}).employer)
  assert.ok(validateProfileValue('projects', { start_date: '2025-01-01', end_date: '2024-01-01' }).end_date)
  assert.ok(validateProfileValue('education', { current: true, end_date: '2025-01-01' }).end_date)
  assert.ok(validateProfileValue('skills', { name: 'PHP', years: -1 }).years)
  assert.deepEqual(validateProfileValue('projects', { name: '', description: '' }), {})
})
test('completion is descriptive and does not require projects or CV validation', () => {
  const profile = empty()
  assert.equal(profileCompletion(profile), 0)
  profile.personal = { display_name: 'Candidate' }
  profile.skills = [{ id: '1', source: 'candidate_entered', name: 'PHP' }]
  assert.equal(profileCompletion(profile), 33)
})
