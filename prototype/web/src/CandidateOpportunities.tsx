import { useEffect, useRef, useState } from 'react'
import { categoryLabels, formatScore, request } from './api'
import type { Result, Workspace } from './types'

type Opportunity = { id: number; title: string; organisation: string; description: string | null; version: number; assessmentAvailable: boolean; requirements: { label: string; category: string; priority: string }[] }
type Preview = { vacancyVersion: number; cvVersion: number; configurationVersion: string; result: Result }

export function CandidateOpportunities({ token, workspace, apply, busy }: {
  token: string; workspace: Workspace; apply: (id: number, cvVersionId?: number) => void; busy: boolean
}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [jobs, setJobs] = useState<{ id: number; title: string; organisation?: string }[]>(workspace.vacancies)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const [detail, setDetail] = useState<Opportunity | null>(null)
  const [cv, setCv] = useState<number | null>(null)
  const [previewCv, setPreviewCv] = useState<number | null>(null)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const generation = useRef(0)
  useEffect(() => () => { generation.current++ }, [])
  useEffect(() => {
    let active = true
    setError('')
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams({ q: query, category, page: String(page) })
      request<{ items: { id: number; title: string; organisation: string }[]; hasMore: boolean }>(token, '/opportunities?' + params.toString())
        .then(data => { if (active) { setJobs(data.items); setHasMore(data.hasMore); setError('') } })
        .catch(e => { if (active) { setJobs([]); setHasMore(false); setError(e.message) } })
    }, 200)
    return () => { active = false; window.clearTimeout(timer) }
  }, [token, query, category, page])

  async function open(id: number) {
    const current = ++generation.current
    setSelected(id); setDetail(null); setPreview(null); setCv(workspace.currentCvId ?? null); setPreviewCv(workspace.currentCvId ?? null); setError(''); setLoading(true)
    try {
      const data = await request<Opportunity>(token, '/opportunities/' + id)
      if (current === generation.current) setDetail(data)
    } catch (e) { if (current === generation.current) setError(e instanceof Error ? e.message : 'Unable to load vacancy.') }
    finally { if (current === generation.current) setLoading(false) }
  }
  async function assess() {
    if (!selected || !previewCv) return
    const current = ++generation.current
    setPreview(null); setError(''); setLoading(true)
    try {
      const data = await request<Preview>(token, '/opportunities/' + selected + '/preview', 'POST', { cvVersionId: previewCv })
      if (current === generation.current) setPreview(data)
    } catch (e) { if (current === generation.current) setError(e instanceof Error ? e.message : 'Unable to assess vacancy.') }
    finally { if (current === generation.current) setLoading(false) }
  }
  const active = workspace.applications.some(a => a.vacancy_id === selected && ['submitted', 'under_review', 'shortlisted', 'offered'].includes(a.status))
  return <div className="panel">
    <div className="panel-heading"><h2>Published opportunities</h2><span className="count">{jobs.length}</span></div>
    <label className="field">Search vacancies<input type="search" value={query} onChange={e => { setQuery(e.target.value); setPage(1) }} /></label>
    <label className="field">Requirement category<select value={category} onChange={e => { setCategory(e.target.value); setPage(1) }}>
      <option value="">All categories</option>{Object.entries(categoryLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
    </select></label>
    <div className="job-grid">{jobs.map(j => <div className="job-card" key={j.id}><h3>{j.title}</h3><p>{j.organisation}</p>
      <button className="secondary" onClick={() => void open(j.id)}>View opportunity</button></div>)}</div>
    {!jobs.length && <p>No matching vacancies.</p>}
    <div className="actions"><button className="secondary" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Previous</button>
      <span>Page {page}</span><button className="secondary" disabled={!hasMore} onClick={() => setPage(p => p + 1)}>Next</button></div>
    {loading && <p role="status">Loading…</p>}{error && <p role="alert">{error}</p>}
    {detail && <section className="panel"><h2>{detail.title}</h2><p>{detail.organisation}</p><p>{detail.description}</p>
      <h3>Requirements</h3><ul>{detail.requirements.map((r, i) => <li key={i}>{r.label} · {categoryLabels[r.category] ?? r.category} · {r.priority}</li>)}</ul>
      <label className="field">Application CV (optional)<select value={cv ?? ''} onChange={e => {
        generation.current++; setLoading(false); setPreview(null); setCv(e.target.value ? Number(e.target.value) : null)
      }}><option value="">Without CV</option>{workspace.cvVersions.filter(v => v.validated).map(v => <option key={v.id} value={v.id}>Version {v.version}</option>)}</select></label>
      <button className="secondary" disabled={busy || active} onClick={() => apply(detail.id, cv ?? undefined)}>{active ? 'Application active' : cv ? 'Apply with selected CV' : 'Apply without CV'}</button>
      <h3>Private job-fit preview</h3><p>Assess a validated CV against this vacancy. This does not submit an application. Preview results are temporary.</p>
      {detail.assessmentAvailable ? <><label className="field">Validated CV version<select value={previewCv ?? ''} onChange={e => {
        generation.current++; setLoading(false); setPreview(null); setPreviewCv(e.target.value ? Number(e.target.value) : null)
      }}><option value="">Select a version</option>{workspace.cvVersions.filter(v => v.validated).map(v => <option key={v.id} value={v.id}>Version {v.version}</option>)}</select></label>
        <button className="secondary" disabled={!previewCv || loading} onClick={() => void assess()}>Assess my CV</button></> : <p>Assessment requires an owned or explicitly authorised job description. Viewing a published vacancy does not grant this access.</p>}
      {preview && <div role="status"><h3>Job-fit preview</h3><p>CV v{preview.cvVersion} · Vacancy v{preview.vacancyVersion} · {preview.configurationVersion}</p>
        <p>Overall score {formatScore(preview.result.overall)}</p>
        {Object.entries(preview.result.categories).map(([name, category]) => <div key={name}><h4>{categoryLabels[name] ?? name} · {formatScore(category.score)}</h4>
          <ul>{category.requirements?.map(r => <li key={r.id}>{r.label} · {r.status.replaceAll('_', ' ')}{r.references.length ? ' · ' + r.references.join(', ') : ''}</li>)}</ul></div>)}
        <p>Missing evidence does not establish a lack of experience.</p></div>}
    </section>}
  </div>
}
