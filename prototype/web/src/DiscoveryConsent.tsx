import { useEffect, useState } from 'react'
import { request } from './api'

export function DiscoveryConsent({ token }: { token: string }) {
  const [value, setValue] = useState<boolean | null>(null)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [loadError, setLoadError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let active = true
    setValue(null); setLoadError(false); setMessage('')
    request<{ optedIn: boolean }>(token, '/discovery-consent').then(r => { if (active) setValue(r.optedIn) })
      .catch(() => { if (active) setLoadError(true) })
    return () => { active = false }
  }, [token, attempt])
  async function change(optedIn: boolean) {
    setBusy(true); setMessage('')
    try {
      await request(token, '/discovery-consent', 'PUT', { optedIn })
      setValue(optedIn); setMessage('Preference saved.')
    } catch (e) { setMessage(e instanceof Error ? e.message : 'Unable to save preference.') }
    finally { setBusy(false) }
  }
  return <div className="panel"><h2>Recruiter discovery preference</h2>
    <p className="muted">This preference does not grant recruiter discovery or CV access. Discovery remains unavailable pending policy approval. Existing applications are unaffected.</p>
    {loadError ? <div><p role="alert">Unable to load preference.</p>
      <button className="secondary" onClick={() => setAttempt(n => n + 1)}>Retry</button></div>
      : value === null ? <p role="status">Loading preference…</p> : <>
      <p>Current preference · {value ? 'Opted in' : 'Opted out'}</p>
      <button className="secondary" disabled={busy} onClick={() => void change(!value)}>{value ? 'Opt out' : 'Opt in'}</button></>}
    {message && <p role="status">{message}</p>}
  </div>
}
