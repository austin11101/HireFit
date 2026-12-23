import { useEffect, useRef, useState, type FormEvent } from 'react'
import { profileSections, profileCompletion, validateProfileValue, type ProfileSection, type ProfileValue, type StructuredProfile } from './candidateProfileFields'
import type { Workspace } from './types'
import { workflowFetch } from './api'

async function profileRequest(token: string, body?: unknown): Promise<StructuredProfile> {
  const response = await workflowFetch(token, '/candidate-profile', { method: body ? 'PUT' : 'GET', cache: 'no-store',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    ...(body ? { body: JSON.stringify(body) } : {}) })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw Object.assign(new Error(response.status === 409 ? 'Profile changed elsewhere. Reload before saving.' : data.message || 'Unable to save profile.'),
    { fields: data.errors ?? {}, conflict: response.status === 409 })
  return data
}

export function CandidateProfile({ token, cvVersions, openCv, onDirtyChange, onNameChange, targetSection }: { token: string; cvVersions: Workspace['cvVersions']; openCv: () => void; onDirtyChange: (dirty: boolean) => void; onNameChange: (name: string) => void; targetSection?: ProfileSection | null }) {
  const [profile, setProfile] = useState<StructuredProfile | null>(null)
  const [edit, setEdit] = useState<{ section: ProfileSection; id?: string; value: ProfileValue; original: string } | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [conflict, setConflict] = useState(false)
  const [preview, setPreview] = useState(false)
  const generation = useRef(0)
  async function load() {
    const n = ++generation.current
    try { const p = await profileRequest(token); if (n === generation.current) {
      setProfile(p); setEdit(null); setConflict(false); setError('')
      if (typeof p.personal.display_name === 'string' && p.personal.display_name.trim()) onNameChange(p.personal.display_name)
    } }
    catch { if (n === generation.current) setError('Unable to load your profile.') }
  }
  useEffect(() => { setProfile(null); setEdit(null); setNotice(''); setBusy(false); setPreview(false); void load(); return () => { generation.current++ } }, [token])
  useEffect(() => {
    if (profile && targetSection) document.getElementById('profile-' + targetSection)?.scrollIntoView({ block: 'start' })
  }, [!!profile, targetSection])
  const dirty = !!edit && JSON.stringify(edit.value) !== edit.original
  useEffect(() => { onDirtyChange(dirty); return () => onDirtyChange(false) }, [dirty, onDirtyChange])
  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', warn); return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])
  function begin(section: ProfileSection, value: ProfileValue = {}, id?: string) {
    if (dirty && !window.confirm('Discard unsaved changes?')) return
    setEdit({ section, id, value: { ...value }, original: JSON.stringify(value) }); setErrors({}); setError(''); setNotice(''); setConflict(false)
  }
  async function persist(operation: 'save' | 'remove', section: ProfileSection, value: ProfileValue, id?: string) {
    if (!profile) return
    if (operation === 'save' && (section === 'experience' || section === 'education')) value = { current: false, ...value }
    const validation = operation === 'save' ? validateProfileValue(section, value) : {}
    setErrors(validation); setError(''); setNotice('')
    if (Object.keys(validation).length) return
    const n = ++generation.current; setBusy(true)
    try {
      const p = await profileRequest(token, { revision: profile.revision, section, operation, entryId: id, value })
      if (n !== generation.current) return
      setProfile(p); setEdit(null); setConflict(false); setNotice(operation === 'remove' ? 'Entry removed.' : 'Profile section saved.')
      if (typeof p.personal.display_name === 'string' && p.personal.display_name.trim()) onNameChange(p.personal.display_name)
    } catch (e) {
      if (n !== generation.current) return
      const err = e as Error & { fields?: Record<string, string[]>; conflict?: boolean }
      setError(err.message); setConflict(!!err.conflict)
      setErrors(Object.fromEntries(Object.entries(err.fields ?? {}).map(([k, v]) => [k, v[0]])))
    } finally { if (n === generation.current) setBusy(false) }
  }
  function submit(e: FormEvent) { e.preventDefault(); if (edit) void persist('save', edit.section, edit.value, edit.id) }
  if (!profile) return <section className="panel"><h2>My profile</h2>{error ? <><p role="alert">{error}</p><button onClick={() => void load()}>Retry</button></> : <p role="status">Loading profile…</p>}</section>
  const completion = profileCompletion(profile)
  return <section className="panel structured-profile">
    <div className="panel-heading"><div><h2>My professional profile</h2><p className="muted">Private to this profile. Local prototype uses fictional data only.</p></div>
      <button className="secondary" onClick={() => { if (dirty && !window.confirm('Discard unsaved changes?')) return; setEdit(null); setPreview(!preview) }}>{preview ? 'Back to editing' : 'Private preview'}</button></div>
    <div className="profile-completion"><strong>Profile sections · {completion}%</strong><progress value={completion} max={100} aria-label="Profile sections populated" />
      <p className="muted">Guidance only. Optional sections do not block applications or determine CV validation or assessment eligibility.</p></div>
    {!preview && <nav className="profile-section-nav" aria-label="Profile sections">{profileSections.map(s => <a href={'#profile-' + s.id} key={s.id}>{s.label}</a>)}</nav>}
    {error && <p role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}
    {conflict && <button className="secondary" disabled={busy} onClick={() => { if (window.confirm('Discard your edits and load the latest profile?')) { setBusy(true); void load().finally(() => setBusy(false)) } }}>Load latest profile</button>}
    {profileSections.map(section => {
      const entries: { value: ProfileValue; id?: string }[] = section.singular
        ? (profile[section.id] as StructuredProfile['skills']).map(v => ({ value: v, id: v.id }))
        : [{ value: profile[section.id] as ProfileValue }]
      const editing = edit?.section === section.id
      return <section key={section.id} id={'profile-' + section.id} className="profile-section">
        <div className="panel-heading"><h3>{section.label}</h3>{!preview && !editing && <button className="secondary" disabled={busy}
          onClick={() => begin(section.id, section.singular ? {} : entries[0].value)}>{section.singular ? 'Add ' + section.singular : 'Edit'}</button>}</div>
        {!editing && !preview && (section.singular ? !entries.length : !Object.values(entries[0].value).some(v => typeof v === 'string' && v.trim())) &&
          <p className="muted">Optional · Add information here when available.</p>}
        {editing && edit && <form onSubmit={submit}>
          <div className="profile-fields">{section.fields.map(field => {
            const v = edit.value[field.key]
            const change = (value: string | boolean) => { setEdit({ ...edit, value: { ...edit.value, [field.key]: value } }); setErrors(old => ({ ...old, [field.key]: '' })) }
            const common = { disabled: busy, 'aria-invalid': !!errors[field.key], 'aria-describedby': errors[field.key] ? 'error-' + field.key : undefined }
            return <label className="field" key={field.key}>{field.label}
              {field.type === 'textarea' ? <textarea {...common} value={String(v ?? '')} onChange={e => change(e.target.value)} />
                : field.type === 'select' ? <select {...common} value={String(v ?? '')} onChange={e => change(e.target.value)}><option value="">Select</option>{field.options?.map(o => <option key={o}>{o}</option>)}</select>
                : <input {...common} type={field.type ?? 'text'} checked={field.type === 'checkbox' ? !!v : undefined}
                  value={field.type === 'checkbox' ? undefined : String(v ?? '')} onChange={e => change(field.type === 'checkbox' ? e.target.checked : e.target.value)} />}
              {errors[field.key] && <span id={'error-' + field.key} role="alert">{errors[field.key]}</span>}
            </label>
          })}</div>
          {dirty && <p role="status">Unsaved changes</p>}
          <div className="actions"><button disabled={busy || conflict}>{busy ? 'Saving…' : 'Save'}</button><button type="button" className="secondary" disabled={busy} onClick={() => { if (!dirty || window.confirm('Discard unsaved changes?')) { setEdit(null); setErrors({}); setError('') } }}>Cancel</button></div>
        </form>}
        {entries.map((entry, index) => editing && edit?.id === entry.id && (entry.id || !section.singular) ? null : <div className="profile-entry" key={entry.id ?? index}>
          {entry.id && <small className="muted">{entry.value.source === 'candidate_entered' ? 'Candidate entered' : 'Source recorded'}</small>}
          {section.fields.some(f => entry.value[f.key] != null && entry.value[f.key] !== '') ? <dl>{section.fields.filter(f => entry.value[f.key] != null && entry.value[f.key] !== '').map(f =>
            <div key={f.key}><dt>{f.label}</dt><dd>{typeof entry.value[f.key] === 'boolean' ? entry.value[f.key] ? 'Yes' : 'No' : String(entry.value[f.key])}</dd></div>)}</dl> : <p className="muted">No information added yet.</p>}
          {!preview && section.singular && !editing && <div className="actions"><button className="secondary" onClick={() => begin(section.id, entry.value, entry.id)}>Edit</button>
            <button className="secondary" disabled={busy} onClick={() => { if ((!dirty || window.confirm('Discard unsaved changes?')) && window.confirm('Remove this entry?')) void persist('remove', section.id, {}, entry.id) }}>Remove</button></div>}
        </div>)}
        {!entries.length && !editing && <p className="muted">No entries added yet.</p>}
      </section>
    })}
    <p className="muted">Candidate-entered information is private. CV versions and completed assessments remain separate. Missing information does not establish a lack of experience.</p>
    <section className="profile-section"><h3>Career preferences</h3><p className="muted">Desired roles, work arrangements, locations, salary and work authorisation require a confirmed field and disclosure policy before editing.</p></section>
    <section className="profile-section"><h3>Online professional profiles</h3><p className="muted">Professional links are awaiting a supported persistence and privacy policy.</p></section>
    <section className="profile-section"><h3>CV and supporting documents</h3>
      {cvVersions.length ? cvVersions.map(cv => <p key={cv.id}>CV version {cv.version} · {cv.validated ? 'Validated' : 'Awaiting validation'}</p>) : <p className="muted">No CV versions available.</p>}
      <button className="secondary" onClick={openCv}>Manage My CVs</button></section>
    <p className="muted">Supporting-document uploads await the approved file-security workflow.</p>
  </section>
}
