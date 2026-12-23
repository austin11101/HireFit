export const demoAccounts = [
  { label: 'Alex · Candidate', token: 'demo-alex' },
  { label: 'Sam · Candidate', token: 'demo-sam' },
  { label: 'Riley · Recruiter', token: 'demo-riley' },
  { label: 'Jordan · Other organisation', token: 'demo-jordan' },
  { label: 'Morgan · Demo recruitment manager', token: 'demo-morgan' },
  { label: 'Maya · Candidate', token: 'demo-maya' },
  { label: 'Daniel · Candidate', token: 'demo-daniel' },
  { label: 'Priya · Candidate', token: 'demo-priya' },
]

export const mockPassword = 'HireFitDemo!'
export const mockSessionKey = 'hirefit-screen-test-account'
let screenTestAuth = false

export function enableScreenTestAuth() { screenTestAuth = true }
export function isScreenTestAuth() { return screenTestAuth }

export function mockEmail(token: string) {
  return token.slice('demo-'.length) + '@hirefit.example.test'
}

export function mockAccountFor(email: unknown, password: unknown) {
  if (typeof email !== 'string' || password !== mockPassword) return undefined
  return demoAccounts.find(account => mockEmail(account.token) === email.trim().toLowerCase())
}

export function mockSessionToken() {
  const token = sessionStorage.getItem(mockSessionKey)
  return demoAccounts.find(account => account.token === token)?.token
}
