import { useEffect, useState } from 'react'
import { request } from './api'
import { labelStatus } from './PortalViews'

type Requirement = { id: string; label: string; category: string; priority: string }
type Vacancy = { id: number; title: string; description: string | null; requirements: Requirement[];
  requirements_confirmed: boolean; status: string; version: number }
const categories = ['skills', 'experience', 'education', 'responsibilities', 'additional']
const empty = (): Vacancy => ({ id: 0, title: '', description: '', requirements: [
  { id: 'requirement-1', label: '', category: 'skills', priority: 'mandatory' },
], requirements_confirmed: false, status: 'draft', version: 1 })

export function VacancyManager({ token, viewVacancy, onChange, counts }: { token: string; viewVacancy: (id: number) => void; onChange: () => Promise<void>; counts: Record<number, number> }) {
  const [rows, setRows] = useState<Vacancy[]>([])
  const [editing, setEditing] = useState<Vacancy | null>(null)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [loading, setLoading] = useState(true)
  const [canReopen, setCanReopen] = useState(false)
  const [details, setDetails] = useState<Vacancy | null>(null)
  const [versions, setVersions] = useState<{ version: number; created_at: string; snapshot: { title: string; description?: string; requirements: Requirement[] } }[] | null>(null)
  async function reload() { setRows(await request<Vacancy[]>(token, '/vacancies')) }
  useEffect(() => {
    let active = true
    request<Vacancy[]>(token, '/vacancies').then(r => { if (active) setRows(r) })
      .catch(e => { if (active) setError(e.message) }).finally(() => { if (active) setLoading(false) })
    request<{ manageExceptions: boolean }>(token, '/recruiter-capabilities')
      .then(r => { if (active) setCanReopen(r.manageExceptions) }).catch(() => {})
    return () => { active = false }
  }, [token])
  async function perform(path: string, method: string, body: unknown) {
    setBusy(true); setError(''); setNotice('')
    try {
      const result = await request<{ message: string }>(token, path, method, body)
      await reload(); await onChange(); setEditing(null); setNotice(result.message)
    } catch (e) { setError(e instanceof Error ? e.message : 'Request failed.') }
    finally { setBusy(false) }
  }
  function changeRequirement(index: number, change: Partial<Requirement>) {
    if (!editing) return
    setEditing({ ...editing, requirements_confirmed: false,
      requirements: editing.requirements.map((r, i) => i === index ? { ...r, ...change } : r) })
  }
  async function extract() {
    if (!editing?.description?.trim()) { setError('Enter the original description first.'); return }
    setBusy(true); setError('')
    try {
      const result = await request<{ suggestions: Omit<Requirement, 'id'>[] }>(token, '/vacancies/extract', 'POST', { description: editing.description })
      if (result.suggestions.length) setEditing({ ...editing, requirements_confirmed: false,
        requirements: result.suggestions.map((r, i) => ({ id: 'requirement-' + (i + 1), label: r.label, category: r.category, priority: r.priority })) })
      setNotice('Low-confidence local suggestions generated. Review each requirement before confirming.')
    } catch (e) { setError(e instanceof Error ? e.message : 'Extraction failed.') }
    finally { setBusy(false) }
  }
  return <div className="panel">
    <div className="panel-heading"><h2>Organisation vacancies</h2>
      {!editing && <button onClick={() => { setEditing(empty()); setNotice(''); setError('') }}>Create vacancy</button>}</div>
    {error && <p className="error" role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}
    {versions && <div className="panel"><h3>Vacancy version history</h3>
      <button className="secondary" onClick={() => setVersions(null)}>Close history</button>
      {!versions.length && <p className="muted">No recorded versions.</p>}
      {versions.map(v => <details key={v.version}><summary>Version {v.version} · {v.created_at}</summary>
        <strong>{v.snapshot.title}</strong><p>{v.snapshot.description || 'No description recorded.'}</p>
        <ul>{v.snapshot.requirements?.map(r => <li key={r.id}>{r.label} · {labelStatus(r.priority)}</li>)}</ul></details>)}</div>}
    {details && <div className="panel"><h3>{details.title}</h3><p>{details.description || 'No description recorded.'}</p>
      <p>{labelStatus(details.status)} · Version {details.version}</p><ul>{details.requirements.map(r =>
        <li key={r.id}>{r.label} · {labelStatus(r.category)} · {labelStatus(r.priority)}</li>)}</ul>
      <button className="secondary" onClick={() => setDetails(null)}>Close details</button></div>}
    {editing ? <form className="preview-form" onSubmit={e => {
      e.preventDefault()
      void perform(editing.id ? '/vacancies/' + editing.id : '/vacancies', editing.id ? 'PUT' : 'POST',
        { title: editing.title, description: editing.description, requirements: editing.requirements, confirmed: editing.requirements_confirmed })
    }}>
      <h3>{editing.id ? 'Edit vacancy' : 'New draft vacancy'}</h3>
      <label className="field">Job title<input required maxLength={160} value={editing.title}
        onChange={e => setEditing({ ...editing, title: e.target.value })} /></label>
      <label className="field">Original vacancy description<textarea rows={5} value={editing.description ?? ''}
        onChange={e => setEditing({ ...editing, description: e.target.value, requirements_confirmed: false })} /></label>
      <h3>Review requirements</h3><p className="muted">Local suggestions are unconfirmed and may be ambiguous. Review each before publishing.</p>
      <button type="button" className="secondary" disabled={busy || !editing.description} onClick={() => void extract()}>Suggest requirements from description</button>
      {editing.requirements.map((r, i) => <div className="form-grid" key={r.id}>
        <label className="field">Requirement {i + 1}<input required value={r.label} onChange={e => changeRequirement(i, { label: e.target.value })} /></label>
        <label className="field">Category<select value={r.category} onChange={e => changeRequirement(i, { category: e.target.value })}>
          {categories.map(c => <option key={c} value={c}>{labelStatus(c)}</option>)}</select></label>
        <label className="field">Priority<select value={r.priority} onChange={e => changeRequirement(i, { priority: e.target.value })}>
          {['mandatory', 'preferred', 'optional'].map(p => <option key={p} value={p}>{labelStatus(p)}</option>)}</select></label>
        <button type="button" className="secondary" disabled={editing.requirements.length < 2} onClick={() =>
          setEditing({ ...editing, requirements_confirmed: false, requirements: editing.requirements.filter((_, index) => i !== index) })}>Remove requirement</button>
      </div>)}
      <button type="button" className="secondary" onClick={() => {
        const ids = new Set(editing.requirements.map(r => r.id))
        let n = 1; while (ids.has('requirement-' + n)) n++
        setEditing({ ...editing, requirements_confirmed: false, requirements: [...editing.requirements,
          { id: 'requirement-' + n, label: '', category: 'skills', priority: 'preferred' }] })
      }}>Add requirement</button>
      <label className="field"><span><input type="checkbox" checked={editing.requirements_confirmed}
        onChange={e => setEditing({ ...editing, requirements_confirmed: e.target.checked })} /> I have reviewed and confirmed these requirements</span></label>
      <div className="actions"><button disabled={busy}>Save {editing.id ? 'changes' : 'draft'}</button>
        <button type="button" className="secondary" disabled={busy} onClick={() => setEditing(null)}>Cancel</button></div>
    </form> : <>
      <div className="filters inline-filters"><label>Search vacancies<input value={query} onChange={e => setQuery(e.target.value)} /></label>
        <label>Status<select value={status} onChange={e => setStatus(e.target.value)}><option value="all">All</option>
          {['draft', 'published', 'closed', 'archived'].map(s => <option key={s} value={s}>{labelStatus(s)}</option>)}</select></label></div>
      {loading ? <p role="status">Loading vacancies…</p> : <div className="table-scroll"><table>
        <thead><tr><th>Vacancy</th><th>Status</th><th>Version</th><th>Visible applications</th><th>Actions</th></tr></thead>
        <tbody>{rows.filter(v => v.title.toLowerCase().includes(query.toLowerCase()) && (status === 'all' || v.status === status)).map(v =>
          <tr key={v.id}><td>{v.title}</td><td>{labelStatus(v.status)}</td><td>{v.version}</td><td>{counts[v.id] ?? 0}</td><td>
            <div className="actions"><button className="link-button" onClick={() => viewVacancy(v.id)}>Applications</button>
              <button className="link-button" onClick={() => {
                request<Vacancy>(token, '/vacancies/' + v.id).then(setDetails).catch(e => setError(e.message))
              }}>Details</button>
              <button className="link-button" onClick={() => {
                setError('')
                request<NonNullable<typeof versions>>(token, '/vacancies/' + v.id + '/versions').then(setVersions).catch(e => setError(e.message))
              }}>Versions</button>
              {['draft', 'published'].includes(v.status) && <button className="link-button" onClick={() => {
                setEditing(structuredClone(v)); setError(''); setNotice('')
              }}>Edit</button>}
              {v.status === 'draft' && <button disabled={busy || !v.requirements_confirmed || !v.description}
                onClick={() => void perform('/vacancies/' + v.id + '/status', 'POST', { status: 'published' })}>Publish</button>}
              {v.status === 'published' && <button className="secondary" disabled={busy}
                onClick={() => void perform('/vacancies/' + v.id + '/status', 'POST', { status: 'closed' })}>Close</button>}
              {v.status === 'closed' && <button className="secondary" disabled={busy}
                onClick={() => void perform('/vacancies/' + v.id + '/status', 'POST', { status: 'archived' })}>Archive</button>}
              {['closed', 'archived'].includes(v.status) && canReopen && <button className="secondary" disabled={busy}
                onClick={() => void perform('/vacancies/' + v.id + '/status', 'POST', { status: 'published' })}>Reopen</button>}
            </div></td></tr>)}</tbody></table></div>}
    </>}
  </div>
}
