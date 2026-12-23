import { useEffect, useRef, useState, type FormEvent } from 'react'
import { request } from './api'
import { uniqueMessages } from './messageLogic'

type Conversation = { id: string; applicationId: number; organisation: string; candidate: string; vacancy: string; lastMessage: string; lastAt: string; unread: number }
type Message = { id: string; senderRole: string; body: string; createdAt: string }
type Thread = { conversation: Conversation; messages: Message[]; hasMore: boolean }

export function MessageInbox({ token, candidate, application, initialConversation, openApplication }: {
  token: string; candidate: boolean; application: { id: number; title: string; candidate: string } | null
  initialConversation?: string | null
  openApplication: (id: number) => void
}) {
  const [rows, setRows] = useState<Conversation[]>([])
  const [thread, setThread] = useState<Thread | null>(null)
  const latestThread = useRef<Thread | null>(null)
  const [selected, setSelected] = useState<string | null>(initialConversation ?? null)
  const [older, setOlder] = useState<Message[]>([])
  const [more, setMore] = useState(false)
  const historyLoaded = useRef(false)
  const [draftApplication, setDraftApplication] = useState(application)
  const [body, setBody] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const generation = useRef(0)
  const mutation = useRef(0)
  const pending = useRef<{ body: string; id: string } | null>(null)
  const listGeneration = useRef(0)
  const initialized = useRef(false)

  useEffect(() => {
    const n = ++listGeneration.current
    const load = () => {
      const version = mutation.current
      return request<{ conversations: Conversation[] }>(token, '/inbox').then(data => {
      if (n !== listGeneration.current || version !== mutation.current) return
      setRows(data.conversations)
      if (!initialized.current && application && !candidate) {
        const existing = data.conversations.find(c => c.applicationId === application.id)
        if (existing) { setSelected(existing.id); setDraftApplication(null) }
      }
      initialized.current = true
    }).catch(e => { if (n === listGeneration.current && version === mutation.current) setError(e.message) })
      .finally(() => { if (n === listGeneration.current) setLoading(false) })
    }
    void load()
    const timer = window.setInterval(() => { void load() }, 15000)
    return () => { listGeneration.current++; generation.current++; window.clearInterval(timer) }
  }, [token, application, candidate])

  useEffect(() => {
    const n = ++generation.current
    historyLoaded.current = false
    latestThread.current = null
    setThread(null); setOlder([]); setMore(false); setError(''); setBody(''); pending.current = null
    if (!selected) return
    async function load(mark: boolean) {
      try {
        const version = mutation.current
        const data = await request<Thread>(token, '/inbox/' + encodeURIComponent(selected!))
        if (n !== generation.current || version !== mutation.current) return
        const old = latestThread.current
        if (old && historyLoaded.current) setOlder(previous => uniqueMessages([...previous, ...old.messages]))
        latestThread.current = data
        setThread(data)
        if (!historyLoaded.current) setMore(data.hasMore)
        if (mark && data.messages.length) {
          await request(token, '/inbox/' + encodeURIComponent(selected!) + '/read', 'POST', { throughId: data.messages.at(-1)!.id })
          if (n === generation.current) setRows(old => old.map(c => c.id === selected ? { ...c, unread: 0 } : c))
        }
      } catch (e) { if (n === generation.current) { latestThread.current = null; setThread(null); setOlder([]); setError(e instanceof Error ? e.message : 'Unable to load conversation.') } }
    }
    void load(true)
    const timer = window.setInterval(() => { void load(true) }, 15000)
    return () => { generation.current++; window.clearInterval(timer) }
  }, [token, selected])

  async function loadOlder() {
    if (!selected || !thread?.messages.length || busy) return
    const n = generation.current
    const first = older[0] ?? thread.messages[0]
    setBusy(true)
    try {
      const data = await request<Thread>(token, '/inbox/' + encodeURIComponent(selected) + '?before=' + encodeURIComponent(first.id))
      if (n !== generation.current) return
      historyLoaded.current = true
      setOlder(old => uniqueMessages([...data.messages, ...old])); setMore(data.hasMore)
    } catch (e) { if (n === generation.current) setError(e instanceof Error ? e.message : 'Unable to load history.') }
    finally { setBusy(false) }
  }

  async function send(e: FormEvent) {
    e.preventDefault()
    const text = body.trim()
    if (!text || busy || (!selected && (candidate || !draftApplication))) return
    if (!pending.current || pending.current.body !== text) pending.current = { body: text, id: crypto.randomUUID() }
    const n = generation.current
    mutation.current++
    setBusy(true); setError(''); setNotice('')
    try {
      const path = selected ? '/inbox/' + encodeURIComponent(selected) + '/messages' : '/inbox/application/' + draftApplication!.id
      const data = await request<Thread>(token, path, 'POST', { body: text, requestId: pending.current.id })
      if (n !== generation.current) return
      mutation.current++
      pending.current = null; setBody(''); setNotice('Message sent.'); latestThread.current = data; setThread(data)
      setRows(old => [data.conversation, ...old.filter(c => c.id !== data.conversation.id)])
      if (!selected) { setDraftApplication(null); setSelected(data.conversation.id) }
    } catch (e) { if (n === generation.current) setError(e instanceof Error ? e.message : 'Message could not be sent. Retry safely.') }
    finally { setBusy(false) }
  }
  return <section className="panel"><h2>Inbox</h2>
    {error && <p role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}
    {loading && <p role="status">Loading conversations…</p>}
    {!loading && !rows.length && !draftApplication && <p>No conversations yet.</p>}
    <div className="profile-fields"><div><h3>Conversations</h3>
      {rows.map(c => <button key={c.id} className="record-row" disabled={busy} onClick={() => { setSelected(c.id); setDraftApplication(null); setNotice('') }}>
        <span><strong>{candidate ? c.organisation : c.candidate}</strong><br />{c.vacancy} · Application #{c.applicationId}<br />
        {c.lastMessage}<br /><small>{c.lastAt} {c.unread > 0 && '· ' + c.unread + ' unread'}</small></span></button>)}
    </div><div>
      {draftApplication && !selected && <h3>Message {draftApplication.candidate} · {draftApplication.title}</h3>}
      {thread && <><h3>{candidate ? thread.conversation.organisation : thread.conversation.candidate} · {thread.conversation.vacancy}</h3>
        <button className="secondary" onClick={() => openApplication(thread.conversation.applicationId)}>View application</button>
        {more && <button className="secondary" disabled={busy} onClick={() => void loadOlder()}>Load earlier messages</button>}
        {uniqueMessages([...older, ...thread.messages]).map(m => <div className="profile-section" key={m.id}><strong>{m.senderRole}</strong> · <small>{m.createdAt}</small><p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{m.body}</p></div>)}</>}
      {(thread || (draftApplication && !candidate && !selected)) && <form onSubmit={e => void send(e)}>
        <label className="field">Message<textarea required maxLength={4000} value={body} onChange={e => setBody(e.target.value)} /></label>
        <button disabled={busy || !body.trim()}>{busy ? 'Sending…' : 'Send message'}</button></form>}
    </div></div>
  </section>
}
