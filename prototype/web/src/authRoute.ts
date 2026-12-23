export type EntryMode = 'landing' | 'login' | 'register' | 'forgot-password' | 'reset-password' | 'account' | 'profile'

export function initialAuthRoute(pathname: string, search: string) {
  const params = new URLSearchParams(search)
  const routes: Record<string, EntryMode> = {
    '/login': 'login', '/register': 'register', '/forgot-password': 'forgot-password',
    '/reset-password': 'reset-password', '/workspace': 'account', '/profile': 'profile',
  }
  const mode = routes[pathname] ?? 'landing'
  return { mode, token: mode === 'reset-password' ? params.get('token') ?? '' : '',
    email: mode === 'reset-password' ? params.get('email') ?? '' : '', verified: mode === 'login' && params.get('verified') === '1' }
}

export function entryPath(mode: EntryMode): string {
  return { landing: '/', login: '/login', register: '/register', 'forgot-password': '/forgot-password',
    'reset-password': '/reset-password', account: '/workspace', profile: '/profile' }[mode]
}
