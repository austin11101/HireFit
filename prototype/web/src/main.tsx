import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { categoryLabels, formatScore, request } from './api'
import type { Application, Assessment, Workspace } from './types'
import { Dashboard, Icon, PortalSection, labelStatus, type Page } from './PortalViews'
import { ApplicationHistory, CandidateEvidence, RecruiterDashboard, RecruiterSection } from './RecruiterViews'
import { filterApplications } from './recruiterLogic'
import { Notifications } from './Notifications'
import { MessageInbox } from './MessageInbox'
import { DiscoveryConsent } from './DiscoveryConsent'
import { CandidateProfile } from './CandidateProfile'
import { ProfileAnalysis } from './ProfileAnalysis'
import type { ProfileSection } from './candidateProfileFields'
import { CandidateHistory } from './CandidateHistory'
import { Reconsiderations } from './Reconsiderations'
import { RequestGeneration } from './requestGeneration'
import { CandidateOpportunities } from './CandidateOpportunities'
import { CandidateJobFit } from './CandidateJobFit'
import { CandidateCvLibrary } from './CandidateCvLibrary'
import { PublicEntry } from './PublicEntry'
import './style.css'

import { demoAccounts as personas, isScreenTestAuth, mockSessionToken } from './demoAccounts'

const statusLabel = labelStatus
const pageTitles: Record<Page, string> = {
  dashboard: 'Dashboard', profile: 'My profile', cv: 'My CVs', jobs: 'Job search', jobfit: 'Job Fit / CV Assessment',
  vacancies: 'Vacancies', applications: 'Applications', notifications: 'Activity',
  organisation: 'Organisation', team: 'Team members', discovery: 'Candidate discovery',
  assessments: 'Assessments', interviews: 'Interviews', reports: 'Reports and insights', settings: 'Settings',
  reconsiderations: 'Reconsiderations',
  inbox: 'Inbox',
  'profile-analysis': 'Analyse My Profile',
}

