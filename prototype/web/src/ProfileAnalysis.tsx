import { useEffect, useRef, useState } from 'react'
import { request } from './api'
import { profileSections, type ProfileSection } from './candidateProfileFields'

type AnalysisStatus = { available: boolean; lastAnalysisAt: string | null; reason?: string }

export function ProfileAnalysis({ token, openProfile }: { token: string; openProfile: (section?: ProfileSection) => void }) {
  const [status, setStatus] = useState<AnalysisStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const generation = useRef(0)

  async function load() {
    const n = ++generation.current
    setLoading(true); setError('')
    try {
      const data = await request<AnalysisStatus>(token, '/candidate-profile-analysis')
      if (n === generation.current) setStatus(data)
    } catch {
      if (n === generation.current) { setStatus(null); setError('Unable to check profile analysis availability.') }
    } finally { if (n === generation.current) setLoading(false) }
  }
  useEffect(() => { void load(); return () => { generation.current++ } }, [token])

  return <section className="panel structured-profile">
    <h2>Profile analysis assistant</h2>
    <p>Review suggestions before changing your profile. Your profile will never be edited automatically.</p>
    {loading && <p role="status">Checking analysis availability…</p>}
    {error && <p role="alert">{error}</p>}
    {!loading && status && <>
      <p>Last analysis · {status.lastAnalysisAt ?? 'No analysis yet'}</p>
      {!status.available && <p role="status">{status.reason} No profile information has been sent to an AI provider.</p>}
    </>}
    <button className="secondary" disabled={loading} onClick={() => void load()}>Check availability again</button>
    <div className="profile-section"><h3>Review your profile</h3>
      <p>These sections are available for manual editing while analysis is unavailable.</p>
      {profileSections.map(section => <div className="record-row" key={section.id}>
        <span>{section.label}</span><button className="secondary" onClick={() => openProfile(section.id)}>Open section</button>
      </div>)}
      <button className="secondary" onClick={() => openProfile()}>Open My Profile</button>
    </div>
    <p className="muted">Profile completeness, presentation quality and job-fit scores are separate. Missing information does not establish a lack of experience.</p>
  </section>
}
