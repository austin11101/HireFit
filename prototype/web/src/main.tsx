import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { categoryLabels, formatScore, request } from './api'
import type { Application, Assessment, Workspace } from './types'
import { Dashboard, Icon, PortalSection, labelStatus, type Page } from './PortalViews'
import './style.css'

const personas = [
  { label: 'Alex · Candidate', token: 'demo-alex' },
  { label: 'Sam · Candidate', token: 'demo-sam' },
  { label: 'Riley · Recruiter', token: 'demo-riley' },
  { label: 'Jordan · Other organisation', token: 'demo-jordan' },
  { label: 'Maya · Candidate', token: 'demo-maya' },
  { label: 'Daniel · Candidate', token: 'demo-daniel' },
  { label: 'Priya · Candidate', token: 'demo-priya' },
]

const statusLabel = labelStatus
const pageTitles: Record<Page, string> = {
  dashboard: 'Dashboard', profile: 'My profile', cv: 'My CV', jobs: 'Job search',
  vacancies: 'Vacancies', applications: 'Applications', notifications: 'Activity',
}

function App() {
  const [token, setToken] = useState(personas[0].token)
  const [workspace, setWorkspace] = useState<Workspace | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [assessmentId, setAssessmentId] = useState<number | null>(null)
  const [vacancy, setVacancy] = useState(1)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState<Page>('dashboard')
  const [vacancyFilter, setVacancyFilter] = useState<number | null>(null)

  useEffect(() => {
    let active = true
    setWorkspace(null)
    setSelected(null)
    setAssessmentId(null)
    setError('')
    setNotice('')
    setSearch('')
    setStatusFilter('all')
    setPage('dashboard')
    setVacancyFilter(null)
    request<Workspace>(token, '/workspace').then(data => {
      if (active) {
        setWorkspace(data)
        setVacancy(data.vacancies[0]?.id ?? 0)
      }
    }).catch(err => { if (active) setError(err.message) })
    return () => { active = false }
  }, [token])

  const visible = (workspace?.applications ?? []).filter(app =>
    (vacancyFilter === null || app.vacancy_id === vacancyFilter) &&
    (statusFilter === 'all' || app.status === statusFilter) &&
    [app.title, app.candidate, String(app.id)].some(value => value.toLowerCase().includes(search.trim().toLowerCase())))
  const current = visible.find(a => a.id === selected) ?? visible[0]
  const statuses = [...new Set((workspace?.applications ?? []).map(app => app.status))]
  const assessment = current?.assessments.find(a => a.id === assessmentId) ?? current?.assessments.at(-1)
  const candidate = workspace?.actor.role === 'candidate'

  async function action(path: string, body?: unknown) {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const result = await request<{ message: string; id?: number }>(token, path, 'POST', body)
      const data = await request<Workspace>(token, '/workspace')
      setWorkspace(data)
      if (path === '/applications' && result.id) setSelected(result.id)
      if (path.endsWith('/assess') && result.id) setAssessmentId(result.id)
      setNotice(result.message)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete request.')
    } finally {
      setBusy(false)
    }
  }

  function chooseApplication(app: Application) {
    setSelected(app.id)
    setAssessmentId(null)
    setNotice('')
    setError('')
  }

  function navigate(next: Page) {
    setPage(next)
    setSearch('')
    setStatusFilter('all')
    setVacancyFilter(null)
    setNotice('')
    setError('')
  }

  function openApplication(app: Application) {
    chooseApplication(app)
    setSearch('')
    setStatusFilter('all')
    setVacancyFilter(null)
    setPage('applications')
  }

  const navigation: Page[] = candidate
    ? ['dashboard', 'profile', 'cv', 'jobs', 'applications', 'notifications']
    : ['dashboard', 'vacancies', 'applications', 'notifications']

  return <div className="portal-shell">
    <header className="topbar">
      <div className="brand"><span className="mark"><Icon name="check" /></span><span>HireFit</span></div>
      <span className="tagline">Right fit. Right opportunities.</span>
      <div className="header-right">
        <span className="demo-pill"><span className="dot" /> Local prototype</span>
        <label className="persona">Demo identity
          <select value={token} disabled={busy} onChange={e => setToken(e.target.value)}>
            {personas.map(p => <option key={p.token} value={p.token}>{p.label}</option>)}
          </select>
        </label>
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
          profile: 'Review your candidate profile.', cv: 'Review your CV versions and assessment readiness.',
          jobs: 'Explore available opportunities.', vacancies: 'Browse your organisation’s vacancies.',
          applications: 'Review application progress and assessments.', notifications: 'Review application activity.',
        }[page]}</p>
      </div>
      {notice && <div className="message success" role="status">{notice}</div>}
      {error && <div className="message error" role="alert">{error}</div>}
      {!workspace && !error && <p role="status">Loading workspace…</p>}
      {workspace && page === 'dashboard' && <div className="portal-content"><Dashboard workspace={workspace} navigate={navigate} open={openApplication} /></div>}
      {workspace && !['dashboard', 'applications'].includes(page) && <div className="portal-content">
        <PortalSection key={page} page={page} workspace={workspace} busy={busy} open={openApplication}
          viewVacancy={id => { navigate('applications'); setVacancyFilter(id) }}
          apply={id => { navigate('applications'); void action('/applications', { vacancyId: id }) }}
          attach={id => void action('/applications/' + id + '/cv')} />
      </div>}
      {workspace && page === 'applications' && <div className="layout">
        <aside className="panel sidebar">
          <div className="panel-heading"><h2>{candidate ? 'My applications' : 'Received applications'}</h2><span className="count">{workspace.applications.length}</span></div>
          <div className="filters">
            {vacancyFilter !== null && <button className="secondary" onClick={() => setVacancyFilter(null)}>Clear vacancy filter</button>}
            <label>Search applications<input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder={candidate ? 'Search vacancies' : 'Candidate or vacancy'} /></label>
            <label>Status<select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="all">All statuses</option>
              {statuses.map(status => <option key={status} value={status}>{statusLabel(status)}</option>)}
            </select></label>
          </div>
          <div className="application-list">
            {workspace.applications.length === 0 && <p className="muted">No visible applications.</p>}
            {workspace.applications.length > 0 && visible.length === 0 && <p className="muted">No applications match these filters.</p>}
            {visible.map(app => <button key={app.id}
              className={'app-item ' + (current?.id === app.id ? 'active' : '')}
              onClick={() => chooseApplication(app)}>
              <strong>{app.title}</strong>
              <span>{candidate ? 'Application #' + app.id : app.candidate}</span>
              <span className={'status ' + app.status}>{statusLabel(app.status)}</span>
            </button>)}
          </div>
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
              <div className="facts">
                <div><span>CV evidence</span><strong>{current.cv_version ? 'Version ' + current.cv_version : 'Awaiting CV'}</strong></div>
                <div><span>Assessment eligibility</span><strong>{current.validated && ['submitted', 'under_review', 'shortlisted', 'offered'].includes(current.status) ? 'CV validated' : 'Not eligible'}</strong></div>
              </div>
              {['submitted', 'under_review', 'shortlisted', 'offered'].includes(current.status) && <div className="actions">
                {candidate ? <>
                  <button disabled={busy} onClick={() => action('/applications/' + current.id + '/cv')}>{current.cv_version ? 'Add next synthetic CV version' : 'Attach validated synthetic CV'}</button>
                  <button className="secondary" disabled={busy} onClick={() => {
                    if (window.confirm('Withdraw this application? This is permanent.')) action('/applications/' + current.id + '/withdraw')
                  }}>Withdraw</button>
                </> : <>
                  <button disabled={busy || !current.validated} onClick={() => action('/applications/' + current.id + '/assess')}>Run assessment</button>
                  {current.status === 'submitted' && <button className="secondary" disabled={busy} onClick={() => action('/applications/' + current.id + '/review', { status: 'under_review' })}>Start review</button>}
                  {current.status === 'under_review' && <button className="secondary" disabled={busy} onClick={() => action('/applications/' + current.id + '/review', { status: 'shortlisted' })}>Shortlist</button>}
                  {['under_review', 'shortlisted', 'offered'].includes(current.status) && <button className="secondary" disabled={busy} onClick={() => {
                    if (window.confirm('Final rejection removes ordinary recruiter access. Continue?')) action('/applications/' + current.id + '/reject')
                  }}>Final reject</button>}
                </>}
              </div>}
            </div>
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
      <div><strong>Overall match score</strong><p>CV record #{assessment.cvVersionId} · {assessment.configurationVersion}</p></div>
    </div>
    <div className="category-list">
      {Object.entries(result.categories).map(([key, cat]) => <div className="category" key={key}>
        <div className="category-title"><strong>{categoryLabels[key] ?? key}</strong><span>{formatScore(cat.score)} / 100</span></div>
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

createRoot(document.getElementById('root')!).render(<App />)
