# HireFit authentication integration and readiness

## Disposition

**Partial integration — full-stack verification and candidate workspace blocked.** No production readiness or database approval is claimed. The account endpoints use Laravel's web session and the existing prototype `users` model. This is distinct from the 46-table working design and from the local demo's bearer identities.

## Inspection and capability map

| Area | Existing evidence | Current disposition |
| --- | --- | --- |
| Landing and forms | `web/src/PublicEntry.tsx`, `main.tsx`, `authClient.ts` | Connected to session endpoints; protected account view and session restoration. Browser verification pending. |
| Accounts | `backend/app/Models/User.php`, `SessionAuthController.php`, `routes/web.php` | Registration, password hashing, login, logout, email verification and reset handlers implemented. Runtime unverified. |
| Session | `backend/bootstrap/app.php`, `config/session.php` | Web middleware, CSRF, HTTP-only cookie, session rotation and password-hash session checks. Sanctum is not installed; same-origin Laravel web sessions are used. |
| Account details | `web/src/AccountProfile.tsx`, `SessionAuthController::updateProfile` | Own account name only, verification required, transaction and revision conflict check. This does not implement the structured candidate profile. |
| Candidate workflows | `routes/api.php`, `DemoIdentity`, `CandidateProfileStore` | Existing CV, job fit, applications and inbox routes use demo actors. They are isolated from real sessions. No real candidate mapping has been established. |
| Recruiter | `DemoIdentity`, `config/app.php` | Demo only. No self-service membership, organisation creation or recruiter privileges granted. |

Paths in this report are relative to `prototype/` unless stated otherwise.

## Integration and API contract

The browser uses same-origin `/api/v1/auth` through Vite's proxy or the web Nginx proxy. Laravel's web middleware handles session cookies and CSRF. The browser obtains a CSRF token before writes and sends it in `X-CSRF-TOKEN`. No session secret is stored in browser storage.

| Method and path | Request | Response and access |
| --- | --- | --- |
| GET /api/v1/auth/csrf | None | CSRF token, no-store |
| POST /api/v1/auth/register | name, email, password, password_confirmation, optional role=candidate | 202 generic response; verification notification for new accounts; 422 invalid input |
| POST /api/v1/auth/login | email, password | 200 user identity or 401 generic error |
| GET /api/v1/auth/me | Session cookie | 200 user identity or 401 |
| PUT /api/v1/auth/profile | name, profileRevision | Verified session required; 200 user, 403 unverified, 409 stale revision, 422 invalid input |
| POST /api/v1/auth/logout | Empty JSON object | Invalidates current session |
| GET /api/v1/auth/verify-email/{id}/{hash} | Expiring signed URL and matching signed-in account | Redirect on success; rejects invalid, mismatched or replayed links |
| POST /api/v1/auth/resend-verification | Empty JSON object | Authenticated, throttled |
| POST /api/v1/auth/forgot-password | email | Generic response; reset notification when applicable |
| POST /api/v1/auth/reset-password | email, token, password, password_confirmation | Success or 422 invalid/expired token |

Account identity includes id, name, email, verified, profileRevision, role and workspaceEligible. Role is null and workspaceEligible is false until a trusted mapping exists. Verification requires the matching signed-in account in the same browser. Email delivery and reset link origin require environment configuration.

## Database impact proposal

HF-DB-002 v1.5 §§6.1, 7.1, 8.5 and 9.2 describe central users, candidate profiles, organisation memberships and CV versions. The runtime migration `backend/database/migrations/0001_01_01_000000_create_users_table.php` contains integer users and verification fields. `2026_12_17_000001_create_prototype_domain.php` links demo actors to demo records. These do not establish a real user-to-candidate profile relation or authorised membership. The working design is not an approved executable schema.

Request separate Database Architect and Product Owner/Technical Lead approval to select and implement the real user/profile ownership mapping, account status and lifecycle controls, CV version ownership and private storage, and authorised organisation memberships. Reconcile identifier types and constraints with the approved requirements before any migration. Define a separately authorised isolated PostgreSQL environment for persistence testing. No schema objects or migrations were created or changed in this sprint.

## Security and privacy findings

- Registration rejects recruiter roles. Client-supplied IDs do not determine profile ownership.
- Signed verification requires the matching session and rejects already verified accounts. Verify expiry and replay in runtime tests.
- Session invalidation after password reset relies on Laravel AuthenticateSession checking the password hash on subsequent requests. Runtime proof remains required.
- Demo API access requires local/testing environment and explicit enablement. Local Compose opts into the demo UI; production builds default to disabled.
- Persistent account suspension, revocation, candidate ownership, CV scanning and tenant authorisation remain unverified or unavailable. No demo data is evidence of real persistence.
- Proxy-aware rate limiting and trusted forwarding require deployment-specific review. Mail delivery, secure HTTPS cookies and application key management require environment verification.

## Verification and defects

| Item | Evidence or remaining work |
| --- | --- |
| AUTH-001–014, AUTH-021–022 | Static inspection and implementation of account flow; full runtime verification pending. |
| AUTH-015–016 | Blocked pending approved isolated database and actual persistence/integrity evidence. |
| AUTH-017–020 | Account name only; candidate dashboard, structured profile, CV library, job fit, applications and inbox need approved real ownership mapping and API integration. |
| AUTH-023–028 | Browser QA against real backend remains blocked. Vite launch failed with Windows Application Control blocking the Rollup native module. No existing database was contacted. |
| AUTH-029–031 | 23 frontend unit tests passed and TypeScript passed. Vite build failed with Windows Application Control blocking the Rollup native module. Backend feature tests were prepared with a SQLite memory-only guard and not executed because PHP CLI is unavailable. SQLite cannot demonstrate PostgreSQL behaviour. |
| AUTH-032 | Independent static review identified recruiter registration, verification pre-hijacking, demo exposure and session restoration risks. Code changes address these in the reviewed paths. Runtime verification and formal Technical Lead, Database Architect, Security/Privacy and QA approvals remain outstanding. |

## Defect and remediation register

| Finding | Remediation | Evidence and disposition |
| --- | --- | --- |
| AUTH-F01 | Reject recruiter registration and withhold workspace privileges. | Static code review; backend runtime test pending. |
| AUTH-F02 | Require matching authenticated account for signed verification and reject replay. | Static code review; expiry, replay and cross-account tests pending execution. |
| AUTH-F03 | Gate demo UI at build time and demo API by environment and explicit enablement. | Static review; local Compose opts in. Deployment verification pending. |
| AUTH-F04 | Clear private frontend identity on failed session revalidation and guard stale responses. | TypeScript and frontend unit tests passed; multi-tab browser verification pending. |
| AUTH-F05 | Real candidate ownership and workspace mapping absent. | Blocked pending separate database design authorization. |
| AUTH-F06 | Compose volume indentation prevented configuration parsing. | Corrected; `docker compose -f prototype/compose.yaml config --no-interpolate --quiet` passed without provisioning. |

## Next verification

Use a separately authorised isolated environment with synthetic accounts. Verify registration, verification, duplicate and invalid inputs, session restoration and logout across tabs, CSRF failures, password reset and stale sessions. After approved real ownership integration, verify profile persistence across logins, cross-candidate denial, immutable historical evidence and CV selection. Capture browser version, response codes and redacted diagnostics. Do not run the prototype Compose database or migrations as proof of approved persistence.

Run frontend tests and build, and run PHP syntax and guarded feature tests in an appropriate environment. Obtain independent security and QA review before any readiness decision.
