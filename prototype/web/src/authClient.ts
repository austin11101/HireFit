export type WorkspaceRole = 'admin' | 'recruiter' | 'candidate'
export type AuthUser = { id: number; name: string; email: string; verified: boolean; profileRevision: string; role: WorkspaceRole | null; workspaceEligible: boolean; workspaceRoles?: WorkspaceRole[] }
export type MvpAccess = { enabled: boolean; availableRoles: WorkspaceRole[] }

export class AuthRequestError extends Error {
  readonly status: number
  readonly fields: Record<string, string[]>
  constructor(message: string, status: number, fields: Record<string, string[]> = {}) {
    super(message); this.status = status; this.fields = fields
  }
}

export async function authRequest<T>(path: string, body?: unknown, method: 'POST' | 'PUT' = 'POST', signal?: AbortSignal): Promise<T> {
  let token: string | undefined
  if (body !== undefined) {
    const csrf = await fetch('/api/v1/auth/csrf', { credentials: 'same-origin', cache: 'no-store', signal, headers: { Accept: 'application/json' } })
    if (!csrf.ok) throw new Error('Unable to establish a secure session.')
    token = (await csrf.json()).token
    if (typeof token !== 'string' || !token) throw new Error('Unable to establish a secure session.')
  }
  const response = await fetch('/api/v1/auth/' + path, {
    method: body === undefined ? 'GET' : method, credentials: 'same-origin', cache: 'no-store', signal,
    headers: { Accept: 'application/json', ...(token ? { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token } : {}) },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })
  const data = await response.json().catch(() => ({}))
  if (!signal?.aborted && response.status === 401 && ['profile', 'logout', 'resend-verification'].includes(path) && typeof window !== 'undefined') {
    window.dispatchEvent(new Event('hirefit-session-expired'))
  }
  if (!response.ok) throw new AuthRequestError(response.status === 419 ? 'Session expired. Please try again.' : data.message || 'Request failed.', response.status, data.errors ?? {})
  return data as T
}
