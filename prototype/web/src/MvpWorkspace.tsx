import { useEffect, useState } from 'react'
import { authRequest, type WorkspaceRole } from './authClient'
import { mvpRoleLabels } from './mvpAccess'

export function MvpWorkspace({ role }: { role: WorkspaceRole }) {
  const [confirmed, setConfirmed] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    authRequest<{ role: WorkspaceRole }>('workspace/' + role, undefined, 'POST', controller.signal)
      .then(result => { if (!controller.signal.aborted) setConfirmed(result.role === role) })
      .catch(() => { if (!controller.signal.aborted) setFailed(true) })
    return () => controller.abort()
  }, [role])

  return <section className="public-card" aria-label={mvpRoleLabels[role] + ' workspace'}>
    <h2>{mvpRoleLabels[role]} workspace</h2>
    {failed ? <p role="alert">Unable to verify workspace access.</p> : confirmed ? <>
      <p>Your workspace access has been confirmed by the server.</p>
      <p>Workspace workflows are awaiting their authorised API integrations.</p>
    </> : <p role="status">Verifying workspace access…</p>}
  </section>
}
