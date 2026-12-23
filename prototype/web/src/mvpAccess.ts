import type { AuthUser, MvpAccess, WorkspaceRole } from './authClient'

export const mvpRoles: readonly WorkspaceRole[] = ['admin', 'recruiter', 'candidate']
export const mvpRoleLabels: Record<WorkspaceRole, string> = {
  admin: 'MVP Admin', recruiter: 'MVP Recruiter', candidate: 'MVP Candidate',
}

export function availableMvpRoles(access: MvpAccess | null): WorkspaceRole[] {
  if (!access?.enabled || !Array.isArray(access.availableRoles)) return []
  return mvpRoles.filter(role => access.availableRoles.includes(role))
}

// A selected label is a navigation hint only. The server must grant the role.
export function authorisedWorkspace(user: AuthUser | null, selected: WorkspaceRole | null): WorkspaceRole | null {
  if (!user?.verified || !user.workspaceEligible || !Array.isArray(user.workspaceRoles)) return null
  if (selected) return user.workspaceRoles.includes(selected) && mvpRoles.includes(selected) ? selected : null
  return mvpRoles.find(role => user.workspaceRoles?.includes(role)) ?? null
}
