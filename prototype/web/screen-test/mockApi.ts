import type { Application, Workspace } from '../src/types'
import type { StructuredProfile, ProfileSection, ProfileValue } from '../src/candidateProfileFields'
import { demoAccounts, enableScreenTestAuth, mockAccountFor, mockEmail, mockSessionKey, mockSessionToken } from '../src/demoAccounts'

// Browser-only synthetic data. Never forwards requests to a backend.
const jobs = [
  { id: 1, title: 'Backend Engineer', organisation_id: 1, organisation: 'Northstar', status: 'published',
    description: 'Build and maintain APIs. PHP experience required.', requirements_confirmed: true, version: 1,
    requirements: [{ id: 'r1', label: 'PHP', category: 'skills', priority: 'mandatory' }] },
  { id: 2, title: 'Data Engineer', organisation_id: 1, organisation: 'Northstar', status: 'draft',
    description: 'Build data pipelines.', requirements_confirmed: false, version: 1,
    requirements: [{ id: 'r2', label: 'SQL', category: 'skills', priority: 'preferred' }] },
  { id: 3, title: 'Frontend Engineer', organisation_id: 2, organisation: 'Horizon', status: 'published',
    description: 'Build accessible interfaces.', requirements_confirmed: true, version: 1,
    requirements: [{ id: 'r3', label: 'React', category: 'skills', priority: 'mandatory' }] },
]
const actors: Record<string, { name: string; role: 'candidate' | 'recruiter'; org: number; manager?: boolean }> = {
  'demo-alex': { name: 'Alex', role: 'candidate', org: 0 },
  'demo-sam': { name: 'Sam', role: 'candidate', org: 0 },
  'demo-maya': { name: 'Maya', role: 'candidate', org: 0 },
  'demo-daniel': { name: 'Daniel', role: 'candidate', org: 0 },
  'demo-priya': { name: 'Priya', role: 'candidate', org: 0 },
  'demo-riley': { name: 'Riley', role: 'recruiter', org: 1 },
  'demo-jordan': { name: 'Jordan', role: 'recruiter', org: 2 },
  'demo-morgan': { name: 'Morgan', role: 'recruiter', org: 1, manager: true },
}
function mockUser(token: string) {
  const actor = actors[token]
  return { id: 200 + demoAccounts.findIndex(account => account.token === token), name: actor.name,
    email: mockEmail(token), role: actor.role, verified: true, profileRevision: '1'.repeat(64), workspaceEligible: false }
}
type Row = Application & { owner: string; org: number }
const apps: Row[] = [
  { id: 1, owner: 'demo-alex', org: 1, vacancy_id: 1, title: 'Backend Engineer', candidate: 'Alex',
    status: 'under_review', cv_version_id: 1, cv_version: 1, validated: true, assessments: [], created_at: '2026-11-18', updated_at: '2026-11-19' },
  { id: 2, owner: 'demo-maya', org: 1, vacancy_id: 1, title: 'Backend Engineer', candidate: 'Maya',
    status: 'shortlisted', cv_version_id: 2, cv_version: 1, validated: true, shortlisted: true, assessments: [], created_at: '2026-11-17', updated_at: '2026-11-19' },
  { id: 3, owner: 'demo-daniel', org: 1, vacancy_id: 1, title: 'Backend Engineer', candidate: 'Daniel',
    status: 'submitted', cv_version_id: null, cv_version: null, validated: false, assessments: [] },
  { id: 4, owner: 'demo-priya', org: 2, vacancy_id: 3, title: 'Frontend Engineer', candidate: 'Priya',
    status: 'offered', cv_version_id: 3, cv_version: 1, validated: true, offer_deadline: '2027-01-01', assessments: [] },
]
const consent: Record<string, boolean> = {}
const candidateProfiles: Record<string, StructuredProfile> = {}
const emptyProfile = (name: string): StructuredProfile => ({ revision: 'initial', personal: { display_name: name }, summary: {}, experience: [], education: [], skills: [], projects: [] })
for (const [token, actor] of Object.entries(actors)) {
  const stored = sessionStorage.getItem('synthetic-candidate-profile-' + token)
  if (stored && actor.role === 'candidate') {
    candidateProfiles[token] = JSON.parse(stored)
    actor.name = String(candidateProfiles[token].personal.display_name ?? actor.name)
  }
}
const notices: Record<string, unknown[]> = {}
type SyntheticMessage = { id: string; senderRole: 'candidate' | 'recruiter'; body: string; createdAt: string; requestId: string }
type SyntheticThread = { id: string; applicationId: number; recruiter: string; candidate: string; messages: SyntheticMessage[];
  read: Record<string, string> }
