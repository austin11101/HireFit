export type Category = {
  weight: number
  score: number | null
  coverage: number | null
  evaluatedWeight?: number
  applicableWeight?: number
  requirements?: Requirement[]
}
export type Requirement = {
  id: string
  label: string
  priority: string
  status: string
  references: string[]
}
export type Result = {
  overall: number | null
  complete: boolean
  categories: Record<string, Category>
  mandatoryGaps?: Requirement[]
  projectMetrics?: {
    direct: number
    related: number
    coverage: number | null
    projects: Record<string, { kind: string; references: string[] }>
  }
  relevantDurationDays?: number
}
export type Assessment = {
  id: number
  cvVersionId: number
  configurationVersion: string
  vacancyVersion?: number | null
  processingStatus?: string
  createdAt: string
  result: Result
}
export type Application = {
  id: number
  vacancy_id: number
  title: string
  candidate: string
  status: string
  cv_version_id: number | null
  cv_version: number | null
  validated: boolean | null
  shortlisted?: boolean
  offer_deadline?: string | null
  assessments: Assessment[]
  created_at?: string
  updated_at?: string
}
export type Workspace = {
  actor: { name: string; role: 'candidate' | 'recruiter'; canManageLifecycleExceptions?: boolean }
  applications: Application[]
  vacancies: { id: number; title: string; status?: string }[]
  cvVersions: { id: number; version: number; validated: boolean }[]
  currentCvId?: number | null
}
