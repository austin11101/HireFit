# HF-MVP-023 MVP Admin decision

Version 1.1 · Product Owner policy approved with conditions · 21 December 2026

Decision HF-MVP-023-PO-DEC-001 approves a narrowly scoped, expiring platform grant. Technical design and separate implementation authorization remain outstanding. See [decision record](HF-MVP-023-PO-DEC-001-RECORD.md).

## Existing implementation

SRS §3.5 and FR-163–169 describe authorised platform operators. US-027, US-028 and US-072 describe scoped operations. Organisation roles in HF-DB-002 §§8.3–8.5 apply to organisations. The runtime has only `users` and separate demo actors. No platform grant, privileged platform workspace, gate or grant workflow is implemented. AccountWorkspacePolicy denies all workspaces. The selector can remain visible in an explicitly enabled local environment with unavailable roles, without granting access.

## Permission proposal

All proposed permissions require explicit approval and implementation. None is currently granted.

| Capability | Current disposition | Recommendation |
| --- | --- | --- |
| Workspace access | Proposed technical scope, unapproved | Read minimal platform health summary after explicit scoped grant |
| Account administration | Proposed technical scope, unapproved | Read minimal account status; suspension only with separately approved authority |
| MVP test-account provisioning | Not implemented | Separate controlled operator procedure, no workspace self-provisioning |
| Role assignment | Prohibited under current authority | Separate grant authority; no self-grant |
| Organisation administration | Not implemented | No automatic ownership or verification |
| Candidate data access | Prohibited under current authority | No private CV, profile, application or assessment access |
| Recruiter data access | Prohibited under current authority | No cross-organisation access |
| Audit visibility | Proposed technical scope, unapproved | Redacted platform events only, purpose scoped |
| Platform configuration | Not implemented | Defer changes and provider secrets |
| Privileged support actions | Prohibited under current authority | Separate just-in-time approval and audit |

## Grant lifecycle proposal

An explicitly designated platform authority grants a time-limited local MVP permission set after independent approval. Record grantor, grantee, scope, reason, expiry and revocation. Enforce current grants server-side at every operation. Reject self-grants and unverified accounts. Revoke immediately on expiry, suspension or withdrawal, invalidate active privileged context and clear frontend state on logout or identity switch. Audit grants, denials and significant actions without secrets or private content. The granting authority and maximum duration remain undecided.

## Alternatives and decision

Recommend a narrowly scoped, expiring MVP platform grant. A permanent platform grant simplifies operations but increases exposure. Defer admin access entirely until platform governance exists if no authorised grantor is available.

Product Owner approved the scoped, expiring policy with conditions on 21 December 2026. Grant authority, duration, exact permissions and audit review still require technical and security review. Separate database and implementation authorization remains necessary. No privilege is granted by this record.