const threads: SyntheticThread[] = JSON.parse(sessionStorage.getItem('synthetic-inbox') || '[]')
const saveThreads = () => sessionStorage.setItem('synthetic-inbox', JSON.stringify(threads))
type SyntheticJob = { id: string; version: number; title: string; description: string; createdAt: string; requirements: { id: string; label: string; category: string; priority: string }[] }
const privateJobs: Record<string, SyntheticJob[]> = JSON.parse(sessionStorage.getItem('synthetic-jobfit-jobs') || '{}')
const privateReports: Record<string, unknown[]> = JSON.parse(sessionStorage.getItem('synthetic-jobfit-reports') || '{}')
const evidenceRows = [{ key: 'php', status: 'full', references: ['Synthetic project: PHP API'] },
  { key: 'delivery', status: 'partial', references: ['Synthetic delivery responsibility'] },
  { key: 'degree', status: 'full', references: ['Synthetic qualification'] },
  { key: 'review', status: 'full', references: ['Synthetic code review'] },
  { key: 'cloud', status: 'not_evidenced', references: [] }]
const versions = (token: string) => actors[token]?.role === 'candidate'
  ? [{ id: token === 'demo-alex' ? 1 : token === 'demo-maya' ? 2 : token === 'demo-priya' ? 3 : 4, version: 1, validated: true },
    ...(token === 'demo-alex' ? [{ id: 101, version: 2, validated: true }] : [])] : []
type SyntheticUpload = { key: string; cvId: string; versionId: null; version: number; label: string; filename: string;
  uploadedAt: string; format: string; status: string; current: false; fileAvailable: false; hash: string }
