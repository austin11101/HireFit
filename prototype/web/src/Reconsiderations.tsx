import { useEffect, useState } from 'react'
import { request } from './api'

export function Reconsiderations({ token }: { token: string }) {
  const [rows, setRows] = useState<{ id: number; title: string; candidate: string }[]>([])
  const [message, setMessage] = useState('')
  const [allowed, setAllowed] = useState(false)
  useEffect(() => {
    let active = true
    request<{ manageExceptions: boolean }>(token, '/recruiter-capabilities').then(async caps => {
      if (!active) return
      setAllowed(caps.manageExceptions)
      if (caps.manageExceptions) {
        const data = await request<typeof rows>(token, '/reconsiderations')
        if (active) setRows(data)
      }
    }).catch(e => { if (active) setMessage(e.message) })
    return () => { active = false }
  }, [token])
  async function reconsider(id: number) {
    const reason = window.prompt('Reason for exceptional reconsideration')
    if (!reason?.trim()) return
    try {
      const result = await request<{ message: string }>(token, '/applications/' + id + '/reconsider', 'POST', { reason })
      setMessage(result.message)
      setRows(await request<typeof rows>(token, '/reconsiderations'))
    } catch (e) { setMessage(e instanceof Error ? e.message : 'Request failed.') }
  }
  return <div className="panel"><h2>Exceptional reconsideration</h2>
    {!allowed ? <p className="muted">Requires authorised organisation management permission.</p> : <>
      <p className="muted">Creates a new linked application. The rejected original remains unchanged.</p>
      {rows.map(row => <div className="record-row" key={row.id}><span className="record-text"><strong>{row.candidate}</strong><small>{row.title}</small></span>
        <button onClick={() => void reconsider(row.id)}>Authorise reconsideration</button></div>)}
      {!rows.length && <p>No eligible records.</p>}</>}
    {message && <p role="status">{message}</p>}
  </div>
}
