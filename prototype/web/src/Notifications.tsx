import { useEffect, useState } from 'react'
import { request } from './api'
import { labelStatus } from './PortalViews'
import { groupUnreadMessages, type MessageNotice } from './messageLogic'

type Notice = { event_id: number; read_at: string | null; kind: string; new_value: string | null;
  created_at: string; application_id: number | null; title: string }

export function Notifications({ token, openApplication, openConversation }: { token: string; openApplication?: (id: number) => void; openConversation?: (id: string) => void }) {
  const [rows, setRows] = useState<Notice[]>([])
  const [messages, setMessages] = useState<{ conversationId: string; createdAt: string; unread: number }[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let active = true
    request<Notice[]>(token, '/notifications').then(r => { if (active) setRows(r) })
      .catch(e => { if (active) setError(e.message) }).finally(() => { if (active) setLoading(false) })
    request<{ notifications: MessageNotice[] }>(token, '/inbox/notifications')
      .then(r => { if (active) setMessages(groupUnreadMessages(r.notifications)) }).catch(e => { if (active) setError(e.message) })
    return () => { active = false }
  }, [token])
  async function mark(id: number) {
    try {
      await request(token, '/notifications/' + id + '/read', 'POST')
      setRows(old => old.map(n => n.event_id === id ? { ...n, read_at: new Date().toISOString() } : n))
    } catch (e) { setError(e instanceof Error ? e.message : 'Unable to mark notification read.') }
  }
  return <div className="panel"><h2>Notifications</h2>
    {error && <p role="alert" className="error">{error}</p>}
    {loading && <p role="status">Loading notifications…</p>}
    {!loading && !rows.length && !messages.length && <p className="muted">No notifications yet.</p>}
    {messages.map(n => <div className="record-row" key={n.conversationId}><span>New messages · {n.unread} unread · {n.createdAt}</span>
      {openConversation && <button className="secondary" onClick={() => openConversation(n.conversationId)}>Open conversation</button>}</div>)}
    {rows.map(n => <div className="record-row" key={n.event_id}>
      <span className="record-text"><strong>{n.title}</strong><small>{labelStatus(n.kind)} · {n.new_value ? labelStatus(n.new_value) + ' · ' : ''}{n.created_at.slice(0, 10)}</small></span>
      {n.application_id && openApplication && <button className="link-button" onClick={() => openApplication(n.application_id!)}>View application</button>}
      {n.read_at ? <span className="muted">Read</span> : <button className="secondary" onClick={() => void mark(n.event_id)}>Mark read</button>}
    </div>)}
  </div>
}
