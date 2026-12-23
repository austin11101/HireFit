import { useEffect, useState } from 'react'
import { request } from './api'
import { Icon, labelStatus, type Page } from './PortalViews'
import { recruiterMetrics } from './recruiterLogic'
import type { Application, Workspace } from './types'
import { VacancyManager } from './VacancyManager'
import { Notifications } from './Notifications'

const dateLabel = (value?: string) => value ? value.slice(0, 10) : 'Unavailable'
export function RecruiterDashboard({ workspace, navigate, openInbox }: { workspace: Workspace; navigate: (page: Page) => void; openInbox: (filter: 'all' | 'awaiting' | 'shortlisted') => void }) {
  const m = recruiterMetrics(workspace)
  return <>
    <div className="metric-grid recruiter-metrics">
      {[
        ['Vacancies with applications', new Set(workspace.applications.map(a => a.vacancy_id)).size, 'vacancies'],
        ['Total visible applications', m.total, 'applications'],
        ['Awaiting review', m.awaiting, 'applications'],
        ['Shortlisted', m.shortlisted, 'applications'],
      ].map(([label, count, page]) => <div className="panel metric" key={label}><span>{label}</span><strong>{count}</strong>
        <button className="link-button" onClick={() => page === 'vacancies' ? navigate('vacancies') : openInbox(label === 'Awaiting review' ? 'awaiting' : label === 'Shortlisted' ? 'shortlisted' : 'all')}>View details →</button></div>)}
    </div>
    <div className="panel"><div className="panel-heading"><h2>Quick actions</h2></div>
      <div className="actions quick-actions">
        <button onClick={() => navigate('vacancies')}>Manage vacancies</button>
        <button className="secondary" onClick={() => navigate('applications')}>View applications</button>
        <button className="secondary" onClick={() => navigate('organisation')}>Manage organisation</button>
      </div></div>
    <div className="panel"><h2>Vacancy performance</h2>
      <p className="muted">Counts reflect applications currently visible to your organisation.</p>
      <VacancyMetrics workspace={workspace} /></div>
    <div className="panel"><div className="panel-heading"><h2>Recent recruitment activity</h2><button className="link-button" onClick={() => navigate('notifications')}>View activity →</button></div>
      {workspace.applications.slice().sort((a, b) => (b.updated_at ?? '').localeCompare(a.updated_at ?? '')).slice(0, 4).map(a =>
        <div className="record-row" key={a.id}><span className="record-text"><strong>{a.title}</strong><small>{dateLabel(a.updated_at)}</small></span><span className="status">{labelStatus(a.status)}</span></div>)}
      {!m.total && <p className="muted">No visible activity.</p>}
    </div>
  </>
}

function VacancyMetrics({ workspace }: { workspace: Workspace }) {
  return <div className="table-scroll"><table><thead><tr><th>Vacancy</th><th>Visible applications</th><th>Assessments available</th></tr></thead>
    <tbody>{workspace.vacancies.map(v => {
      const apps = workspace.applications.filter(a => a.vacancy_id === v.id)
      return <tr key={v.id}><td>{v.title}</td><td>{apps.length}</td><td>{apps.filter(a => a.assessments.length).length}</td></tr>
    })}</tbody></table></div>
}

type Organisation = { organisation: { id: number; name: string }; members: { id: number; name: string; role: string }[]; canManage: boolean }

