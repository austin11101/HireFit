export function normalizeProfileName(value: string): string { return value.trim() }

// Guidance is informational and never used for application or assessment eligibility.
export function profileGuidance(name: string) {
  return [
    { label: 'Account name', state: normalizeProfileName(name) ? 'Provided' : 'Needs attention' },
    { label: 'Professional summary', state: 'Editing pending' },
    { label: 'Skills and qualifications', state: 'Editing pending' },
    { label: 'Employment history', state: 'Editing pending' },
    { label: 'Projects and contributions', state: 'Editing pending' },
  ]
}
