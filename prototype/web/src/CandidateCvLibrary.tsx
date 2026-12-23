import { useEffect, useRef, useState, type FormEvent } from 'react'
import { request } from './api'

type Entry = { key: string; cvId: string; versionId: number | null; version: number; label: string;
  filename: string | null; uploadedAt: string | null; format: string | null; status: string; current: boolean; fileAvailable: boolean }
type Library = { entries: Entry[]; revision: string; currentVersionId: number | null }

export function CandidateCvLibrary({ token, refresh }: { token: string; refresh: () => Promise<void> }) {
  const [library, setLibrary] = useState<Library | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [label, setLabel] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [target, setTarget] = useState('')
  const [editing, setEditing] = useState('')
  const [editLabel, setEditLabel] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const generation = useRef(0)
  useEffect(() => {
    const n = ++generation.current
    request<Library>(token, '/candidate-cvs').then(data => { if (n === generation.current) setLibrary(data) })
      .catch(e => { if (n === generation.current) setError(e.message) })
    return () => { generation.current++ }
  }, [token])

  async function run(operation: () => Promise<unknown>, message: string) {
    const n = ++generation.current
    setBusy(true); setError(''); setNotice('')
    try {
      await operation()
      const data = await request<Library>(token, '/candidate-cvs')
      if (n !== generation.current) return
      setLibrary(data); setNotice(message)
      await refresh()
    } catch (e) {
      if (n !== generation.current) return
      setError(e instanceof Error ? e.message : 'Unable to update CV library.')
      try { const data = await request<Library>(token, '/candidate-cvs'); if (n === generation.current) setLibrary(data) } catch { /* Keep error visible. */ }
    } finally { if (n === generation.current) setBusy(false) }
  }
  async function upload(e: FormEvent) {
    e.preventDefault()
    if (!file || !library) return
    if (!/\.(pdf|docx)$/i.test(file.name) || file.size > 5 * 1024 * 1024 || file.size === 0) {
      setError('Choose a non-empty PDF or DOCX up to 5 MB.'); return
    }
    await run(async () => {
      const form = new FormData()
      form.append('file', file); form.append('label', label.trim()); form.append('revision', library.revision)
      if (target) form.append('cvId', target)
      const response = await fetch('/api/v1/candidate-cvs', { method: 'POST', headers: { Accept: 'application/json', Authorization: 'Bearer ' + token }, body: form })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.message || 'Upload failed.')
      setFile(null); setLabel(''); setTarget(''); if (input.current) input.current.value = ''
    }, 'CV saved in quarantine. A clean malware scan is required before use.')
  }
  return <section className="panel structured-profile">
    <h2>My CVs</h2><p>Manage your private CV library and choose a validated default. Individual applications and assessments can use another eligible version.</p>
    {error && <p role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}
    {!library && <p>Loading CV library…</p>}
    {library?.entries.map(cv => <div className="profile-section" key={cv.key}>
      <h3>{cv.label} · v{cv.version}</h3>
      <p>{cv.filename ?? 'Synthetic record · no document available'} · {cv.format?.toUpperCase() ?? 'Format unavailable'} · {cv.uploadedAt ?? 'Upload date unavailable'}</p>
      <p>{cv.status.replaceAll('_', ' ')} {cv.current && '· Current CV'}</p>
      <div className="actions">
        <button className="secondary" disabled={busy || cv.current || cv.status !== 'validated'} onClick={() => void run(() =>
          request(token, '/candidate-cvs/current', 'PUT', { key: cv.key, revision: library.revision }), 'Current CV updated.')}>
          {cv.current ? 'Current CV' : 'Select as Current CV'}</button>
        <button className="secondary" disabled={busy} onClick={() => { setEditing(cv.key); setEditLabel(cv.label) }}>Rename</button>
      </div>
      {editing === cv.key && <form onSubmit={e => { e.preventDefault(); void run(async () => {
        await request(token, '/candidate-cvs/' + encodeURIComponent(cv.key) + '/label', 'PUT', { label: editLabel, revision: library.revision })
        setEditing('')
      }, 'CV label updated.') }}><label className="field">Display label<input required maxLength={180} value={editLabel} onChange={e => setEditLabel(e.target.value)} /></label>
        <button disabled={busy}>Save label</button></form>}
    </div>)}
    {library && !library.entries.length && <p>No CVs saved yet.</p>}
    {library && <form className="profile-section" onSubmit={e => void upload(e)}>
      <h3>Upload a CV</h3><p>PDF or DOCX, up to 5 MB. Uploads remain quarantined until scanning and validation are available.</p>
      <label className="field">Upload as<select value={target} onChange={e => setTarget(e.target.value)}>
        <option value="">New independent CV</option>{[...new Map(library.entries.map(v => [v.cvId, v])).values()].map(v =>
          <option key={v.cvId} value={v.cvId}>New version of {v.label}</option>)}</select></label>
      <label className="field">Display label<input required maxLength={180} value={label} onChange={e => setLabel(e.target.value)} /></label>
      <label className="field">CV file<input ref={input} type="file" accept=".pdf,.docx" required onChange={e => setFile(e.target.files?.[0] ?? null)} /></label>
      <button disabled={busy || !file || !label.trim()}>Save CV</button>
    </form>}
  </section>
}