export function RecruiterSection({ page, workspace, navigate, open, viewVacancy, token, refresh }: {
  page: Page; workspace: Workspace; navigate: (page: Page) => void; open: (a: Application) => void; viewVacancy: (id: number) => void; token: string; refresh: () => Promise<void>
}) {
  const [org, setOrg] = useState<Organisation | null>(null)
  const [error, setError] = useState('')
  const [member, setMember] = useState<number | null>(null)
  const [orgName, setOrgName] = useState('')
  const [activity, setActivity] = useState<{ previous_name: string; new_name: string; created_at: string; actor: string | null }[] | null>(null)
  const [activityError, setActivityError] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  useEffect(() => {
    let active = true
    if (page === 'organisation' || page === 'team') {
      request<Organisation>(token, '/organisation')
      .then(data => { if (active) { setOrg(data); setOrgName(data.organisation.name) } }).catch(e => { if (active) setError(e.message) })
    }
    return () => { active = false }
  }, [page, token])
  async function loadActivity() {
    setActivityError('')
    try { setActivity(await request(token, '/organisation/activity')) }
    catch (e) { setActivityError(e instanceof Error ? e.message : 'Unable to load organisation activity.') }
  }
  if (page === 'organisation' || page === 'team') {
    if (error && !org) return <div className="panel error" role="alert">{error}<button className="secondary" onClick={() => window.location.reload()}>Retry</button></div>
    if (!org) return <div className="panel" role="status">Loading organisation…</div>
    return page === 'organisation' ? <div className="panel"><div className="eyebrow">ORGANISATION WORKSPACE</div><h2>{org.organisation.name}</h2>
      <p className="muted">Organisation record #{org.organisation.id}</p><div className="facts"><div><span>Directory members</span><strong>{org.members.length}</strong></div><div><span>Visible vacancies</span><strong>{workspace.vacancies.length}</strong></div></div>
      <button className="secondary" onClick={() => navigate('team')}>View team members</button>
      {org.canManage && <form className="preview-form" onSubmit={async e => {
        e.preventDefault(); setSaving(true); setSaved(false)
        try {
          await request(token, '/organisation', 'PUT', { name: orgName })
          setOrg({ ...org, organisation: { ...org.organisation, name: orgName } }); setError(''); setSaved(true)
        } catch (err) { setError(err instanceof Error ? err.message : 'Update failed.') } finally { setSaving(false) }
      }}><label className="field">Organisation name<input required maxLength={160} value={orgName} onChange={e => setOrgName(e.target.value)} /></label>
        <button disabled={saving}>{saving ? 'Saving…' : 'Save organisation'}</button></form>}
      {saved && <p role="status">Organisation saved.</p>}
      <h3>Organisation activity</h3>
      <button className="secondary" onClick={() => void loadActivity()}>Load activity</button>
      {activityError && <p role="alert">{activityError}</p>}
      {activity?.length === 0 && <p className="muted">No recorded organisation changes.</p>}
      {activity?.map((row, i) => <div className="record-row" key={i}><span className="record-text">
        <strong>{row.previous_name} → {row.new_name}</strong><small>{row.actor ?? 'Unknown actor'} · {row.created_at}</small>
      </span></div>)}
      {error && <p role="alert">{error}</p>}</div>
      : <div className="panel"><h2>Team directory</h2><div className="table-scroll"><table><thead><tr><th>Member</th><th>Role</th><th>Details</th></tr></thead>
        <tbody>{org.members.map(m => <tr key={m.id}><td>{m.name}</td><td>{labelStatus(m.role)}</td><td><button className="link-button" onClick={() => setMember(m.id)}>View</button></td></tr>)}</tbody></table></div>
        {member !== null && <p className="muted">Selected member · {org.members.find(m => m.id === member)?.name}. Invitation and access status are unavailable.</p>}
        <p className="muted">Invitations and permission changes require authorised backend support.</p></div>
  }
  if (page === 'vacancies') return <VacancyManager token={token} viewVacancy={viewVacancy} onChange={refresh}
    counts={Object.fromEntries(workspace.vacancies.map(v => [v.id, workspace.applications.filter(a => a.vacancy_id === v.id).length]))} />
  if (page === 'notifications') return <Notifications token={token} openApplication={id => {
    const app = workspace.applications.find(a => a.id === id)
    if (app) open(app)
  }} />
  if (page === 'assessments') return <div className="panel"><h2>Individual assessments</h2>
    {workspace.applications.filter(a => a.assessments.length).map(a => <button className="record-row" key={a.id} onClick={() => open(a)}>
      <span className="record-text"><strong>{a.title}</strong><small>{a.candidate}</small></span><span className="status">Available</span></button>)}
    {!workspace.applications.some(a => a.assessments.length) && <p className="muted">No assessments available.</p>}</div>
  if (page === 'reports') return <RecruitmentReport token={token} />
  if (page === 'discovery') return <Unavailable title="Candidate discovery" detail="Discovery is unavailable until authorised discoverability and access controls are supported. Applicants remain accessible through Applications." />
  if (page === 'interviews') return <div className="panel"><span className="status">Integration pending</span><h2>Interview scheduling</h2>
    <p className="muted">Scheduling, interview details and feedback require a reviewed backend workflow. No interviews are recorded here.</p>
    <details><summary>Preview scheduling form</summary><form className="preview-form" onSubmit={e => e.preventDefault()}>
      <label className="field">Interview date<input type="date" /></label>
      <label className="field">Interview time<input type="time" /></label>
      <label className="field">Preparation notes<textarea rows={2} /></label>
      <button disabled>Schedule unavailable</button>
    </form></details></div>
  return <div className="panel"><h2>Recruiter settings</h2><div className="record-row"><span className="record-text"><strong>{workspace.actor.name}</strong><small>Recruiter demo profile</small></span></div>
    <p className="muted">Account, notification and security settings are unavailable in this prototype.</p></div>
}