function App({ initialToken, fixedIdentity }: { initialToken: string; fixedIdentity: boolean }) {
  const [token, setToken] = useState(initialToken)
  const [profileSection, setProfileSection] = useState<ProfileSection | null>(null)
  const [workspace, setWorkspace] = useState<Workspace | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [messageApplication, setMessageApplication] = useState<{ id: number; title: string; candidate: string } | null>(null)
  const [initialConversation, setInitialConversation] = useState<string | null>(null)
  const [assessmentId, setAssessmentId] = useState<number | null>(null)
  const [vacancy, setVacancy] = useState(1)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState<Page>('dashboard')
  const [profileDirty, setProfileDirty] = useState(false)
  const [vacancyFilter, setVacancyFilter] = useState<number | null>(null)
  const [cvFilter, setCvFilter] = useState('all')
  const [assessmentFilter, setAssessmentFilter] = useState('all')
  const [selectedCv, setSelectedCv] = useState<number | null>(null)
  const [shortlistOnly, setShortlistOnly] = useState(false)
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const requests = useRef(new RequestGeneration())

  useEffect(() => {
    let active = true
    const generation = requests.current.currentSession()
    const workspaceRequest = requests.current.beginWorkspace()
    setWorkspace(null)
    setSelected(null)
    setAssessmentId(null)
    setSelectedCv(null)
    setError('')
    setNotice('')
    setBusy(false)
    setSearch('')
    setStatusFilter('all')
    setPage('dashboard')
    setVacancyFilter(null)
    setCvFilter('all'); setAssessmentFilter('all'); setFrom(''); setTo('')
    setShortlistOnly(false)
    request<Workspace>(token, '/workspace').then(data => {
      if (active && requests.current.isCurrentSession(generation) && requests.current.isCurrentWorkspace(workspaceRequest)) {
        setWorkspace(data)
        setVacancy(data.vacancies[0]?.id ?? 0)
      }
    }).catch(err => { if (active) setError(err.message) })
    return () => { active = false; requests.current.invalidateSession() }
  }, [token])

  const visible = filterApplications(workspace?.applications ?? [], {
    query: search, status: statusFilter, vacancyId: vacancyFilter ?? 'all',
    cv: cvFilter, assessment: assessmentFilter, from, to,
  }).filter(a => !shortlistOnly || a.shortlisted)
  const current = visible.find(a => a.id === selected) ?? visible[0]
  const statuses = [...new Set((workspace?.applications ?? []).map(app => app.status))]
  const assessment = current?.assessments.find(a => a.id === assessmentId) ?? current?.assessments.at(-1)
  const candidate = workspace?.actor.role === 'candidate'

  async function action(path: string, body?: unknown) {
    const generation = requests.current.currentSession()
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const result = await request<{ message: string; id?: number }>(token, path, 'POST', body)
      if (!requests.current.isCurrentSession(generation)) return
      const workspaceRequest = requests.current.beginWorkspace()
      const data = await request<Workspace>(token, '/workspace')
      if (!requests.current.isCurrentSession(generation)) return
      if (requests.current.isCurrentWorkspace(workspaceRequest)) setWorkspace(data)
      if (path === '/applications' && result.id) setSelected(result.id)
      if (path.endsWith('/assess') && result.id) setAssessmentId(result.id)
      setNotice(result.message)
    } catch (err) {
      if (requests.current.isCurrentSession(generation)) setError(err instanceof Error ? err.message : 'Unable to complete request.')
    } finally {
      if (requests.current.isCurrentSession(generation)) setBusy(false)
    }
  }

  async function refreshWorkspace() {
    const generation = requests.current.currentSession()
    const workspaceRequest = requests.current.beginWorkspace()
    const data = await request<Workspace>(token, '/workspace')
    if (requests.current.isCurrentSession(generation) && requests.current.isCurrentWorkspace(workspaceRequest)) setWorkspace(data)
  }

  function chooseApplication(app: Application) {
    setSelected(app.id)
    setSelectedCv(workspace?.currentCvId ?? null)
    setAssessmentId(null)
    setNotice('')
    setError('')
  }

  function changeDemoIdentity(nextToken: string) {
    if (nextToken === token || (profileDirty && !window.confirm('Discard unsaved profile changes?'))) return
    requests.current.invalidateSession()
    setWorkspace(null)
    setMessageApplication(null)
    setInitialConversation(null)
    setProfileSection(null)
    setProfileDirty(false)
    setToken(nextToken)
  }

  function navigate(next: Page) {
    if (next !== 'profile') setProfileSection(null)
    if (next !== 'inbox') { setMessageApplication(null); setInitialConversation(null) }
    if (next !== page && profileDirty && !window.confirm('Discard unsaved profile changes?')) return
    setPage(next)
    setSearch('')
    setStatusFilter('all')
    setVacancyFilter(null)
    setCvFilter('all'); setAssessmentFilter('all'); setFrom(''); setTo('')
    setShortlistOnly(false)
    setNotice('')
    setError('')
  }

  function openApplication(app: Application) {
    chooseApplication(app)
    setSearch('')
    setStatusFilter('all')
    setVacancyFilter(null)
    setCvFilter('all'); setAssessmentFilter('all'); setFrom(''); setTo('')
    setShortlistOnly(false)
    setPage('applications')
  }

  const navigation: Page[] = candidate
    ? ['dashboard', 'profile', 'cv', 'jobs', 'jobfit', 'applications', 'inbox', 'notifications']
    : ['dashboard', 'organisation', 'team', 'vacancies', 'applications', 'inbox', 'discovery', 'assessments', 'interviews', 'reports', 'notifications', 'reconsiderations', 'settings']

  return <div className="portal-shell">
    <header className="topbar">
      <div className="brand"><span className="mark"><Icon name="check" /></span><span>HireFit</span></div>
      <span className="tagline">Right fit. Right opportunities.</span>
      <div className="header-right">
        <span className="demo-pill"><span className="dot" /> Local prototype</span>
        {fixedIdentity ? <span>Synthetic account · {personas.find(p => p.token === token)?.label}</span> : <label className="persona">Demo identity
          <select value={token} disabled={busy} onChange={e => changeDemoIdentity(e.target.value)}>
            {personas.map(p => <option key={p.token} value={p.token}>{p.label}</option>)}
          </select>
        </label>}
      </div>
    </header>
    <aside className="portal-nav">
      <div className="nav-caption">{workspace ? candidate ? 'Candidate portal' : 'Recruiter portal' : 'Workspace'}</div>
      <nav aria-label="Portal navigation">{navigation.map(item => <button key={item}
        className={page === item ? 'nav-active' : ''} aria-current={page === item ? 'page' : undefined}
        onClick={() => navigate(item)}><Icon name={item} />{pageTitles[item]}</button>)}</nav>
      <div className="nav-foot"><span className="avatar">{workspace?.actor.name[0] ?? 'H'}</span><span>{workspace?.actor.name ?? 'Demo workspace'}<small>{workspace ? candidate ? 'Candidate' : 'Recruiter' : 'Loading'}</small></span></div>
    </aside>
    <main>
      <div className="intro">
        <div className="eyebrow">{candidate ? 'CANDIDATE PORTAL' : 'RECRUITER PORTAL'}</div>
        <h1>{page === 'dashboard' && workspace ? 'Welcome, ' + workspace.actor.name.split(' ')[0] : pageTitles[page]}</h1>
        <p>{page === 'dashboard' ? 'Your ' + (candidate ? 'career journey' : 'recruitment activity') + ' at a glance.' : {
          profile: 'View and edit your candidate profile.', cv: 'Review your CV versions and assessment readiness.', jobfit: 'Assess your CV privately against an authorised job description.',
          jobs: 'Explore available opportunities.', vacancies: 'Browse your organisation’s vacancies.',
          applications: 'Review application progress and assessments.', notifications: 'Review application activity.',
          organisation: 'View your organisation workspace.', team: 'Review your organisation directory.',
          discovery: 'Review candidate discovery availability.', assessments: 'Review individual assessment evidence.',
          interviews: 'Review interview workflow availability.', reports: 'Explore descriptive recruitment activity.', settings: 'Review account preferences.',
          reconsiderations: 'Review exceptional reconsideration requests.',
          inbox: 'Read and respond to recruitment conversations.',
          'profile-analysis': 'Review private suggestions for your saved professional profile.',
        }[page]}</p>
      </div>
      {notice && <div className="message success" role="status">{notice}</div>}
      {error && <div className="message error" role="alert">{error}</div>}
      {!workspace && !error && <p role="status">Loading workspace…</p>}
      {workspace && page === 'dashboard' && <div className="portal-content">{candidate ? <Dashboard workspace={workspace} navigate={navigate} open={openApplication} /> : <RecruiterDashboard workspace={workspace} navigate={navigate} openInbox={filter => {
        navigate('applications')
        if (filter === 'awaiting') setStatusFilter('submitted')
        if (filter === 'shortlisted') setShortlistOnly(true)
      }} />}</div>}
      {workspace && page === 'inbox' && <div className="portal-content"><MessageInbox key={token + (messageApplication?.id ?? '') + (initialConversation ?? '')} token={token} candidate={!!candidate} initialConversation={initialConversation}
        application={messageApplication} openApplication={id => {
          const app = workspace.applications.find(a => a.id === id)
          if (app) { navigate('applications'); openApplication(app) }
        }} /></div>}
      {workspace && !candidate && page === 'reconsiderations' && <div className="portal-content"><Reconsiderations token={token} /></div>}
      {workspace && !candidate && page === 'notifications' && <div className="portal-content"><Notifications token={token} openConversation={id => {
        setInitialConversation(id); navigate('inbox')
      }} /></div>}
      {workspace && !candidate && !['dashboard', 'applications', 'reconsiderations', 'inbox', 'notifications'].includes(page) && <div className="portal-content">
        <RecruiterSection key={page + token} page={page} workspace={workspace} navigate={navigate} open={openApplication} token={token} refresh={refreshWorkspace}
          viewVacancy={id => { navigate('applications'); setVacancyFilter(id) }} />
      </div>}
      {workspace && candidate && page === 'notifications' && <div className="portal-content"><Notifications token={token} openConversation={id => {
        setInitialConversation(id); navigate('inbox')
      }} openApplication={id => {
        const app = workspace.applications.find(a => a.id === id)
        if (app) openApplication(app)
      }} /></div>}
      {workspace && candidate && page === 'profile' && <div className="portal-content" key={token}>
        <div className="panel"><button className="secondary" onClick={() => navigate('profile-analysis')}>Analyse My Profile</button></div>
        <CandidateProfile token={token} cvVersions={workspace.cvVersions} targetSection={profileSection} openCv={() => navigate('cv')} onDirtyChange={setProfileDirty}
          onNameChange={name => setWorkspace(current => current ? { ...current, actor: { ...current.actor, name } } : current)} />
        <DiscoveryConsent token={token} /></div>}
      {workspace && candidate && page === 'jobfit' && <div className="portal-content"><CandidateJobFit key={token} token={token} cvVersions={workspace.cvVersions} currentCvId={workspace.currentCvId} /></div>}
      {workspace && candidate && page === 'cv' && <div className="portal-content"><CandidateCvLibrary key={token} token={token} refresh={refreshWorkspace} /></div>}
      {workspace && candidate && page === 'jobs' && <div className="portal-content"><CandidateOpportunities key={token} token={token} workspace={workspace} busy={busy}
        apply={(id, cvVersionId) => { navigate('applications'); void action('/applications', { vacancyId: id, cvVersionId }) }} /></div>}
      {workspace && candidate && page === 'profile-analysis' && <div className="portal-content"><ProfileAnalysis key={token} token={token} openProfile={section => { setProfileSection(section ?? null); navigate('profile') }} /></div>}
      {workspace && candidate && !['dashboard', 'applications', 'notifications', 'profile', 'jobs', 'jobfit', 'cv', 'inbox', 'profile-analysis'].includes(page) && <div className="portal-content">
        <PortalSection key={page} page={page} workspace={workspace} busy={busy} open={openApplication}
          viewVacancy={id => { navigate('applications'); setVacancyFilter(id) }}
          apply={id => { navigate('applications'); void action('/applications', { vacancyId: id }) }}
          attach={(id, cvVersionId) => void action('/applications/' + id + '/cv', { cvVersionId })} />
      </div>}
      {workspace && page === 'applications' && <div className={candidate ? 'layout' : 'recruiter-inbox'}>
        <aside className="panel sidebar">
          <div className="panel-heading"><h2>{candidate ? 'My applications' : 'Received applications'}</h2><span className="count">{workspace.applications.length}</span></div>
          <div className="filters">
            {vacancyFilter !== null && <button className="secondary" onClick={() => setVacancyFilter(null)}>Clear vacancy filter</button>}
            <label>Search applications<input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder={candidate ? 'Search vacancies' : 'Candidate or vacancy'} /></label>
            <label>Status<select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="all">All statuses</option>
              {statuses.map(status => <option key={status} value={status}>{statusLabel(status)}</option>)}
            </select></label>
            {!candidate && <>
              <label>Vacancy<select value={vacancyFilter ?? 'all'} onChange={e => setVacancyFilter(e.target.value === 'all' ? null : Number(e.target.value))}>
                <option value="all">All vacancies</option>{workspace.vacancies.map(v => <option key={v.id} value={v.id}>{v.title}</option>)}
              </select></label>
              <label>CV evidence<select value={cvFilter} onChange={e => setCvFilter(e.target.value)}><option value="all">All</option><option value="validated">Validated</option><option value="awaiting">Awaiting CV</option><option value="pending">Awaiting validation</option></select></label>
              <label>Assessment<select value={assessmentFilter} onChange={e => setAssessmentFilter(e.target.value)}><option value="all">All</option><option value="available">Available</option><option value="none">None</option></select></label>
              <label><input type="checkbox" checked={shortlistOnly} onChange={e => setShortlistOnly(e.target.checked)} /> Shortlisted only</label>
              <label>Applied from<input type="date" value={from} onChange={e => setFrom(e.target.value)} /></label>
              <label>Applied to<input type="date" value={to} min={from} onChange={e => setTo(e.target.value)} /></label>
            </>}
          </div>
          {candidate && <div className="application-list">
            {workspace.applications.length === 0 && <p className="muted">No visible applications.</p>}
            {workspace.applications.length > 0 && visible.length === 0 && <p className="muted">No applications match these filters.</p>}
            {visible.map(app => <button key={app.id}
              className={'app-item ' + (current?.id === app.id ? 'active' : '')}
              onClick={() => chooseApplication(app)}>
              <strong>{app.title}</strong>
              <span>{candidate ? 'Application #' + app.id : app.candidate}</span>
              <span className={'status ' + app.status}>{statusLabel(app.status)}</span>
            </button>)}
          </div>}
          {!candidate && <div className="table-scroll"><table><thead><tr><th>Candidate</th><th>Vacancy</th><th>Applied</th><th>Status</th><th>CV</th><th>Assessment</th><th>Last activity</th><th>Review</th></tr></thead>
            <tbody>{visible.map(app => <tr key={app.id} className={current?.id === app.id ? 'selected-row' : ''}>
              <td>{app.candidate}</td><td>{app.title}</td><td>{app.created_at?.slice(0, 10) ?? 'Unavailable'}</td>
              <td><span className="status">{statusLabel(app.status)}</span></td><td>{app.validated ? 'Validated' : app.cv_version_id ? 'Awaiting validation' : 'Awaiting CV'}</td>
              <td>{app.assessments.length ? 'Available' : 'None'}</td><td>{app.updated_at?.slice(0, 10) ?? 'Unavailable'}</td>
              <td><button className="link-button" onClick={() => chooseApplication(app)}>Review<span className="sr-only"> {app.candidate}</span></button></td>
            </tr>)}</tbody></table>{!visible.length && <p className="muted">No applications match these filters.</p>}</div>}
          {candidate && <div className="submit-box">
            <h3>Submit an application</h3>
            <label htmlFor="vacancy">Vacancy</label>
            <select id="vacancy" value={vacancy} onChange={e => setVacancy(Number(e.target.value))}>
              {workspace.vacancies.map(v => <option key={v.id} value={v.id}>{v.title}</option>)}
            </select>
            <button className="secondary" disabled={busy || !vacancy} onClick={() => action('/applications', { vacancyId: vacancy })}>Submit without CV</button>
          </div>}
        </aside>
        <section className="content">
          {!current ? <div className="panel empty"><h2>No application selected</h2><p>Applications available to this identity will appear here.</p></div> : <>
            <div className="panel overview">
              <div className="eyebrow">APPLICATION #{current.id}</div>
              <div className="title-row"><h2>{current.title}</h2><span className={'status ' + current.status}>{statusLabel(current.status)}</span></div>
              <p className="muted">{candidate ? workspace.actor.name : current.candidate}</p>
              <p className="muted">Applied {current.created_at?.slice(0, 10) ?? 'date unavailable'} · Last activity {current.updated_at?.slice(0, 10) ?? 'unavailable'}</p>
              {!candidate && <p className="muted">Individual application review · CV details are limited to authorised assessment evidence.</p>}
              {!candidate && ['submitted', 'under_review', 'shortlisted', 'offered'].includes(current.status) && <button className="secondary" onClick={() => {
                setMessageApplication({ id: current.id, title: current.title, candidate: current.candidate })
                navigate('inbox')
              }}>Send Message</button>}
              {!candidate && <div className="facts">
                <div><span>Candidate</span><strong>{current.candidate}</strong></div>
                <div><span>CV validation</span><strong>{current.validated ? 'System validated' : 'Evidence pending'}</strong></div>
              </div>}
              <div className="facts">
                <div><span>CV evidence</span><strong>{current.cv_version ? 'Version ' + current.cv_version : 'Awaiting CV'}</strong></div>
                <div><span>Assessment eligibility</span><strong>{current.validated && ['submitted', 'under_review', 'shortlisted', 'offered'].includes(current.status) ? 'CV validated' : 'Not eligible'}</strong></div>
              </div>
              {['submitted', 'under_review', 'shortlisted', 'offered'].includes(current.status) && <div className="actions">
                {candidate ? <>
                  {current.status === 'offered' && <>
                    <button disabled={busy} onClick={() => action('/applications/' + current.id + '/offer-response', { response: 'accepted' })}>Accept offer</button>
                    <button className="secondary" disabled={busy} onClick={() => action('/applications/' + current.id + '/offer-response', { response: 'declined' })}>Decline offer</button>
                  </>}
                  <label>CV version<select value={selectedCv ?? ''} onChange={e => setSelectedCv(e.target.value ? Number(e.target.value) : null)}>
                    <option value="">Select validated version</option>{workspace.cvVersions.filter(v => v.validated).map(v => <option key={v.id} value={v.id}>Version {v.version}</option>)}
                  </select></label>
                  <button disabled={busy || !selectedCv} onClick={() => selectedCv && action('/applications/' + current.id + '/cv', { cvVersionId: selectedCv })}>Attach selected CV</button>
                  <button className="secondary" disabled={busy} onClick={() => {
                    if (window.confirm('Withdraw this application? This is permanent.')) action('/applications/' + current.id + '/withdraw', { confirmed: true })
                  }}>Withdraw</button>
                </> : <>
                  <button disabled={busy || !current.validated} onClick={() => action('/applications/' + current.id + '/assess')}>Run assessment</button>
                  {current.status === 'submitted' && <button className="secondary" disabled={busy} onClick={() => action('/applications/' + current.id + '/review', { status: 'under_review' })}>Start review</button>}
                  <button className="secondary" disabled={busy} onClick={() => action('/applications/' + current.id + '/shortlist', { remove: !!current.shortlisted })}>
                    {current.shortlisted ? 'Remove from shortlist' : 'Add to shortlist'}</button>
                  {current.status === 'under_review' && <button className="secondary" disabled={busy} onClick={() => action('/applications/' + current.id + '/review', { status: 'shortlisted' })}>Move to shortlisted status</button>}
                  {current.status === 'shortlisted' && <>
                    <button className="secondary" disabled={busy} onClick={() => {
                      const reason = window.prompt('Reason for returning to review')
                      if (reason?.trim()) void action('/applications/' + current.id + '/review', { status: 'under_review', reason })
                    }}>Return to review</button>
                    <button disabled={busy} onClick={() => {
                      const deadline = window.prompt('Offer response deadline (ISO date and time, including time zone)')
                      if (deadline) void action('/applications/' + current.id + '/review', { status: 'offered', deadline })
                    }}>Issue offer</button>
                  </>}
                  {current.status === 'offered' && <button className="secondary" disabled={busy} onClick={() => {
                    const deadline = window.prompt('New offer deadline (ISO date and time, including time zone)')
                    const reason = deadline && window.prompt('Reason for extension')
                    if (deadline && reason?.trim()) void action('/applications/' + current.id + '/offer-extension', { deadline, reason })
                  }}>Extend offer</button>}
                  {workspace.actor.canManageLifecycleExceptions && <button className="secondary" disabled={busy} onClick={() => {
                    const reason = window.prompt('Reason for exceptional cancellation')
                    if (reason?.trim() && window.confirm('Confirm exceptional cancellation?')) void action('/applications/' + current.id + '/cancel', { reason })
                  }}>Cancel application</button>}
                  {['under_review', 'shortlisted', 'offered'].includes(current.status) && <button className="secondary" disabled={busy} onClick={() => {
                    if (window.confirm('Final rejection removes ordinary recruiter access. Continue?')) action('/applications/' + current.id + '/reject')
                  }}>Final reject</button>}
                </>}
              </div>}
            </div>
            {!candidate && <CandidateEvidence key={token + current.id} token={token} application={current} />}
            {candidate && <CandidateHistory key={token + current.id} token={token} id={current.id} version={current.updated_at + ':' + current.status} />}
            {!candidate && <ApplicationHistory key={token + current.id + current.updated_at + String(current.shortlisted)} token={token} id={current.id} />}
            <div className="panel results">
              <div className="panel-heading"><h2>Assessment results</h2>
                {current.assessments.length > 0 && <select aria-label="Assessment version" value={assessment?.id ?? ''}
                  onChange={e => setAssessmentId(Number(e.target.value))}>
                  {current.assessments.map((a, i) => <option key={a.id} value={a.id}>Assessment {i + 1}</option>)}
                </select>}
              </div>
              {assessment ? <Results assessment={assessment} /> : <p className="muted">No assessment yet. A validated CV is required before a recruiter can run one.</p>}
            </div>
          </>}
        </section>
      </div>}
      <footer>Fictional data only · Working scoring configuration · Human review required</footer>
    </main>
  </div>
}

