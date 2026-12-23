import type { Application, Workspace } from './types'

export type InboxFilters = {
  query: string
  status: string
  vacancyId: string | number
  cv: string
  assessment: string
  from: string
  to: string
}

export function filterApplications(applications: Application[], filters: InboxFilters): Application[] {
  const query = filters.query.trim().toLowerCase()
  return applications.filter(app => {
    const date = app.created_at?.slice(0, 10)
    return (!query || [app.candidate, app.title, String(app.id)].some(v => v.toLowerCase().includes(query))) &&
      (filters.status === 'all' || app.status === filters.status) &&
      (String(filters.vacancyId) === 'all' || String(app.vacancy_id) === String(filters.vacancyId)) &&
      (filters.cv === 'all' || (filters.cv === 'validated' ? app.validated === true :
        filters.cv === 'pending' ? !!app.cv_version_id && !app.validated : !app.cv_version_id)) &&
      (filters.assessment === 'all' || (filters.assessment === 'available' ? app.assessments.length > 0 : app.assessments.length === 0)) &&
      (!filters.from || (!!date && date >= filters.from)) &&
      (!filters.to || (!!date && date <= filters.to))
  })
}

export function recruiterMetrics(workspace: Workspace) {
  const apps = workspace.applications
  return {
    total: apps.length,
    awaiting: apps.filter(a => a.status === 'submitted').length,
    shortlisted: apps.filter(a => a.shortlisted === true).length,
    assessed: apps.filter(a => a.assessments.length > 0).length,
  }
}
