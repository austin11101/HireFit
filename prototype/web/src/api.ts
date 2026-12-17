export async function request<T>(token: string, path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch('/api/v1' + path, {
    method,
    headers: {
      Accept: 'application/json',
      Authorization: 'Bearer ' + token,
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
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
