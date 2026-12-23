# HF-MVP-023 account access and readiness

## Disposition

**Blocked for three working accounts.** Application safeguards and an environment-gated access selector are implemented. No account was provisioned, no role was granted, and no database was contacted. The runtime migrations lack trusted candidate and organisation membership mappings. Platform administrator authority is also unimplemented. The working database specification is not evidence of deployed objects.

## Architecture and permission matrix

| Persona | Required server authority | Current availability |
| --- | --- | --- |
| MVP Admin | Explicit platform-scoped grant with approved permissions and revocation | Unavailable. Organisation roles cannot grant platform administration. |
| MVP Recruiter | Verified account, active approved organisation membership, organisation-scoped role and per-operation permission | Unavailable. Organisation provisioning and membership require approval. No discovery, ranking or private CV access. |
| MVP Candidate | Verified account and uniquely owned candidate profile | Unavailable pending separate database authorization. Existing account profile editing covers account name only. |

HF-DB-002 v1.5 §§6.1, 7.1 and 8.1–8.5 describe the working account, candidate and organisation relationships. The runtime migration sources use integer users and separate demo actors. The identity proposal remains unapproved. No role is inferred from email, a client claim, or a demo token.

## API and interface

| Surface | Behaviour |
| --- | --- |
| GET /api/v1/auth/mvp-access | Returns enabled only for local/testing with HIREFIT_MVP_ACCESS_ENABLED explicitly set. availableRoles is currently empty. |
| POST /api/v1/auth/login and GET /api/v1/auth/me | Existing Laravel session identity with role null, workspaceEligible false and workspaceRoles empty. |
| POST /api/v1/auth/register | Candidate account registration only, without workspace entitlement. |
| GET /api/v1/auth/csrf and POST /api/v1/auth/logout | Existing CSRF and session invalidation flow. |
| PUT /api/v1/auth/profile | Verified account's own name, with revision checking. |
| MvpAccountAccess | Shows labelled unavailable roles when enabled. A selected label is navigation context only. MvpWorkspace can only render a role returned by the server with verified eligibility. |

The role policy currently denies every workspace. No privileged workspace API is exposed through this selector. Existing demo APIs remain separate and must not be used for real accounts.

## Local access and synthetic data inventory

For an authorized local application, set `HIREFIT_MVP_ACCESS_ENABLED=true` in the backend environment to inspect the selector. This flag does not provision accounts or permissions. Keep `HIREFIT_DEMO_ENABLED` off for real-account testing. No credentials are included in frontend code.

No Admin, Recruiter or Candidate MVP credentials, organisation, CV, assessment, application or audit records were created in this sprint. Once the schema and grants are approved, provision synthetic accounts through the authorised backend mechanism, distribute generated credentials via an approved secret channel, and reset by the approved account recovery procedure. Restore only an explicitly authorised synthetic fixture in the isolated environment. Never reuse demo tokens as account credentials.

## Verification and defects

| Check | Result |
| --- | --- |
| Frontend tests and portable build | 25/25 passed, TypeScript and portable build passed |
| PHP unit suite | 38 tests, 128 assertions passed in a read-only, network-disabled PHP container |
| Account role policy | Unit tests verify deny-by-default, restricted public registration and demo environment checks |
| Standard Vite build | Windows Application Control blocks Rollup; portable build is available |
| Account provisioning, persistence, isolation | Blocked. No approved runtime schema or verified isolated database identity |
| Candidate browser walkthrough | Blocked, no provisioned candidate |
| Recruiter browser walkthrough | Blocked, no authorized membership |
| Admin browser walkthrough | Blocked, no approved platform grant or implemented platform workspace |
| Production isolation | Static environment checks and unit tests passed. Live production isolation and deployment configuration remain unverified |

## Outstanding defects and approvals

1. Database Architect and Product Owner must authorize the candidate mapping and decide key compatibility, entitlement and lifecycle. See [identity impact](HF-MVP-023-IDENTITY-AND-ROLE-IMPACT.md).
2. Product Owner must resolve organisation creation, initial ownership and recruiter membership grants. Database Architect must review exact runtime changes before execution.
3. Platform administration requires an approved grant model, permissions and audit/revocation controls. No administrator account can currently be granted.
4. Platform must establish independently verified isolated PostgreSQL infrastructure. QA must execute real account, persistence, session switching, cross-account and browser tests after authorization.
5. Security/Privacy must verify live isolation, session revocation, CSRF, storage and tenant authorization. Static review is recorded in [independent review](HF-MVP-023-INDEPENDENT-REVIEW.md).

The Technical Lead, Database Architect, Security/Privacy, QA and independent reviewer retain outstanding formal review decisions. The task remains open.
