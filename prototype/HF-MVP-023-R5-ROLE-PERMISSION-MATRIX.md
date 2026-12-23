# R5 proposed role permission matrix

PO-DEC-002 D3 approves Option B. Defer administrative mutations and allow only individually reviewed, explicitly approved read scopes. The identifiers below remain technical proposals. No permission is activated. The mutation and operator rows are design references for separately authorized future work.

| Identifier | Persona and scope | Allowed operation | Prohibited operation | Conditions and status |
| --- | --- | --- | --- | --- |
| platform.health.read | Admin, platform | Aggregate health | Private records or mutation | Scoped expiring grant; proposed identifier pending PO catalogue approval |
| platform.audit.read_redacted | Admin, platform | Allowlisted redacted audit projection | Raw logs, credentials, private profiles | Explicit purpose and grant; pending PO catalogue and retention decisions |
| organisation.membership.manage | Recruiter administrator, one organisation | Manage explicitly authorized memberships | Cross-tenant access, self-escalation, candidate discovery | Current active membership and approved role; proposed identifier pending role approval |
| organisation.ownership.transfer | Organisation owner, one organisation | Explicit transfer to eligible active member | Exceptional recovery or automatic creator ownership | Approved owner and successor; proposed identifier pending role approval |
| candidate.profile.own | Candidate, own account | Read and update owned private profile | Other profiles, recruiter privileges | Active verified explicit onboarding; policy direction approved, identifier proposed |
| candidate.onboarding.self | Candidate, own account | Explicit onboarding | Provision another account | Active verified account, idempotent; policy direction approved, identifier proposed |
| operator.grant_manage | Independent operator, control plane | Issue, renew and revoke approved grants | Self-grant, circular delegation, routine workspace access | Separate appointment; blocked pending PO |
| operator.org_create / operator.org_recover / operator.account_status | Independently appointed operators, control plane | Only separately authorized creation, recovery or status action | Implicit ownership, automatic grant | Separate purposes and authority; blocked pending PO |

These are candidate identifiers for existing policy needs. No discovery, ranking, comparison, invitations to candidates, unrestricted CV access, messaging or Super Admin rights. Ordinary recruiter application access remains constrained by existing approved relationship and lifecycle rules.

Option A: approve the minimal catalogue with explicit tenant and ownership checks. Option B: defer administrative mutations until a narrower role catalogue is reviewed. A enables controlled workflows but requires separation of duties. B reduces escalation risk and delays onboarding. Recommend A only after independent authority and exact role permissions are approved.

Proposed decision wording — I approve [identifiers, scopes, allowed roles and conditions], with [excluded operations]. No identifier grants Super Admin or private-data access. Pending identifiers remain disabled.
