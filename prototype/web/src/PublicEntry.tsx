import { useEffect, useRef, useState, type FormEvent } from 'react'
import { authRequest, AuthRequestError, type AuthUser, type WorkspaceRole } from './authClient'
import { MvpAccountAccess } from './MvpAccountAccess'
import { MvpWorkspace } from './MvpWorkspace'
import { authorisedWorkspace, mvpRoleLabels } from './mvpAccess'
import { entryPath, initialAuthRoute, type EntryMode } from './authRoute'
import { SessionEpoch } from './requestGeneration'
import { AccountProfile } from './AccountProfile'
import { demoAccounts, mockEmail, mockPassword } from './demoAccounts'
import './public-entry.css'

type Mode = EntryMode
export function PublicEntry({ onDemo, mockAuth = false }: { onDemo?: () => void; mockAuth?: boolean }) {
  const [initial] = useState(() => initialAuthRoute(
    mockAuth && window.location.pathname === '/prototype' ? '/login' : window.location.pathname, window.location.search))
  const [mode, setMode] = useState<Mode>(initial.mode)
  const [restoring, setRestoring] = useState(true)
  const [connectionError, setConnectionError] = useState(false)
  const [user, setUser] = useState<AuthUser | null>(null)
  const [selectedRole, setSelectedRole] = useState<WorkspaceRole | null>(null)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [profileDirty, setProfileDirty] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const identity = useRef<number | null>(null)
  const generation = useRef(0)
  const authMutation = useRef(false)
  const sessionEpoch = useRef(new SessionEpoch())
  const channel = useRef<BroadcastChannel | null>(null)
  useEffect(() => { heading.current?.focus() }, [mode])
  useEffect(() => {
    let active = true
    function restore() {
      if (authMutation.current) return
      const request = ++generation.current
      authRequest<{ user: AuthUser }>('me').then(({ user }) => {
        if (active && request === generation.current) {
          setConnectionError(false)
          if (identity.current !== null && identity.current !== user.id) {
            sessionEpoch.current.invalidate(); setProfileDirty(false)
          }
          identity.current = user.id
          setUser(user)
          if (window.location.pathname !== '/reset-password' && window.location.pathname !== '/profile' && window.location.pathname !== '/workspace') {
            setMode('account')
            window.history.replaceState(null, '', entryPath('account'))
          }
        }
      }).catch(e => {
        if (active && request === generation.current && !(e instanceof AuthRequestError && e.status === 401)) {
          setConnectionError(true); sessionEpoch.current.invalidate(); identity.current = null; setUser(null)
          setSelectedRole(null); setProfileDirty(false)
          if (['/workspace', '/profile'].includes(window.location.pathname)) {
            setMode('login'); window.history.replaceState(null, '', entryPath('login'))
          }
        }
        if (active && request === generation.current && e instanceof AuthRequestError && e.status === 401) {
          sessionEpoch.current.invalidate()
          identity.current = null
          setSelectedRole(null); setProfileDirty(false)
          setBusy(false)
          setUser(null)
          if (['/workspace', '/profile'].includes(window.location.pathname)) {
            setMode('login'); window.history.replaceState(null, '', entryPath('login'))
          }
        }
      }).finally(() => { if (active && request === generation.current) setRestoring(false) })
    }
    function onVisible() { if (document.visibilityState === 'visible') restore() }
    function expired() {
      generation.current++; sessionEpoch.current.invalidate()
      identity.current = null; setUser(null); setProfileDirty(false); setBusy(false)
      setSelectedRole(null)
      setMode('login'); window.history.replaceState(null, '', entryPath('login'))
      setNotice('Your session expired. Please sign in again.')
    }
    if ('BroadcastChannel' in window) {
      channel.current = new BroadcastChannel('hirefit-session-events')
      channel.current.onmessage = () => {
        sessionEpoch.current.invalidate(); generation.current++; identity.current = null
        setSelectedRole(null)
        setUser(null); setProfileDirty(false)
        setMode(current => current === 'account' || current === 'profile' ? 'login' : current)
        if (['/workspace', '/profile'].includes(window.location.pathname)) window.history.replaceState(null, '', entryPath('login'))
        setBusy(false); setError(''); setNotice(''); restore()
      }
    }
    window.addEventListener('focus', restore)
    window.addEventListener('hirefit-session-expired', expired)
    document.addEventListener('visibilitychange', onVisible)
    if (initial.verified) setNotice('Email verified. You can sign in.')
    if (initial.token || initial.email || initial.verified) window.history.replaceState(null, '', window.location.pathname)
    restore()
    return () => {
      active = false; generation.current++; sessionEpoch.current.invalidate()
      window.removeEventListener('focus', restore)
      window.removeEventListener('hirefit-session-expired', expired)
      document.removeEventListener('visibilitychange', onVisible)
      channel.current?.close(); channel.current = null
    }
  }, [])
  useEffect(() => {
    const onPop = () => {
      const route = initialAuthRoute(window.location.pathname, window.location.search)
      if (profileDirty && route.mode !== 'profile' && !window.confirm('Discard unsaved profile changes?')) {
        window.history.pushState(null, '', entryPath('profile')); return
      }
      if ((route.mode === 'account' || route.mode === 'profile') && !user) {
        setMode('login'); window.history.replaceState(null, '', entryPath('login'))
      } else setMode(route.mode)
      setError(''); setNotice('')
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [user, profileDirty])
  function navigate(next: Mode) {
    if (profileDirty && next !== 'profile' && !window.confirm('Discard unsaved profile changes?')) return
    setError(''); setFieldErrors({}); setNotice(''); setMode(next)
    if (window.location.pathname !== entryPath(next)) window.history.pushState(null, '', entryPath(next))
  }
  function selectMvpAccount(role: WorkspaceRole) {
    setSelectedRole(role)
    navigate('login')
  }
  const workspaceRole = authorisedWorkspace(user, selectedRole)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const epoch = sessionEpoch.current.current()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries())
    authMutation.current = true; generation.current++
    setBusy(true); setError(''); setFieldErrors({}); setNotice('')
    try {
      if (mode === 'login' || mode === 'register') {
        const result = await authRequest<{ user?: AuthUser; message?: string }>(mode, mode === 'register' ? { ...data, role: 'candidate' } : data)
        if (!sessionEpoch.current.isCurrent(epoch)) return
        if (result.user) {
          generation.current++
          identity.current = result.user.id
          setUser(result.user)
          navigate('account')
          if (mockAuth && mode === 'login') onDemo?.()
          else channel.current?.postMessage('changed')
        }
        else { navigate('login'); setNotice(result.message || 'Please check your email.') }
      } else if (mode === 'forgot-password' || mode === 'reset-password') {
        const result = await authRequest<{ message?: string }>(mode, data)
        if (!sessionEpoch.current.isCurrent(epoch)) return
        setNotice(result.message || 'Request received.')
        if (mode === 'reset-password') { navigate('login'); setNotice(result.message || 'Password reset.') }
      }
    } catch (e) {
      if (sessionEpoch.current.isCurrent(epoch)) {
        setError(e instanceof Error ? e.message : 'Request failed.')
        if (e instanceof AuthRequestError) setFieldErrors(e.fields)
      }
    }
    finally { authMutation.current = false; if (sessionEpoch.current.isCurrent(epoch)) setBusy(false) }
  }
  async function logout() {
    if (profileDirty && !window.confirm('Sign out and discard unsaved profile changes?')) return
    const epoch = sessionEpoch.current.current()
    authMutation.current = true
    generation.current++
    setBusy(true); setError('')
    try {
      await authRequest('logout', {}); if (!sessionEpoch.current.isCurrent(epoch)) return
      generation.current++; sessionEpoch.current.invalidate(); identity.current = null; setUser(null); setProfileDirty(false)
      setSelectedRole(null)
      setMode('landing'); setNotice(''); window.history.replaceState(null, '', entryPath('landing'))
      channel.current?.postMessage('changed')
    }
    catch (e) { if (sessionEpoch.current.isCurrent(epoch)) setError(e instanceof Error ? e.message : 'Unable to sign out.') }
    finally { authMutation.current = false; setBusy(false) }
  }
  async function resend() {
    const epoch = sessionEpoch.current.current()
    setBusy(true); setError(''); setNotice('')
    try { const r = await authRequest<{ message?: string }>('resend-verification', {}); if (sessionEpoch.current.isCurrent(epoch)) setNotice(r.message || 'Verification requested.') }
    catch (e) { if (sessionEpoch.current.isCurrent(epoch)) setError(e instanceof Error ? e.message : 'Unable to resend verification.') }
    finally { if (sessionEpoch.current.isCurrent(epoch)) setBusy(false) }
  }
  const profileEpoch = sessionEpoch.current.current()
  if (restoring) return <div className="public-entry"><main><p role="status">Restoring your session…</p></main></div>
  const protectedMode = mode === 'account' || mode === 'profile'
  return <div className="public-entry">
    <header className="public-header"><button className="public-brand" onClick={() => navigate(user ? 'account' : 'landing')}><span aria-hidden="true">✓</span> HireFit</button>
      <nav aria-label="Account navigation">{!user ? <><button className="secondary" onClick={() => navigate('login')}>Sign in</button>
        <button onClick={() => navigate('register')}>Create account</button></> : <>
        <button className="secondary" onClick={() => navigate('account')}>Workspace</button>
        {user.verified && !mockAuth && <button className="secondary" onClick={() => navigate('profile')}>My profile</button>}
        <button disabled={busy} onClick={() => void logout()}>Sign out</button></>}</nav></header>
    {connectionError && <p role="alert" className="message error">Unable to restore your session. Check the connection and refresh to retry.</p>}
    {mode === 'landing' ? <main className="public-hero"><div><p className="eyebrow">CAREER AND RECRUITMENT</p>
      <h1 ref={heading} tabIndex={-1}>Right fit. Right opportunities.</h1><p className="public-lead">Explore opportunities, understand your job fit and manage recruitment in one workspace.</p>
      <div className="public-actions"><button onClick={() => navigate('register')}>Get started as a candidate</button></div></div>
      <aside className="public-card"><h2>For candidates</h2><p>Explore vacancies and manage your CV and applications.</p>
        <h2>For recruiters</h2><p>Recruiter onboarding is pending approval.</p></aside>
      <MvpAccountAccess selected={selectedRole} onSelect={selectMvpAccount} />
      {onDemo && <button className="link-button" onClick={onDemo}>Explore local prototype</button>}</main> :
      protectedMode && user ? <main className="public-workspace">
        {mode === 'account' ? <section className="public-card">
          <p className="eyebrow">ACCOUNT WORKSPACE</p><h1 ref={heading} tabIndex={-1}>Welcome, {user.name}</h1>
          <p>Signed in as {user.email}.</p>
          {workspaceRole && <p>Authorised workspace · {mvpRoleLabels[workspaceRole]}</p>}
          {mockAuth ? <><p>Synthetic account for local testing.</p>
            <button onClick={onDemo}>Open prototype workspace</button></> : !user.verified ? <><p>Please verify your email to access your account profile.</p>
            <p>Sign in with this account and open the verification link in the same browser.</p>
            <button disabled={busy} onClick={() => void resend()}>Resend verification</button></> : <>
            <h2>Your profile</h2><p>View and update your saved account details.</p>
            <button onClick={() => navigate('profile')}>Edit profile</button>
            <p>Candidate workflows will be available when account-to-candidate access is authorised.</p></>}
        </section> : <section className="public-card"><h1 ref={heading} tabIndex={-1}>My profile</h1>
          {user.verified ? <AccountProfile key={user.id} user={user} onDirtyChange={setProfileDirty}
            onSaved={updated => { if (sessionEpoch.current.isCurrent(profileEpoch)) { generation.current++; setUser(updated) } }} />
            : <p>Verify your email before editing your profile.</p>}
          <button className="secondary" onClick={() => navigate('account')}>Back to workspace</button>
        </section>}
        {mode === 'account' && workspaceRole && user && <MvpWorkspace key={user.id + ':' + workspaceRole} role={workspaceRole} />}
        {mode === 'account' && selectedRole && !workspaceRole && <p role="alert">This account does not have access to the selected workspace.</p>}
        {error && <p role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}
      </main> :
      <main className="public-form-wrap"><section className="public-card">
        {<>
          <h1 ref={heading} tabIndex={-1}>{mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create an account' : mode === 'forgot-password' ? 'Recover password' : 'Reset password'}</h1>
          {mode === 'login' && mockAuth && <aside aria-label="Demo account credentials">
            <p>Local demo accounts. Use a listed email and the shared mock password <code>{mockPassword}</code>.</p>
            <ul>{demoAccounts.map(account => <li key={account.token}>{account.label} · <code>{mockEmail(account.token)}</code></li>)}</ul>
          </aside>}
          {mode === 'login' && selectedRole && <p>Signing in for {mvpRoleLabels[selectedRole]}. Your access is verified by the server.</p>}
          {mode === 'login' && <MvpAccountAccess selected={selectedRole} onSelect={selectMvpAccount} />}
          <form onSubmit={e => void submit(e)}>
            {mode === 'register' && <label>Full name<input name="name" autoComplete="name" required maxLength={160} /></label>}
            {mode === 'register' && fieldErrors.name?.map((message, i) => <p key={i} role="alert">{message}</p>)}
            <label>Email<input name="email" type="email" autoComplete="email" defaultValue={mode === 'reset-password' ? initial.email : ''} required /></label>
            {fieldErrors.email?.map((message, i) => <p key={i} role="alert">{message}</p>)}
            {mode === 'reset-password' && <label>Reset token<input name="token" defaultValue={initial.token} required autoComplete="off" /></label>}
            {mode !== 'forgot-password' && <label>Password<input name="password" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required /></label>}
            {fieldErrors.password?.map((message, i) => <p key={i} role="alert">{message}</p>)}
            {(mode === 'register' || mode === 'reset-password') && <label>Confirm password<input name="password_confirmation" type="password" autoComplete="new-password" required /></label>}
            <button disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create account' : 'Submit request'}</button>
          </form>
          <div className="public-actions">{mode === 'login' ? <><button className="link-button" onClick={() => navigate('forgot-password')}>Forgot password?</button>
            <button className="link-button" onClick={() => navigate('register')}>Create account</button></> : <button className="link-button" onClick={() => navigate('login')}>Back to sign in</button>}
            {mode === 'forgot-password' && <button className="link-button" onClick={() => navigate('reset-password')}>Enter reset token</button>}</div>
        </>}
        {error && <p role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}
      </section></main>}
  </div>
}