function Results({ assessment }: { assessment: Assessment }) {
  const { result } = assessment
  return <>
    <div className="score-hero">
      <div className="score-number">{result.overall == null ? 'Incomplete' : <>{formatScore(result.overall)}<small> / 100</small></>}</div>
      <div><strong>Overall match score</strong><p>CV record #{assessment.cvVersionId} · {assessment.configurationVersion}</p>
        <p>Vacancy version {assessment.vacancyVersion ?? 'unavailable'} · Processing {assessment.processingStatus ? labelStatus(assessment.processingStatus) : 'status unavailable'}</p>
        <p>Created {assessment.createdAt ?? 'date unavailable'}</p></div>
    </div>
    <div className="category-list">
      {Object.entries(result.categories).map(([key, cat]) => <div className="category" key={key}>
        <div className="category-title"><strong>{categoryLabels[key] ?? key}</strong><span>{formatScore(cat.score)} / 100</span></div>
        {cat.weight != null && <div className="coverage">Working weight {formatScore(cat.weight * 100)}%</div>}
        <div className="track"><div style={{ width: (cat.score ?? 0) + '%' }} /></div>
        <div className="coverage">Evidence coverage {formatScore(cat.coverage)}%</div>
        {cat.requirements && <details><summary>Evidence details</summary>
          {cat.requirements.map(r => <div className="evidence" key={r.id}>
            <strong>{r.label}</strong> · {r.priority} · {r.status.replaceAll('_', ' ')}
            <div className="muted">{r.references.join(' · ') || 'No supporting reference'}</div>
          </div>)}
        </details>}
      </div>)}
    </div>
    {result.projectMetrics && <div className="facts">
      <div><span>Direct projects</span><strong>{result.projectMetrics.direct} · {formatScore(result.projectMetrics.coverage)}% coverage</strong></div>
      <div><span>Related projects</span><strong>{result.projectMetrics.related}</strong></div>
      {result.relevantDurationDays != null && <div><span>Relevant duration</span><strong>{result.relevantDurationDays} unique days</strong></div>}
    </div>}
    {result.projectMetrics && <details><summary>Project evidence references</summary>
      {Object.entries(result.projectMetrics.projects).map(([id, project]) => <div className="evidence" key={id}>
        <strong>Project {id}</strong> · {project.kind}
        <div className="muted">{project.references.join(' · ')}</div>
      </div>)}
    </details>}
    {!!result.mandatoryGaps?.length && <div className="gap"><strong>Mandatory evidence gaps</strong>
      <p>{result.mandatoryGaps.map(r => r.label).join(', ')}</p></div>}
    <p className="disclaimer">Scores describe documented evidence. Missing evidence does not establish inability. Decisions require human review.</p>
  </>
}

function HireFitRoot() {
  const mockAuth = isScreenTestAuth()
  const [demo, setDemo] = useState(mockAuth && window.location.pathname === '/prototype' && !!mockSessionToken())
  useEffect(() => {
    const onPop = () => setDemo(mockAuth && window.location.pathname === '/prototype' && !!mockSessionToken())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [mockAuth])
  const token = mockAuth ? mockSessionToken() : undefined
  function openDemo() {
    if (!mockSessionToken()) {
      window.history.pushState(null, '', '/login')
      window.dispatchEvent(new PopStateEvent('popstate'))
      return
    }
    window.history.pushState(null, '', '/prototype')
    setDemo(true)
  }
  function leaveDemo() {
    window.history.pushState(null, '', '/workspace')
    setDemo(false)
  }
  if (demo && token) return <>
    <button className="secondary" onClick={leaveDemo}>Return to account</button>
    <App initialToken={token} fixedIdentity />
  </>
  return <PublicEntry onDemo={mockAuth ? openDemo : undefined} mockAuth={mockAuth} />
}

createRoot(document.getElementById('root')!).render(<HireFitRoot />)