type SyntheticCvState = { revision: string; current: string | null; labels: Record<string, string>; uploads: SyntheticUpload[] }
const cvLibraries: Record<string, SyntheticCvState> = JSON.parse(sessionStorage.getItem('synthetic-cv-libraries') || '{}')
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } })
// The profile screen is preloaded with a fictional account for browser testing only.
const profilePreview = new URLSearchParams(location.search).get('profilePreview') === '1'
const initialProfile = { id: 101, name: 'Synthetic Candidate', email: 'candidate@example.test', verified: true, profileRevision: '1'.repeat(64) }
let profile: typeof initialProfile = profilePreview ? JSON.parse(sessionStorage.getItem('synthetic-profile') || JSON.stringify(initialProfile)) : initialProfile
let profileVersion = Number.parseInt(profile.profileRevision, 10) || 1
if (profilePreview) {
  const control = document.createElement('button')
  control.textContent = 'Test only: simulate another profile update'
  control.style.cssText = 'position:fixed;bottom:8px;right:8px;z-index:1000;font:12px sans-serif;padding:8px;background:#fff;color:#18343a;border:1px solid #789'
  control.onclick = () => {
    profile = { ...profile, name: 'Synthetic External Update', profileRevision: String(++profileVersion).padStart(64, '0') }
    sessionStorage.setItem('synthetic-profile', JSON.stringify(profile))
    control.textContent = 'Test only: external update simulated'
  }
  document.body.appendChild(control)
}
const original = window.fetch.bind(window)
enableScreenTestAuth()
window.fetch = async (input, init) => {
  const url = new URL(typeof input === 'string' ? input : input instanceof URL ? input.href : input.url, location.origin)
  if (!url.pathname.startsWith('/api/')) return original(input, init)
  const method = init?.method ?? 'GET'
  const token = new Headers(init?.headers).get('Authorization')?.replace('Bearer ', '') ?? ''
  const actor = actors[token]
  const data = typeof init?.body === 'string' ? JSON.parse(init.body) : {}
  const route = url.pathname.replace('/api/v1', '')
  if (route.startsWith('/auth/')) {
    if (route === '/auth/csrf') return json({ token: 'synthetic-csrf' })
    if (route === '/auth/login' && method === 'POST') {
      if (new Headers(init?.headers).get('X-CSRF-TOKEN') !== 'synthetic-csrf')
        return json({ message: 'Session expired. Please try again.' }, 419)
      const account = mockAccountFor(data.email, data.password)
      if (!account) return json({ message: 'Use a listed demo email and the mock password.' }, 422)
      const { token } = account
      sessionStorage.setItem(mockSessionKey, token)
      return json({ user: mockUser(token) })
    }
    if (route === '/auth/logout' && method === 'POST') {
      sessionStorage.removeItem(mockSessionKey)
      return json({})
    }
    if (profilePreview && route === '/auth/me') return json({ user: profile })
    if (profilePreview && route === '/auth/profile' && method === 'PUT') {
      if (data.profileRevision !== profile.profileRevision) return json({ message: 'Profile changed.' }, 409)
      if (typeof data.name !== 'string' || !data.name.trim() || data.name.length > 160)
        return json({ message: 'Invalid name.', errors: { name: ['Enter a valid name.'] } }, 422)
      profile = { ...profile, name: data.name.trim(), profileRevision: String(++profileVersion).padStart(64, '0') }
      sessionStorage.setItem('synthetic-profile', JSON.stringify(profile))
      return json({ user: profile })
    }
    const session = mockSessionToken()
    if (session && route === '/auth/me') return json({ user: mockUser(session) })
    return json({ message: 'Synthetic screen harness. Authentication requires a separately configured backend.' }, 401)
  }
  if (token !== mockSessionToken()) return json({ message: 'Sign in with this demo account first.' }, 401)
  if (!actor) return json({ message: 'Authentication required.' }, 401)
  if (route === '/candidate-profile-analysis') {
    if (actor.role !== 'candidate') return json({ message: 'Forbidden.' }, 403)
    return method === 'GET' ? json({ available: false, lastAnalysisAt: null, reason: 'An approved AI analysis service is not configured.' })
      : json({ message: 'Profile analysis is unavailable until an AI service and its privacy controls are approved.' }, 503)
  }
  if (route.startsWith('/inbox')) {
    if (method === 'POST' && (route.startsWith('/inbox/application/') || route.endsWith('/messages')) &&
      (typeof data.body !== 'string' || !data.body.trim() || data.body.length > 4000 || typeof data.requestId !== 'string'))
      return json({ message: 'Invalid message.' }, 422)
    const allowed = (t: SyntheticThread) => {
      const app = apps.find(a => a.id === t.applicationId)
      return !!app && ['submitted', 'under_review', 'shortlisted', 'offered'].includes(app.status)
        && jobs.find(j => j.id === app.vacancy_id)?.status === 'published'
        && (actor.role === 'candidate' ? t.candidate === token && app.owner === token
          : t.recruiter === token && app.org === actor.org)
    }
    const view = (t: SyntheticThread) => {
      const app = apps.find(a => a.id === t.applicationId)!
      const last = t.messages.at(-1)
      return { id: t.id, applicationId: app.id, organisation: app.org === 1 ? 'Northstar' : 'Horizon',
        candidate: actors[t.candidate]?.name ?? 'Candidate', vacancy: app.title, lastMessage: last?.body ?? '',
        lastAt: last?.createdAt ?? '', unread: t.messages.filter(m => m.senderRole !== actor.role && !t.read[token + ':' + m.id]).length }
    }
    if (route === '/inbox' && method === 'GET') return json({ conversations: threads.filter(allowed).map(view).reverse() })
    if (route === '/inbox/notifications' && method === 'GET') {
      return json({ notifications: threads.filter(allowed).flatMap(t => t.messages.filter(m => m.senderRole !== actor.role)
        .map(m => ({ id: m.id, conversationId: t.id, createdAt: m.createdAt, unread: !t.read[token + ':' + m.id] }))) })
    }
    const initThread = route.match(/^\/inbox\/application\/(\d+)$/)
    const threadRoute = route.match(/^\/inbox\/([^/]+)(?:\/(messages|read))?$/)
    let thread = threadRoute ? threads.find(t => t.id === threadRoute[1] && allowed(t)) : undefined
    if (initThread && method === 'POST') {
      const app = apps.find(a => a.id === Number(initThread[1]))
      if (actor.role !== 'recruiter' || !app || app.org !== actor.org ||
        !['submitted', 'under_review', 'shortlisted', 'offered'].includes(app.status) ||
        jobs.find(j => j.id === app.vacancy_id)?.status !== 'published') return json({ message: 'Not authorized.' }, 404)
      thread = threads.find(t => t.applicationId === app.id && t.recruiter === token)
      if (!thread) {
        thread = { id: crypto.randomUUID(), applicationId: app.id, recruiter: token, candidate: app.owner, messages: [], read: {} }
        threads.push(thread)
      }
    }
    if (!thread) return json({ message: 'Not found.' }, 404)
    if (method === 'GET' && threadRoute && !threadRoute[2]) {
      const before = url.searchParams.get('before')
      const index = before ? thread.messages.findIndex(m => m.id === before) : thread.messages.length
      if (index < 0) return json({ message: 'Message not found.' }, 404)
      const available = thread.messages.slice(0, index)
      return json({ conversation: view(thread), messages: available.slice(-100).map(({ requestId: _r, ...m }) => m), hasMore: available.length > 100 })
    }
    if (method === 'POST' && threadRoute?.[2] === 'read') {
      const index = thread.messages.findIndex(m => m.id === data.throughId)
      if (index < 0) return json({ message: 'Message not found.' }, 404)
      for (const m of thread.messages.slice(0, index + 1)) if (m.senderRole !== actor.role) thread.read[token + ':' + m.id] = 'read'
      saveThreads(); return json({ message: 'Read.' })
    }
    if (method === 'POST' && (initThread || threadRoute?.[2] === 'messages')) {
      if (typeof data.body !== 'string' || !data.body.trim() || data.body.length > 4000 || typeof data.requestId !== 'string')
        return json({ message: 'Invalid message.' }, 422)
      const previous = thread.messages.find(m => m.requestId === data.requestId && m.senderRole === actor.role)
      if (previous && previous.body !== data.body.trim()) return json({ message: 'Request ID already used.' }, 409)
      if (!previous) thread.messages.push({ id: crypto.randomUUID(), senderRole: actor.role, body: data.body.trim(),
        createdAt: new Date().toISOString(), requestId: data.requestId })
      saveThreads()
      return json({ conversation: view(thread), messages: thread.messages.slice(-100).map(({ requestId: _r, ...m }) => m), hasMore: thread.messages.length > 100 }, 201)
    }
    return json({ message: 'Not found.' }, 404)
  }
  if (route.startsWith('/candidate-cvs')) {
    if (actor.role !== 'candidate') return json({ message: 'Forbidden.' }, 403)
    const state = cvLibraries[token] ??= { revision: 'initial', current: null, labels: {}, uploads: [] }
    state.uploads ??= []
    const entries = [...versions(token).map(v => ({ key: 'demo-' + v.id, cvId: 'demo-' + v.id, versionId: v.id as number | null,
      version: v.version, label: state.labels['demo-' + v.id] ?? 'CV ' + v.version, filename: null,
      uploadedAt: null, format: null, status: v.validated ? 'validated' : 'validation_pending',
      current: state.current === 'demo-' + v.id, fileAvailable: false })),
      ...state.uploads.map(({ hash: _hash, ...v }) => ({ ...v, label: state.labels[v.key] ?? v.label }))]
    if (route === '/candidate-cvs' && method === 'GET') return json({ entries, revision: state.revision,
      currentVersionId: entries.find(v => v.current)?.versionId ?? null })
    if (method === 'PUT') {
      if (data.revision !== state.revision) return json({ message: 'CV library changed.' }, 409)
      const key = route === '/candidate-cvs/current' ? data.key : decodeURIComponent(route.split('/')[2] ?? '')
      const entry = entries.find(v => v.key === key)
      if (!entry) return json({ message: 'Not found.' }, 404)
      if (route === '/candidate-cvs/current') {
        if (entry.status !== 'validated') return json({ message: 'Only validated CVs can be selected.' }, 409)
        state.current = key
      }
      else if (route.endsWith('/label') && typeof data.label === 'string' && data.label.trim()) state.labels[key] = data.label.trim()
      else return json({ message: 'Invalid request.' }, 422)
      state.revision = crypto.randomUUID()
      sessionStorage.setItem('synthetic-cv-libraries', JSON.stringify(cvLibraries))
      return json({ revision: state.revision, currentVersionId: entries.find(v => v.key === state.current)?.versionId ?? null })
    }
    if (route === '/candidate-cvs' && method === 'POST' && init?.body instanceof FormData) {
      const form = init.body
      const file = form.get('file')
      const label = String(form.get('label') ?? '').trim()
      const target = String(form.get('cvId') ?? '')
      if (form.get('revision') !== state.revision) return json({ message: 'CV library changed.' }, 409)
      if (!(file instanceof File) || !label || file.size > 5 * 1024 * 1024 || !/\.(pdf|docx)$/i.test(file.name))
        return json({ message: 'Invalid synthetic file.' }, 422)
      const bytes = new Uint8Array(await file.arrayBuffer())
      const format = file.name.split('.').at(-1)!.toLowerCase()
      if (format === 'pdf' ? new TextDecoder().decode(bytes.slice(0, 5)) !== '%PDF-' : bytes[0] !== 80 || bytes[1] !== 75)
        return json({ message: 'Invalid synthetic file content.' }, 422)
      const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))).map(x => x.toString(16).padStart(2, '0')).join('')
      if (state.uploads.some(v => v.hash === hash)) return json({ message: 'Document already saved.' }, 409)
      if (target && !entries.some(v => v.cvId === target)) return json({ message: 'CV not found.' }, 404)
      const cvId = target || 'local-' + crypto.randomUUID()
      const key = 'upload-' + crypto.randomUUID()
      const version = 1 + Math.max(0, ...entries.filter(v => v.cvId === cvId).map(v => v.version))
      state.uploads.push({ key, cvId, versionId: null, version, label, filename: file.name, uploadedAt: new Date().toISOString(),
        format, status: 'quarantined', current: false, fileAvailable: false, hash })
      state.revision = crypto.randomUUID()
      sessionStorage.setItem('synthetic-cv-libraries', JSON.stringify(cvLibraries))
      return json({ key, status: 'quarantined', revision: state.revision }, 201)
    }
    return json({ message: 'File uploads require the backend and malware scanning.' }, 503)
  }
  if (route.startsWith('/candidate-job-descriptions') || route.startsWith('/candidate-assessments') || route.startsWith('/candidate-cv-evidence/')) {
    if (actor.role !== 'candidate') return json({ message: 'Forbidden.' }, 403)
    const jobs = privateJobs[token] ??= []
    const reports = privateReports[token] ??= []
    if (route === '/candidate-job-descriptions' && method === 'GET') return json(jobs)
    if (route === '/candidate-job-descriptions' && method === 'POST') {
      if (!data.title?.trim() || data.description?.trim().length < 40 || !data.requirements?.length) return json({ message: 'Complete the job description.' }, 422)
      const job = { id: crypto.randomUUID(), version: 1, title: data.title, description: data.description,
        createdAt: new Date().toISOString(), requirements: data.requirements.map((r: SyntheticJob['requirements'][number]) => ({ ...r, id: crypto.randomUUID() })) }
        jobs.push(job); sessionStorage.setItem('synthetic-jobfit-jobs', JSON.stringify(privateJobs)); return json(job, 201)
    }
    if (route.startsWith('/candidate-cv-evidence/')) {
      const cv = versions(token).find(v => v.id === Number(route.split('/').at(-1)))
      return cv?.validated ? json(evidenceRows) : json({ message: 'Owned validated CV required.' }, 404)
    }
    if (route === '/candidate-assessments' && method === 'GET') return json([...reports].reverse())
    if (route === '/candidate-assessments' && method === 'POST') {
      const job = jobs.find(j => j.id === data.jobDescriptionId)
      const cv = versions(token).find(v => v.id === data.cvVersionId && v.validated)
      if (!job || !cv) return json({ message: 'Owned job description and validated CV required.' }, 404)
      const mapping: Record<string, string> = data.evidenceMap ?? {}
      const evidence: Record<string, { status: string; references: string[] }> = {}
      for (const [id, key] of Object.entries(mapping)) {
        const row = evidenceRows.find(e => e.key === key)
        if (!job.requirements.some(r => r.id === id) || !row) return json({ message: 'Invalid evidence reference.' }, 422)
        evidence[id] = { status: row.status, references: row.references }
      }
      const weights: Record<string, number> = { skills: .30, experience: .25, education: .15, responsibilities: .20, additional: .10 }
      const priorities: Record<string, number> = { mandatory: 3, preferred: 2, optional: 1 }
      const scores: Record<string, unknown> = {}; let overall = 0; let complete = true
      for (const [category, weight] of Object.entries(weights)) {
        let total = 0, evaluated = 0, points = 0
        const requirements = job.requirements.filter(r => r.category === category).map(r => {
          const item = evidence[r.id] ?? { status: 'not_assessable', references: [] }
          const importance = priorities[r.priority]; total += importance
          if (item.status !== 'not_assessable') { evaluated += importance; points += importance * (item.status === 'full' ? 1 : item.status === 'partial' ? .5 : 0) }
          return { ...r, ...item }
        })
        const score = evaluated ? 100 * points / evaluated : null
        if (score === null) complete = false; else overall += weight * score
        scores[category] = { weight, score, coverage: total ? 100 * evaluated / total : null, evaluatedWeight: evaluated, applicableWeight: total, requirements }
      }
      const report = { id: crypto.randomUUID(), cvVersionId: cv.id, cvVersion: cv.version, jobDescriptionId: job.id,
        jobDescriptionVersion: job.version, jobTitle: job.title, createdAt: new Date().toISOString(), configurationVersion: 'prototype-1',
        inputs: { requirements: structuredClone(job.requirements), evidence, cvVersionId: cv.id, cvVersion: cv.version,
          jobDescriptionId: job.id, jobDescriptionVersion: job.version, configurationVersion: 'prototype-1' },
        result: { overall: complete ? overall : null, complete, categories: scores, configurationVersion: 'prototype-1' } }
        reports.push(report); sessionStorage.setItem('synthetic-jobfit-reports', JSON.stringify(privateReports)); return json(report, 201)
    }
    const id = route.match(/^\/candidate-assessments\/([^/]+)$/)?.[1]
    const report = reports.find(r => (r as { id: string }).id === id)
    return report ? json(report) : json({ message: 'Not found.' }, 404)
  }
  if (route === '/candidate-profile') {
    if (actor.role !== 'candidate') return json({ message: 'Forbidden.' }, 403)
    const stored = sessionStorage.getItem('synthetic-candidate-profile-' + token)
    const current: StructuredProfile = candidateProfiles[token] ?? (stored ? JSON.parse(stored) : emptyProfile(actor.name))
    if (method === 'PUT') {
      if (data.revision !== current.revision) return json({ message: 'Profile changed elsewhere.' }, 409)
      const section = data.section as ProfileSection
      if (!['personal', 'summary', 'experience', 'education', 'skills', 'projects'].includes(section)) return json({ message: 'Invalid section.' }, 422)
      const updated = structuredClone(current)
      const value = data.value as ProfileValue
      if (section === 'personal' || section === 'summary') updated[section] = value
      else {
        const entries = updated[section]
        const index = entries.findIndex(e => e.id === data.entryId)
        if (data.operation === 'remove') { if (index < 0) return json({ message: 'Not found.' }, 404); entries.splice(index, 1) }
        else if (data.entryId && index >= 0) entries[index] = { ...value, id: data.entryId, source: 'candidate_entered' }
        else entries.push({ ...value, id: crypto.randomUUID(), source: 'candidate_entered' })
      }
      updated.revision = crypto.randomUUID()
      candidateProfiles[token] = updated; actor.name = String(updated.personal.display_name ?? actor.name)
      sessionStorage.setItem('synthetic-candidate-profile-' + token, JSON.stringify(updated))
      return json(updated)
    }
    actor.name = String(current.personal.display_name ?? actor.name)
    return json(current)
  }
  const visible = () => apps.filter(a => actor.role === 'candidate' ? a.owner === token :
    a.org === actor.org && ['submitted', 'under_review', 'shortlisted', 'offered', 'accepted', 'declined', 'offer_expired'].includes(a.status))
  const candidateHistory = route.match(/^\/applications\/(\d+)\/candidate-history$/)
  if (candidateHistory) {
    const app = actor.role === 'candidate' ? visible().find(a => a.id === Number(candidateHistory[1])) : null
    return app ? json([{ kind: 'application_status', new_value: app.status, created_at: app.updated_at ?? 'Synthetic date' }]) : json({ message: 'Not found.' }, 404)
  }
  if (route === '/workspace') {
    const workspace: Workspace = { actor: { name: actor.name, role: actor.role, canManageLifecycleExceptions: !!actor.manager },
      applications: visible().map(({ owner: _owner, org: _org, ...a }) => a),
      vacancies: jobs.filter(j => actor.role === 'candidate' ? j.status === 'published' : j.organisation_id === actor.org),
      cvVersions: versions(token), currentCvId: versions(token).find(v => cvLibraries[token]?.current === 'demo-' + v.id)?.id ?? null }
    return json(workspace)
  }
  if (route === '/opportunities') {
    const q = (url.searchParams.get('q') ?? '').toLowerCase(), category = url.searchParams.get('category')
    return json({ items: jobs.filter(j => j.status === 'published' && (j.title + ' ' + j.description).toLowerCase().includes(q)
      && (!category || j.requirements.some(r => r.category === category))).map(({ id, title, organisation }) => ({ id, title, organisation })), hasMore: false })
  }
  if (/^\/opportunities\/\d+$/.test(route)) {
    const job = jobs.find(j => j.id === Number(route.split('/')[2]) && j.status === 'published')
    return job ? json({ ...job, assessmentAvailable: false }) : json({ message: 'Not found.' }, 404)
  }
  if (route === '/vacancies' && method === 'GET') return json(jobs.filter(j => j.organisation_id === actor.org))
  if (route === '/vacancies' && method === 'POST') {
    const id = Math.max(...jobs.map(j => j.id)) + 1
    jobs.push({ ...jobs[0], ...data, id, organisation_id: actor.org, status: 'draft', requirements_confirmed: !!data.confirmed })
    return json({ id, message: 'Synthetic draft saved.' }, 201)
  }
  if (route === '/vacancies/extract') return json({ suggestions: [{ label: 'Synthetic requirement', category: 'skills', priority: 'preferred' }] })
  const vacancy = route.match(/^\/vacancies\/(\d+)(?:\/(status|versions))?$/)
  if (vacancy) {
    const job = jobs.find(j => j.id === Number(vacancy[1]) && j.organisation_id === actor.org)
    if (!job) return json({ message: 'Not found.' }, 404)
    if (vacancy[2] === 'versions') return json([{ version: job.version, created_at: '2026-11-18', snapshot: job }])
    if (vacancy[2] === 'status') { job.status = data.status; return json({ message: 'Synthetic status updated.' }) }
    if (method === 'PUT') { Object.assign(job, data, { requirements_confirmed: !!data.confirmed, version: job.version + 1 }); return json({ message: 'Synthetic vacancy updated.' }) }
    return json(job)
  }
  if (route === '/recruiter-capabilities') return json({ manageVacancies: true, reviewApplications: true, manageExceptions: !!actor.manager })
  if (route === '/organisation') return json(method === 'PUT' ? { message: 'Synthetic organisation updated.' } :
    { organisation: { id: actor.org, name: actor.org === 1 ? 'Northstar' : 'Horizon' },
      members: [{ id: 1, name: actor.name, role: 'recruiter' }], canManage: true })
  if (route === '/organisation/activity' || route === '/reconsiderations') return json([])
  if (route === '/recruiter-report') return json(jobs.filter(j => j.organisation_id === actor.org).map(j => ({
    id: j.id, title: j.title, status: j.status, applicationStatuses: {}, visibleAssessments: 0, activeShortlists: 0 })))
  if (route === '/discovery-consent') {
    if (method === 'PUT') consent[token] = !!data.optedIn
    return json({ optedIn: !!consent[token], message: 'Synthetic preference saved.' })
  }
  if (route === '/notifications') return json(notices[token] ?? [])
  if (/^\/notifications\/\d+\/read$/.test(route)) return json({ message: 'Marked read.' })
  if (route === '/applications' && method === 'POST') {
    const job = jobs.find(j => j.id === data.vacancyId && j.status === 'published')
    if (!job) return json({ message: 'Unavailable.' }, 409)
    if (apps.some(a => a.owner === token && a.vacancy_id === job.id && ['submitted', 'under_review', 'shortlisted', 'offered'].includes(a.status)))
      return json({ message: 'An active application already exists.' }, 409)
    const id = Math.max(...apps.map(a => a.id)) + 1
    apps.push({ id, owner: token, org: job.organisation_id, vacancy_id: job.id, title: job.title, candidate: actor.name,
      status: 'submitted', cv_version_id: data.cvVersionId ?? null, cv_version: data.cvVersionId ? 1 : null,
      validated: !!data.cvVersionId, assessments: [] })
    return json({ id, message: 'Synthetic application submitted.' }, 201)
  }
  const appRoute = route.match(/^\/applications\/(\d+)\/(cv|review|withdraw|reject|assess|shortlist|history|evidence|offer-response|offer-extension|cancel|reconsider)$/)
  if (appRoute) {
    const app = visible().find(a => a.id === Number(appRoute[1]))
    if (!app) return json({ message: 'Not found.' }, 404)
    const action = appRoute[2]
    if (action === 'history') return json([{ kind: 'application_submitted', previous: null, new_value: app.status, actor: actor.name, created_at: '2026-11-19' }])
    if (action === 'evidence') return json({ cv: app.cv_version_id ? { id: app.cv_version_id, version: 1, validated: true } : null,
      evidence: app.cv_version_id ? { r1: { status: 'full', references: ['Synthetic project'] } } : {} })
    if (action === 'cv') { app.cv_version_id = data.cvVersionId; app.cv_version = 1; app.validated = true }
    if (action === 'review') app.status = data.status
    if (action === 'withdraw') app.status = 'withdrawn'
    if (action === 'reject') app.status = 'rejected'
    if (action === 'offer-response') app.status = data.response
    if (action === 'shortlist') app.shortlisted = !data?.remove
    if (action === 'assess') {
      const id = app.assessments.length + 1
      app.assessments.push({ id, cvVersionId: app.cv_version_id ?? 1, configurationVersion: 'prototype-1', vacancyVersion: 1,
        createdAt: '2026-11-19', result: { overall: 75, complete: true, categories: Object.fromEntries(
          Object.entries({ skills: .30, experience: .25, education: .15, responsibilities: .20, additional: .10 })
            .map(([category, weight]) => [category, { weight, score: 75, coverage: 100 }])) } })
      return json({ id, message: 'Synthetic assessment saved.' })
    }
    return json({ message: 'Synthetic action completed.' })
  }
  return json({ message: 'Synthetic route unavailable: ' + route }, 404)
}
