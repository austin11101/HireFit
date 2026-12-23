import { useState } from 'react'
import type { Application, Workspace } from './types'

export type Page = 'dashboard' | 'profile' | 'cv' | 'jobs' | 'jobfit' | 'vacancies' | 'applications' | 'notifications' | 'organisation' | 'team' | 'discovery' | 'assessments' | 'interviews' | 'reports' | 'settings' | 'reconsiderations' | 'inbox' | 'profile-analysis'
const paths: Partial<Record<Page, string>> = {
  'profile-analysis': 'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z',
  inbox: 'M3 6h18v14H3z M3 8l9 7 9-7',
  jobfit: 'M5 3h14v18H5z M8 15l3-3 3 2 4-6',
  reconsiderations: 'M4 12a8 8 0 1 1 3 6 M4 6v6h6',
  dashboard: 'M3 10l9-7 9 7v10H3z M9 20v-7h6v7',
  profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21a8 8 0 0 1 16 0',
  cv: 'M6 3h8l5 5v13H6z M14 3v6h5 M9 13h7 M9 17h7',
  jobs: 'M10 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14 M15 15l6 6',
  vacancies: 'M3 8h18v12H3z M8 8V5h8v3 M3 13h18',
  applications: 'M4 6h16v15H4z M8 3v6 M16 3v6 M4 11h16',
  notifications: 'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5z M10 20h4',
  organisation: 'M3 21V5h12v16 M15 10h6v11 M6 9h3 M6 13h3 M6 17h3 M18 14h1 M18 18h1',
  team: 'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M2 21a7 7 0 0 1 14 0 M17 5a4 4 0 0 1 0 8 M18 15a6 6 0 0 1 4 6',
  discovery: 'M10 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14 M15 15l6 6',
  assessments: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5',
  interviews: 'M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18',
  reports: 'M4 20h17 M7 17v-5 M12 17V7 M17 17V4',
  settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l3 3 M16 16l3 3 M5 19l3-3 M16 8l3-3',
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
    {candidate && <section className="panel readiness">
      <div className="ring"><Icon name="profile-analysis" /></div>
      <div><div className="eyebrow">PROFILE ASSISTANT</div><h2>Analyse My Profile</h2>
        <p className="muted">Explore guidance for presenting your saved professional experience.</p>
        <button onClick={() => navigate('profile-analysis')}>Analyse My Profile</button></div>
    </section>}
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
  page: Page; workspace: Workspace; apply: (id: number) => void; attach: (id: number, cv: number) => void; busy: boolean; open: (app: Application) => void; viewVacancy: (id: number) => void
}) {
  const [query, setQuery] = useState('')
  const [cv, setCv] = useState<number | null>(null)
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
    <h3>Attach a CV version</h3><p className="muted">Choose an existing validated version for an active application.</p>
    <label className="field">CV version<select value={cv ?? ''} onChange={e => setCv(e.target.value ? Number(e.target.value) : null)}>
      <option value="">Select a version</option>{workspace.cvVersions.filter(v => v.validated).map(v => <option key={v.id} value={v.id}>Version {v.version}</option>)}</select></label>
    {workspace.applications.filter(a => ['submitted', 'under_review', 'shortlisted', 'offered'].includes(a.status)).map(app =>
      <div className="record-row" key={app.id}><span className="record-text"><strong>{app.title}</strong><small>Application #{app.id}</small></span><button className="secondary" disabled={busy || !cv} onClick={() => cv && attach(app.id, cv)}>Attach version</button></div>)}
  </div>
  if (page === 'notifications') return <div className="panel"><h2>Application activity</h2>
    {workspace.applications.length ? workspace.applications.map(app => <button className="record-row" key={app.id} onClick={() => open(app)}>
      <span className="initial"><Icon name="notifications" /></span><span className="record-text"><strong>{app.title}</strong><small>{candidate ? 'Your application' : app.candidate}</small></span><span className="status">{labelStatus(app.status)}</span>
    </button>) : <p className="muted">No application activity yet.</p>}
  </div>
  return <div className="panel"><h2>Profile overview</h2><div className="record-row"><span className="initial">{workspace.actor.name[0]}</span><span className="record-text"><strong>{workspace.actor.name}</strong><small>Candidate demo profile</small></span></div>
    <p className="muted">CV versions and validation are available from My CV.</p></div>
}
