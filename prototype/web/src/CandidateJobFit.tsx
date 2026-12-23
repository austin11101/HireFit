import { useEffect, useRef, useState, type FormEvent } from 'react'
import { categoryLabels, formatScore, request } from './api'
import type { Result, Workspace } from './types'

type RequirementInput = { id: string; label: string; category: string; priority: string }
type Job = { id: string; title: string; description: string; version: number; requirements: RequirementInput[] }
type Assessment = { id: string; cvVersionId: number; cvVersion: number; jobDescriptionId: string; jobDescriptionVersion: number; jobTitle: string; createdAt: string; configurationVersion: string; result: Result }
type Evidence = { key: string; status: string; references: string[] }
export function CandidateJobFit({ token, cvVersions, currentCvId }: { token: string; cvVersions: Workspace['cvVersions']; currentCvId?: number | null }) {
  const [jobs, setJobs] = useState<Job[]>([])
  const [reports, setReports] = useState<Assessment[]>([])
  const [cv, setCv] = useState(currentCvId && cvVersions.some(v => v.id === currentCvId && v.validated) ? String(currentCvId) : '')
  const [job, setJob] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [requirements, setRequirements] = useState<RequirementInput[]>([{ id: 'r1', label: '', category: 'skills', priority: 'preferred' }])
  const [creating, setCreating] = useState(false)
  const [selected, setSelected] = useState<Assessment | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [evidence, setEvidence] = useState<Evidence[]>([])
  const [mapping, setMapping] = useState<Record<string, string>>({})
  const actionGeneration = useRef(0)
  const generation = useRef(0)
  useEffect(() => {
    const n = ++generation.current
    Promise.all([request<Job[]>(token, '/candidate-job-descriptions'), request<Assessment[]>(token, '/candidate-assessments')])
      .then(([j, r]) => { if (generation.current === n) { setJobs(j); setReports(r) } })
      .catch(e => { if (generation.current === n) setError(e.message) })
    return () => { generation.current++; actionGeneration.current++ }
  }, [token])
  useEffect(() => {
    let active = true
    setEvidence([]); setMapping({})
    if (cv) request<Evidence[]>(token, '/candidate-cv-evidence/' + encodeURIComponent(cv))
      .then(rows => { if (active) setEvidence(rows) })
      .catch(e => { if (active) setError(e.message) })
    return () => { active = false }
  }, [token, cv, job])
  async function saveJob(e: FormEvent) {
    e.preventDefault(); setError(''); setBusy(true)
    const n = ++actionGeneration.current
    try {
      const created = await request<Job>(token, '/candidate-job-descriptions', 'POST', { title, description, requirements: requirements.map(({ label, category, priority }) => ({ label, category, priority })) })
      if (n !== actionGeneration.current) return
      setJobs(old => [...old, created]); setJob(String(created.id)); setCreating(false); setTitle(''); setDescription('')
      setRequirements([{ id: 'r1', label: '', category: 'skills', priority: 'preferred' }])
    } catch (e) { if (n === actionGeneration.current) setError(e instanceof Error ? e.message : 'Unable to save job description.') }
    finally { if (n === actionGeneration.current) setBusy(false) }
  }
  async function assess() {
    if (!cv || !job) return
    setError(''); setBusy(true); setSelected(null)
    const n = ++actionGeneration.current
    try {
      const evidenceMap = Object.fromEntries(Object.entries(mapping).filter(([, key]) => key))
      const report = await request<Assessment>(token, '/candidate-assessments', 'POST', { cvVersionId: Number(cv), jobDescriptionId: job, evidenceMap })
      if (n !== actionGeneration.current) return
      setReports(old => [report, ...old]); setSelected(report)
    } catch (e) { if (n === actionGeneration.current) setError(e instanceof Error ? e.message : 'Assessment failed.') }
    finally { if (n === actionGeneration.current) setBusy(false) }
  }
  async function openReport(id: string) {
    setError(''); setBusy(true); setSelected(null)
    const n = ++actionGeneration.current
    try { const report = await request<Assessment>(token, '/candidate-assessments/' + encodeURIComponent(id)); if (n === actionGeneration.current) setSelected(report) }
    catch (e) { if (n === actionGeneration.current) setError(e instanceof Error ? e.message : 'Unable to load report.') }
    finally { if (n === actionGeneration.current) setBusy(false) }
  }
  function updateRequirement(index: number, change: Partial<RequirementInput>) {
    setRequirements(old => old.map((r, i) => i === index ? { ...r, ...change } : r))
  }
  return <section className="panel structured-profile">
    <h2>Private job-fit assessment</h2>
    <p>Choose your validated CV and a job description you own. This does not submit an application or share your CV.</p>
    {error && <p role="alert">{error}</p>}
    <button className="secondary" disabled={busy} onClick={() => setCreating(!creating)}>{creating ? 'Close job form' : 'Add owned job description'}</button>
    {creating && <form onSubmit={e => void saveJob(e)} className="profile-section">
      <label className="field">Job title<input required maxLength={180} value={title} onChange={e => setTitle(e.target.value)} /></label>
      <label className="field">Job description<textarea required minLength={40} maxLength={20000} value={description} onChange={e => setDescription(e.target.value)} /></label>
      <h3>Job requirements</h3><p>Enter the requirements from the description for assessment.</p>
      {requirements.map((r, i) => <div className="profile-fields" key={r.id}>
        <label className="field">Requirement<input required value={r.label} onChange={e => updateRequirement(i, { label: e.target.value })} /></label>
        <label className="field">Category<select value={r.category} onChange={e => updateRequirement(i, { category: e.target.value })}>
          {Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label className="field">Priority<select value={r.priority} onChange={e => updateRequirement(i, { priority: e.target.value })}>
          {['mandatory', 'preferred', 'optional'].map(p => <option key={p}>{p}</option>)}</select></label>
        <button type="button" className="secondary" disabled={requirements.length === 1} onClick={() => setRequirements(old => old.filter((_, n) => n !== i))}>Remove requirement</button>
      </div>)}
      <div className="actions"><button type="button" className="secondary" onClick={() => setRequirements(old => [...old, { id: crypto.randomUUID(), label: '', category: 'skills', priority: 'preferred' }])}>Add requirement</button>
      <button disabled={busy}>Save job description</button></div>
    </form>}
    <div className="profile-fields">
      <label className="field">Validated CV<select disabled={busy} value={cv} onChange={e => setCv(e.target.value)}><option value="">Select CV</option>
        {cvVersions.filter(v => v.validated).map(v => <option key={v.id} value={v.id}>Version {v.version}</option>)}</select></label>
      <label className="field">Owned job description<select disabled={busy} value={job} onChange={e => setJob(e.target.value)}><option value="">Select description</option>
        {jobs.map(j => <option key={j.id} value={j.id}>{j.title} · v{j.version}</option>)}</select></label>
    </div>
    {jobs.find(j => String(j.id) === job) && <div className="profile-section"><h3>Review job description</h3><p>{jobs.find(j => String(j.id) === job)?.description}</p>
      {cv && <><h4>Match CV evidence to requirements</h4><p>Select only evidence that directly supports each requirement. These associations are your selections. Leave unmatched requirements unassessed.</p>
        {jobs.find(j => String(j.id) === job)?.requirements.map(r => <label className="field" key={r.id}>{r.label}
          <select value={mapping[r.id] ?? ''} onChange={e => setMapping(old => ({ ...old, [r.id]: e.target.value }))}>
            <option value="">No evidence selected</option>{evidence.map(item => <option key={item.key} value={item.key}>{item.key} · {item.status} · {item.references.join('; ')}</option>)}
          </select></label>)}</>}</div>}
    {!cvVersions.some(v => v.validated) && <p>No validated CV versions available.</p>}
    <button disabled={!cv || !job || busy} onClick={() => void assess()}>{busy ? 'Working…' : 'Start private assessment'}</button>
    {selected && <div className="profile-section"><h3>Job-fit report</h3><p>{selected.jobTitle} · Job v{selected.jobDescriptionVersion} · CV v{selected.cvVersion}</p>
      <p>{selected.createdAt} · {selected.configurationVersion}</p><strong>Overall score {formatScore(selected.result.overall)} / 100</strong>
      {selected.result.overall == null && <p>An overall score needs evidence coverage in every category. Review the category results below.</p>}
      {Object.entries(selected.result.categories).map(([name, c]) => <div key={name}><h4>{categoryLabels[name] ?? name} · {formatScore(c.score)} / 100 · {Math.round(c.weight * 100)}% weight</h4>
        <p>Weighted contribution {c.score == null ? 'Unavailable' : formatScore(c.score * c.weight)} points · Evidence coverage {formatScore(c.coverage)}%</p><ul>{c.requirements?.map(r => <li key={r.id}><strong>{r.label}</strong> · {r.status.replaceAll('_', ' ')}
          {r.references.length > 0 && <small> · {r.references.join('; ')}</small>}
          {r.status !== 'full' && <p>For {r.label}, add or clarify relevant experience in your CV if you have supporting evidence.</p>}</li>)}</ul></div>)}
      <p>Missing evidence does not establish that you lack a skill or experience.</p></div>}
    <div className="profile-section"><h3>My assessment history</h3>{reports.length ? reports.map(r =>
      <div key={r.id} className="record-row"><span>{r.jobTitle} · CV v{r.cvVersion} · {r.createdAt}</span>
        <button className="secondary" disabled={busy} onClick={() => void openReport(r.id)}>View report</button></div>) : <p>No saved assessments yet.</p>}</div>
  </section>
}
