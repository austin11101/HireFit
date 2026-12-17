import { useState } from 'react'
import type { Application, Workspace } from './types'

export type Page = 'dashboard' | 'profile' | 'cv' | 'jobs' | 'vacancies' | 'applications' | 'notifications'
const paths: Record<Page, string> = {
  dashboard: 'M3 10l9-7 9 7v10H3z M9 20v-7h6v7',
  profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21a8 8 0 0 1 16 0',
  cv: 'M6 3h8l5 5v13H6z M14 3v6h5 M9 13h7 M9 17h7',
  jobs: 'M10 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14 M15 15l6 6',
  vacancies: 'M3 8h18v12H3z M8 8V5h8v3 M3 13h18',
  applications: 'M4 6h16v15H4z M8 3v6 M16 3v6 M4 11h16',
  notifications: 'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5z M10 20h4',
}
export function Icon({ name }: { name: Page | 'check' }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={name === 'check' ? 'M4 12l5 5L20 6' : paths[name]} />
  </svg>
}
export const labelStatus = (s: string) => s.replaceAll('_', ' ').replace(/^./, c => c.toUpperCase())

export function Dashboard({ workspace, navigate, open }: {
  workspace: Workspace; navigate: (page: Page) => void; open: (app: Application) => void
}) {
  const candidate = workspace.actor.role === 'candidate'
  const active = workspace.applications.filter(a => ['submitted', 'under_review', 'shortlisted', 'offered'].includes(a.status)).length
  return <>
    <div className="metric-grid">
      <div className="panel metric"><span>{candidate ? 'Active applications' : 'Incoming applications'}</span><strong>{active}</strong><button className="link-button" onClick={() => navigate('applications')}>View applications →</button></div>
      <div className="panel metric"><span>{candidate ? 'CV versions' : 'Organisation vacancies'}</span><strong>{candidate ? workspace.cvVersions.length : workspace.vacancies.length}</strong><button className="link-button" onClick={() => navigate(candidate ? 'cv' : 'vacancies')}>{candidate ? 'View my CVs' : 'View vacancies'} →</button></div>
      <div className="panel metric"><span>Assessments available</span><strong>{workspace.applications.reduce((n, a) => n + a.assessments.length, 0)}</strong><button className="link-button" onClick={() => navigate('applications')}>Review applications →</button></div>
    </div>
    {candidate && <div className="panel readiness">
      <div className="ring"><span>{workspace.cvVersions.some(v => v.validated) ? '✓' : '…'}</span></div>
      <div><div className="eyebrow">CV READINESS</div><h2>{workspace.cvVersions.some(v => v.validated) ? 'Validated CV available' : 'CV validation needed'}</h2>
        <p className="muted">A validated CV is required before an application can be assessed.</p>
        <button className="secondary" onClick={() => navigate('cv')}>View my CVs</button></div>
    </div>}
    <div className="panel">
      <div className="panel-heading"><h2>Recent applications</h2><button className="link-button" onClick={() => navigate('applications')}>View all →</button></div>
      {workspace.applications.length ? workspace.applications.slice(-5).reverse().map(app =>
        <button className="record-row" key={app.id} onClick={() => open(app)}>
          <span className="initial">{(candidate ? app.title : app.candidate).slice(0, 1)}</span>
          <span className="record-text"><strong>{app.title}</strong><small>{candidate ? 'Application #' + app.id : app.candidate}</small></span>
          <span className={'status ' + app.status}>{labelStatus(app.status)}</span>
        </button>) : <p className="muted">No applications yet.</p>}
    </div>
    {candidate && <div className="panel"><div className="panel-heading"><h2>Job opportunities</h2><button className="link-button" onClick={() => navigate('jobs')}>Explore jobs →</button></div>
      <div className="job-grid">{workspace.vacancies.slice(0, 3).map(job => <div className="job-card" key={job.id}><span className="initial">{job.title[0]}</span><h3>{job.title}</h3><button className="link-button" onClick={() => navigate('jobs')}>View opportunities →</button></div>)}</div>
    </div>}
  </>
}

export function PortalSection({ page, workspace, apply, attach, busy, open, viewVacancy }: {
  page: Page; workspace: Workspace; apply: (id: number) => void; attach: (id: number) => void; busy: boolean; open: (app: Application) => void; viewVacancy: (id: number) => void
}) {
  const [query, setQuery] = useState('')
  const candidate = workspace.actor.role === 'candidate'
  if (page === 'jobs' || page === 'vacancies') {
    const jobs = workspace.vacancies.filter(j => j.title.toLowerCase().includes(query.toLowerCase()))
    return <div className="panel"><div className="panel-heading"><h2>{candidate ? 'Available opportunities' : 'Organisation vacancies'}</h2><span className="count">{jobs.length}</span></div>
      <label className="field">Search vacancies<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by job title" /></label>
      <div className="job-grid">{jobs.map(job => {
        const existing = workspace.applications.find(a => a.vacancy_id === job.id && ['submitted', 'under_review', 'shortlisted', 'offered'].includes(a.status))
        return <div className="job-card" key={job.id}><span className="initial">{job.title[0]}</span><h3>{job.title}</h3>
          <p className="muted">{candidate ? 'Open opportunity' : 'Organisation vacancy'}</p>
          {candidate ? <button className="secondary" disabled={busy || !!existing} onClick={() => apply(job.id)}>{existing ? 'Application active' : 'Apply without CV'}</button>
            : <button className="secondary" onClick={() => viewVacancy(job.id)}>View applications</button>}
        </div>
      })}</div>{!jobs.length && <p className="muted">No matching vacancies.</p>}
    </div>
  }
  if (page === 'cv') return <div className="panel"><div className="panel-heading"><h2>Your CV versions</h2><span className="count">{workspace.cvVersions.length}</span></div>
    {workspace.cvVersions.map(cv => <div className="record-row" key={cv.id}><span className="initial"><Icon name="cv" /></span><span className="record-text"><strong>CV version {cv.version}</strong><small>Record #{cv.id}</small></span><span className="status">{cv.validated ? 'Validated' : 'Awaiting validation'}</span></div>)}
    <h3>Attach a synthetic CV</h3><p className="muted">Choose an active application to attach a new validated demo version.</p>
    {workspace.applications.filter(a => ['submitted', 'under_review', 'shortlisted', 'offered'].includes(a.status)).map(app =>
      <div className="record-row" key={app.id}><span className="record-text"><strong>{app.title}</strong><small>Application #{app.id}</small></span><button className="secondary" disabled={busy} onClick={() => attach(app.id)}>Attach version</button></div>)}
  </div>
  if (page === 'notifications') return <div className="panel"><h2>Application activity</h2>
    {workspace.applications.length ? workspace.applications.map(app => <button className="record-row" key={app.id} onClick={() => open(app)}>
      <span className="initial"><Icon name="notifications" /></span><span className="record-text"><strong>{app.title}</strong><small>{candidate ? 'Your application' : app.candidate}</small></span><span className="status">{labelStatus(app.status)}</span>
    </button>) : <p className="muted">No application activity yet.</p>}
  </div>
  return <div className="panel"><h2>Profile overview</h2><div className="record-row"><span className="initial">{workspace.actor.name[0]}</span><span className="record-text"><strong>{workspace.actor.name}</strong><small>Candidate demo profile</small></span></div>
    <p className="muted">CV versions and validation are available from My CV.</p></div>
}
