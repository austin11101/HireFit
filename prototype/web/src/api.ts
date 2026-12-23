import { authRequest } from './authClient'

export async function workflowFetch(token: string, path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers)
  headers.set('Accept', 'application/json')
  if (token) headers.set('Authorization', 'Bearer ' + token)
  else if (!['GET', 'HEAD'].includes(init.method ?? 'GET')) {
    const { token: csrf } = await authRequest<{ token: string }>('csrf', undefined, 'POST', init.signal ?? undefined)
    if (!csrf) throw new Error('Unable to establish a secure session.')
    headers.set('X-CSRF-TOKEN', csrf)
  }
  const response = await fetch('/api/v1' + path, { ...init, headers, credentials: 'same-origin' })
  if (!token && response.status === 401) window.dispatchEvent(new Event('hirefit-session-expired'))
  return response
}

export async function request<T>(token: string, path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await workflowFetch(token, path, {
    method,
    ...(body !== undefined ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Request failed (' + response.status + ')')
  return data as T
}

export const categoryLabels: Record<string, string> = {
  skills: 'Technical skills',
  experience: 'Relevant experience',
  education: 'Education',
  responsibilities: 'Responsibilities',
  additional: 'Additional criteria',
}

export function formatScore(value: number | null | undefined): string {
  return value == null ? '—' : Number(value.toFixed(2)).toString()
}
