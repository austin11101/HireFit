import { useEffect, useState } from 'react'
import { request } from './api'
import { labelStatus } from './PortalViews'

type Event = { kind: string; new_value: string | null; created_at: string }
export function CandidateHistory({ token, id, version }: { token: string; id: number; version?: string }) {
  const [events, setEvents] = useState<Event[] | null>(null)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let active = true
    setEvents(null); setError(false)
    request<Event[]>(token, `/applications/${id}/candidate-history`).then(rows => { if (active) setEvents(rows) })
      .catch(() => { if (active) setError(true) })
    return () => { active = false }
  }, [token, id, version, attempt])
  return <section className="panel"><h2>Application timeline</h2>
    {error ? <><p role="alert">Unable to load your application timeline.</p><button className="secondary" onClick={() => setAttempt(n => n + 1)}>Retry</button></>
      : events === null ? <p role="status">Loading timeline…</p> : !events.length ? <p className="muted">No timeline events available.</p>
        : <ol>{events.map((event, index) => <li key={index}>{labelStatus(event.kind)}{event.kind === 'application_status' && event.new_value ? ' · ' + labelStatus(event.new_value) : ''} · {event.created_at}</li>)}</ol>}
  </section>
}
