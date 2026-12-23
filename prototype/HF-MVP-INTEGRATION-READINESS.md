# HireFit MVP candidate integration readiness

## Decision and scope

**Blocked on separate database implementation authorization.** The working design already describes the account-to-profile relationship. The repository's runtime migrations do not implement it. No live database was inspected, so deployed schema state is unknown. The proposed SQL in [the identity design](HF-MVP-IDENTITY-MAPPING-DESIGN.md) is unapproved and has not been executed.

No account was linked to a demo actor. No migrations, database connections, production deployment or Git staging were performed. The approved requirements and 46-table working specification remain unchanged.

## Authentication and integration

| Capability | Evidence and disposition |
| --- | --- |
| Registration, login, logout, verification, recovery | Implemented in `backend/app/Http/Controllers/SessionAuthController.php` and `backend/routes/web.php`. Session-backed; recruiter registration rejected. End-to-end execution remains unverified. |
| Session and CSRF | Laravel web middleware and AuthenticateSession in `backend/bootstrap/app.php`; `web/src/authClient.ts` acquires CSRF before writes. Session restoration, invalidation and cross-tab handling in `web/src/PublicEntry.tsx`. |
| Current account | GET /api/v1/auth/me returns the session user. PUT /api/v1/auth/profile updates the verified user's account name with revision checking. This is not the structured candidate profile. |
| Ownership | `users.id` is an integer in the runtime migration. HF-DB-002 v1.5 §§6.1 and 7.1 specify UUIDs and unique candidate_profiles.user_id referencing users.id. No runtime candidate_profiles migration or trusted association is present. |
| API boundary | `backend/routes/api.php` candidate workflows are guarded by DemoIdentity and use demo_actors. The authenticated account must not be sent to these routes with a fabricated bearer token. |

## Candidate workflow matrix

| Workflow | Status | Dependency |
| --- | --- | --- |
| Account registration and session | Implemented, runtime unverified | Isolated account persistence and mail verification |
| Candidate provisioning and profile | Blocked by database authorization | Approve identity mapping, entitlement and onboarding; implement unique ownership and structured sections |
| CV library and current selection | Partially implemented in demo | Real ownership, private storage, scanner and durable version selection |
| Published vacancies | Partially implemented in demo | Real published vacancy projection, pagination and authorized access |
| Private Job Fit | Partially implemented in demo | Owned validated CV, owned or explicitly shared JD, immutable inputs; weights 30/25/15/20/10 retained |
| Applications and tracking | Partially implemented in demo | Approved lifecycle, private drafts, snapshot references, active-application enforcement and withdrawal |
| Inbox | Partially implemented in demo | Authorized recruiter initiation and candidate replies; unresolved recruiter visibility/membership rules remain blocked |
| AI analysis | Partially implemented in demo | Approved provider and privacy controls; no external transmission authorized |
| Recruiter discovery, comparison and ranking | Blocked by Product Owner | Visibility, membership and disclosure decisions remain open |

## Verification evidence

See [runtime verification](HF-MVP-RUNTIME-VERIFICATION.md) for commands and [security review](HF-MVP-SECURITY-REVIEW.md) for findings.

- Frontend unit tests 23/23, TypeScript and portable production build passed.
- Network-disabled PHP syntax checks and 35 pure PHPUnit unit tests passed.
- Browser preview of the portable build at http://127.0.0.1:19580 verified landing → sign in → create account → sign in navigation. The preview intentionally returned 503 for API requests and was stopped. The browser showed the session connection warning. No credentials were entered.
- Registration persistence, ownership, CV selection, cross-account isolation, application history and the full browser journey remain unverified. No synthetic mock response is treated as persistence evidence.

## Remaining decisions and gates

1. Product Owner and Database Architect review the proposed integer compatibility mapping versus UUID design, candidate entitlement and lifecycle handling. Approve exact schema changes separately before implementation. The design includes review-only SQL and guarded rollback.
2. Technical Lead, Security/Privacy, QA and independent reviewer must review the mapping and identify unresolved conditions. Static security findings and QA evidence do not constitute formal approval.
3. Authorize a specifically isolated test environment and schema provisioning. Verify identity, synthetic data, isolation and cleanup before connecting. Implement provisioning and candidate APIs after approval.
4. Exercise HF-MVP-017–019 with two synthetic candidates, concurrent creation, identifier tampering, historical snapshots, CV validation and re-login. Obtain independent QA and security evidence.
5. Verify the standard Vite build on an approved Linux runner. The portable build is an alternative local artifact. Docker's current build still uses Vite.

Overall MVP candidate vertical slice remains incomplete. No production readiness is claimed.