type ReportRow = { id: number; title: string; status: string; applicationStatuses: Record<string, number> | [];
  visibleAssessments: number; activeShortlists: number }

function RecruitmentReport({ token }: { token: string }) {
  const [rows, setRows] = useState<ReportRow[] | null>(null)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    let active = true
    setRows(null); setError('')
    request<ReportRow[]>(token, '/recruiter-report').then(r => { if (active) setRows(r) })
      .catch(e => { if (active) setError(e.message) })
    return () => { active = false }
  }, [token, retry])
  return <div className="panel"><h2>Descriptive recruitment report</h2>
    <p className="muted">Authorised active records only. Restricted applications and evidence are excluded.</p>
    {error && <p role="alert">{error} <button className="secondary" onClick={() => setRetry(n => n + 1)}>Retry</button></p>}
    {!rows && !error && <p role="status">Loading report…</p>}
    {rows?.length === 0 && <p>No visible vacancies.</p>}
    {rows?.map(row => <div className="record-row" key={row.id}><span className="record-text"><strong>{row.title}</strong>
      <small>{Object.entries(row.applicationStatuses).map(([status, count]) => labelStatus(status) + ' ' + count).join(' · ') || 'No active applications'}</small>
      <small>{row.visibleAssessments} assessments · {row.activeShortlists} shortlist entries</small></span></div>)}
  </div>
}

type Evidence = {
  cv: { id: number; version: number; validated: boolean } | null
  evidence: Record<string, { status: string; references: string[] }>
}

export function CandidateEvidence({ token, application }: { token: string; application: Application }) {
  const [data, setData] = useState<Evidence | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    setData(null); setError('')
    request<Evidence>(token, '/applications/' + application.id + '/evidence')
      .then(value => { if (active) setData(value) }).catch(e => { if (active) setError(e.message) })
    return () => { active = false }
  }, [token, application.id, application.cv_version_id])
  return <div className="panel">
    <div className="panel-heading"><h2>Candidate and CV review</h2><span className="status">Individual review</span></div>
    <div className="record-row"><span className="initial">{application.candidate[0]}</span>
      <span className="record-text"><strong>{application.candidate}</strong><small>Application #{application.id} · {application.title}</small></span></div>
    {error && <p className="error message" role="alert">{error}</p>}
    {!data && !error && <p role="status">Loading authorised CV evidence…</p>}
    {data && <>
      <div className="facts"><div><span>CV version</span><strong>{data.cv?.version ?? 'Awaiting CV'}</strong></div>
        <div><span>Validation</span><strong>{data.cv?.validated ? 'System validated' : 'Not validated'}</strong></div></div>
      <h3>Evidence review</h3><p className="muted">Synthetic extracted evidence. References support review and may require human verification.</p>
      {Object.entries(data.evidence).map(([label, item]) => <div className="evidence" key={label}><strong>{labelStatus(label)}</strong> · {labelStatus(item.status)}
        <div className="muted">{item.references.join(' · ') || 'No supporting reference available'}</div></div>)}
      {!Object.keys(data.evidence).length && <p className="muted">No validated evidence is available.</p>}
      <p className="muted">Missing information does not establish absence of experience. Document access and full profile fields require a reviewed integration.</p>
    </>}
  </div>
}

export function ApplicationHistory({ token, id }: { token: string; id: number }) {
  const [rows, setRows] = useState<{ kind: string; previous: string | null; new_value: string | null;
    actor: string | null; reason: string | null; created_at: string }[]>([])
  const [error, setError] = useState('')
  const [loaded, setLoaded] = useState(false)
  async function load() {
    try { setRows(await request(token, '/applications/' + id + '/history')); setLoaded(true); setError('') }
    catch (e) { setError(e instanceof Error ? e.message : 'Unable to load history.') }
  }
  return <div className="panel"><h2>Recruitment audit history</h2>
    {!loaded && <button className="secondary" onClick={() => void load()}>View history</button>}
    {error && <p role="alert">{error}</p>}
    {loaded && !rows.length && <p className="muted">No recorded events.</p>}
    {rows.map((r, i) => <div className="record-row" key={i}><span className="record-text">
      <strong>{labelStatus(r.kind)}</strong><small>{r.previous ?? '—'} → {r.new_value ?? '—'} · {r.actor ?? 'System'} · {r.created_at}</small>
      {r.reason && <small>Reason: {r.reason}</small>}</span></div>)}
  </div>
}

function Unavailable({ title, detail }: { title: string; detail: string }) {
  return <div className="panel"><span className="status">Integration pending</span><h2>{title}</h2><p className="muted">{detail}</p></div>
}
