import { useEffect, useState } from 'react'
import { authRequest, type MvpAccess, type WorkspaceRole } from './authClient'
import { availableMvpRoles, mvpRoles, mvpRoleLabels } from './mvpAccess'

export function MvpAccountAccess({ selected, onSelect }: {
  selected: WorkspaceRole | null; onSelect: (role: WorkspaceRole) => void
}) {
  const [access, setAccess] = useState<MvpAccess | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    authRequest<MvpAccess>('mvp-access', undefined, 'POST', controller.signal)
      .then(setAccess).catch(() => { /* Access discovery is optional and fails closed. */ })
    return () => controller.abort()
  }, [])
  if (!access?.enabled) return null
  const available = availableMvpRoles(access)
  return <section className="mvp-account-access" aria-label="MVP account access">
    <h2>MVP account access</h2>
    <p>Choose an available workspace, then sign in with its authorised account.</p>
    <div className="public-actions">{mvpRoles.map(role =>
      <button key={role} type="button" className="secondary" disabled={!available.includes(role)}
        aria-pressed={selected === role} onClick={() => onSelect(role)}>
        {mvpRoleLabels[role]}{available.includes(role) ? '' : ' · unavailable'}
      </button>)}</div>
    {available.length === 0 && <p role="status">MVP workspace provisioning is awaiting approval.</p>}
  </section>
}
