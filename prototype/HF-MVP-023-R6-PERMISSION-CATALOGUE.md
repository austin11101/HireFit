# R6 read-only permission catalogue

PO-DEC-002 D3 approves Option B. No exact identifier has been individually approved or activated. The following are proposed for review only. Default deny all permissions. Administrative mutations, Super Admin, private candidate profiles, CVs and assessments are excluded.

| Proposed identifier | Purpose and eligible principal | Resource, scope and classification | Requirements and checks | Negative tests |
| --- | --- | --- | --- | --- |
| platform.health.read | Minimal service health for explicitly granted MVP Admin | Aggregate platform service health, no tenant or personal details | Active verified account, current exact unrevoked grant with fresh dual approval, approved purpose and server-time expiry. Audit read and denial. | Deny raw logs, account records, tenant data, expired or revoked grants. |
| platform.audit.read_redacted | Investigate approved platform security events for a designated audit reviewer with separate explicit grant | Redacted platform event projection only, no tenant or private payload | Separate reviewer designation and purpose-specific approval, active account and current dual-approved grant. Allowlist fields and audit every read. | Deny raw events, cross-tenant records, unapproved reviewer and expired grant. |

For both, no membership confers permission. Check current account, session generation, grant, approver authority at issuance, revocation and expiry on each request. Revocation denies subsequent checks. No wildcard or permission inheritance. Audit projections exclude credentials, personal payloads and private evidence. Security and Privacy must review field allowlists and purpose before individual activation approval.

Candidate ownership and recruiter application access remain separate existing policy paths. They require explicit onboarding or active same-organisation membership and resource permission respectively. This catalogue grants no new recruiter capabilities. Grant issuance, recovery, role management and all administrative mutations remain disabled pending separate authority and authorization. Operator purposes are control-plane checks, never workspace permissions.

## Proposed projection and boundary rules

| Identifier | Boundary and classification | Projection and denial |
| --- | --- | --- |
| platform.health.read | Platform-wide aggregate only, operational data. No organisation membership required or implied. | Proposed fields are service name, availability and observation time. Deny raw logs, identifiers, tenant metrics and private payloads. |
| platform.audit.read_redacted | Platform security events only, restricted security metadata. Requires separate designated reviewer authority and a purpose-bound grant. Organisation membership conveys no access. | Proposed fields are opaque event reference, action, time and outcome. Deny actor details, raw evidence, tenant events and private payloads. Audit every read and denial. |

Both projections require individual review and explicit approval before activation. Enforce the exact identifier, purpose and resource on the server against current account, session and grant state. Reject direct and indirect access outside the projection. Test permission mismatch, missing designation, wrong scope, expiry, revocation and stale sessions. Recheck on subsequent requests after revocation. No identifier is currently approved for activation.
