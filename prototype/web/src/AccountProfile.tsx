import { useEffect, useRef, useState, type FormEvent } from 'react'
import { authRequest, AuthRequestError, type AuthUser } from './authClient'
import { normalizeProfileName, profileGuidance } from './profileLogic'

export function AccountProfile({ user, onSaved, onDirtyChange }: { user: AuthUser; onSaved: (user: AuthUser) => void; onDirtyChange: (dirty: boolean) => void }) {
  const [name, setName] = useState(user.name)
  const [revision, setRevision] = useState(user.profileRevision)
  const [original, setOriginal] = useState(user.name)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [fieldError, setFieldError] = useState('')
  const [conflict, setConflict] = useState(false)
  const pending = useRef<AbortController | null>(null)
  useEffect(() => () => { pending.current?.abort(); pending.current = null }, [user.id])
  function beginRequest() {
    pending.current?.abort()
    const controller = new AbortController()
    pending.current = controller
    return controller
  }
  const dirty = name !== original
  useEffect(() => { onDirtyChange(dirty); return () => onDirtyChange(false) }, [dirty, onDirtyChange])
  useEffect(() => {
    if (!dirty) { setName(user.name); setOriginal(user.name); setRevision(user.profileRevision) }
    else if (revision !== user.profileRevision) setConflict(true)
  }, [user, dirty, revision])
  useEffect(() => {
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = '' }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const request = beginRequest()
    const normalized = normalizeProfileName(name)
    setMessage(''); setError(''); setFieldError('')
    if (!normalized || normalized.length > 160) { setFieldError('Enter a name of up to 160 characters.'); return }
    setBusy(true)
    try {
      const result = await authRequest<{ user: AuthUser }>('profile', { name: normalized, profileRevision: revision }, 'PUT', request.signal)
      if (request.signal.aborted) return
      setName(result.user.name); setOriginal(result.user.name); setRevision(result.user.profileRevision)
      setConflict(false); setMessage('Profile saved.'); onSaved(result.user)
    } catch (e) {
      if (request.signal.aborted) return
      if (e instanceof AuthRequestError && e.status === 409) setConflict(true)
      else if (e instanceof AuthRequestError && e.fields.name) setFieldError(e.fields.name[0])
      else setError(e instanceof Error ? e.message : 'Unable to save profile.')
    } finally { if (!request.signal.aborted) setBusy(false) }
  }
  async function reload() {
    const request = beginRequest()
    setBusy(true); setError('')
    try {
      const result = await authRequest<{ user: AuthUser }>('me', undefined, 'POST', request.signal)
      if (request.signal.aborted) return
      setName(result.user.name); setOriginal(result.user.name); setRevision(result.user.profileRevision)
      setConflict(false); setFieldError(''); setMessage('Latest profile loaded.'); onSaved(result.user)
    } catch { if (!request.signal.aborted) setError('Unable to load the latest profile.') } finally { if (!request.signal.aborted) setBusy(false) }
  }
  return <section className="account-profile">
    <h2>Personal details</h2><p>Email address · {user.email}</p>
    <form onSubmit={e => void save(e)}>
      <label>Full name<input name="name" autoComplete="name" value={name} maxLength={160} required disabled={busy}
        aria-invalid={!!fieldError} aria-describedby={fieldError ? 'profile-name-error' : undefined}
        onChange={e => { setName(e.target.value); setMessage(''); setFieldError('') }} /></label>
      {fieldError && <p id="profile-name-error" role="alert">{fieldError}</p>}
      {dirty && <p role="status">Unsaved changes</p>}
      {conflict && <p role="alert">This profile changed elsewhere. Reloading will discard your unsaved name.
        <button type="button" className="secondary" disabled={busy} onClick={() => void reload()}>Reload latest profile</button></p>}
      <button disabled={busy || !dirty || conflict}>{busy ? 'Saving…' : 'Save profile'}</button>
    </form>
    {message && <p role="status">{message}</p>}{error && <p role="alert">{error}</p>}
    <h2>Profile guidance</h2>
    <ul>{profileGuidance(name).map(item => <li key={item.label}>{item.label} · {item.state}</li>)}</ul>
    <p>Professional sections need the approved candidate-profile and CV persistence integration. Profile completeness is optional and does not determine CV validation, application or assessment eligibility.</p>
    <p>Job-fit assessments use documented, authorised evidence. Missing information does not establish lack of experience.</p>
  </section>
}
