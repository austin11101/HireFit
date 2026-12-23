export type ProfileValue = Record<string, string | boolean | number | null | undefined>
export type ProfileSection = 'personal' | 'summary' | 'experience' | 'education' | 'skills' | 'projects'
export type ProfileEntry = ProfileValue & { id: string; source: string }
export type StructuredProfile = { revision: string; personal: ProfileValue; summary: ProfileValue;
  experience: ProfileEntry[]; education: ProfileEntry[]; skills: ProfileEntry[]; projects: ProfileEntry[] }
type Field = { key: string; label: string; type?: 'text' | 'textarea' | 'date' | 'checkbox' | 'number' | 'select'; options?: string[]; required?: boolean }
export const profileSections: { id: ProfileSection; label: string; singular?: string; fields: Field[] }[] = [
  { id: 'personal', label: 'Personal details', fields: [
    { key: 'display_name', label: 'Display name' }, { key: 'first_name', label: 'First name' }, { key: 'last_name', label: 'Surname' },
    { key: 'phone', label: 'Phone number' }, { key: 'location', label: 'Current location' }] },
  { id: 'summary', label: 'Professional summary', fields: [{ key: 'headline', label: 'Professional headline' },
    { key: 'description', label: 'About me and professional background', type: 'textarea' }] },
  { id: 'experience', label: 'Work experience', singular: 'experience', fields: [
    { key: 'employer', label: 'Employer', required: true }, { key: 'title', label: 'Job title', required: true },
    { key: 'employment_type', label: 'Employment type' }, { key: 'start_date', label: 'Start date', type: 'date' },
    { key: 'end_date', label: 'End date', type: 'date' }, { key: 'current', label: 'Currently working here', type: 'checkbox' },
    { key: 'description', label: 'Responsibilities and achievements', type: 'textarea' }, { key: 'technologies', label: 'Technologies and skills used' }] },
  { id: 'education', label: 'Education', singular: 'qualification', fields: [
    { key: 'institution', label: 'Institution', required: true }, { key: 'qualification', label: 'Qualification', required: true },
    { key: 'field', label: 'Field of study' }, { key: 'start_date', label: 'Start date', type: 'date' },
    { key: 'end_date', label: 'Completion date', type: 'date' }, { key: 'current', label: 'Currently studying', type: 'checkbox' },
    { key: 'description', label: 'Additional information', type: 'textarea' }] },
  { id: 'skills', label: 'Skills', singular: 'skill', fields: [{ key: 'name', label: 'Skill', required: true },
    { key: 'category', label: 'Category', type: 'select', options: ['technical', 'professional'] },
    { key: 'proficiency', label: 'Proficiency' }, { key: 'years', label: 'Years of experience', type: 'number' }] },
  { id: 'projects', label: 'Projects', singular: 'project', fields: [{ key: 'name', label: 'Project name' },
    { key: 'description', label: 'Description', type: 'textarea' }, { key: 'contribution', label: 'Your contribution', type: 'textarea' },
    { key: 'technologies', label: 'Technologies and skills used' }, { key: 'start_date', label: 'Start date', type: 'date' },
    { key: 'end_date', label: 'End date', type: 'date' }] },
]

export function validateProfileValue(section: ProfileSection, value: ProfileValue): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const field of profileSections.find(s => s.id === section)!.fields) {
    if (field.required && !String(value[field.key] ?? '').trim()) errors[field.key] = `${field.label} is required.`
  }
  if (value.current && value.end_date) errors.end_date = 'Current entries cannot have an end date.'
  else if (value.start_date && value.end_date && String(value.end_date) < String(value.start_date)) errors.end_date = 'End date must be on or after the start date.'
  if (value.years != null && value.years !== '' && (!Number.isFinite(Number(value.years)) || Number(value.years) < 0 || Number(value.years) > 99)) errors.years = 'Enter a number from 0 to 99.'
  return errors
}

export function profileCompletion(profile: StructuredProfile): number {
  const completed = profileSections.filter(s => s.singular ? Array.isArray(profile[s.id]) && (profile[s.id] as ProfileEntry[]).length > 0 :
    Object.values(profile[s.id]).some(v => typeof v === 'string' && v.trim() !== '')).length
  return Math.round(completed / profileSections.length * 100)
}
