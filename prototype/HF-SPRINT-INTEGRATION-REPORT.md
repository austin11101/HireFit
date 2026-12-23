# HireFit integration sprint report

**Recommendation** Not ready for release. Foundations and local demo improvements are prepared for review. The authenticated end-to-end recruitment journey remains blocked by trusted identity and persistence dependencies. No formal gate approval is recorded.

The [65-task register](HF-INTEGRATION-SPRINT-REGISTER.md) is the authoritative tracker. The [database impact proposal](HF-SPRINT-DATABASE-IMPACT.md) records separate authorization needs. The approved requirements are [SRS v2.1](../docs/SoftwareRequirementsSpecification.md) and [User Stories v2.2](../docs/User%20StoriesandAcceptanceCriteria.md). Both remain unchanged. Existing backend dependencies specify Laravel 12 and PHP ^8.2, with PHP 8.4 in the Dockerfile. Laravel 13 and PHP 8.5 compatibility is unverified.

## Inventory and workflow traceability

| Workflow | Evidence and disposition | Requirements | Owner / reviewer |
|---|---|---|---|
| Public entry and authentication | `PublicEntry.tsx`, `authClient.ts`, `SessionAuthController.php`, `routes/web.php` implement public entry, registration, login, verification, recovery and account name editing. Role selection grants no permissions and is not persisted. | FR-001–007, US-001–003 | Backend and React / Security and QA |
| Candidate profile | Account name editing is session scoped. Structured candidate profile and private evidence remain demo-only or absent. | FR-006–019, US-005–008 | Backend / Security and Database Architect |
| CV library | `CvFileInspection.php` checks preliminary format, size, archive and digest. `CvProcessingState.php` specifies a proposed fail-closed transition contract. Neither is a deployed scanner or upload pipeline. Existing demo CV selection checks ownership and validation. | FR-009–019, FR-073–076 | Backend and Platform / Security and QA |
| Vacancy management | `RecruitmentController.php` contains demo organisation-scoped draft, confirmation, publication and version snapshots. Authenticated membership is absent. | FR-100–106, US-040–048 | Backend and React / Security and QA |
| Vacancy discovery | `CandidateOpportunityController.php` filters published records and paginates server-side. The public projection remains separate from private JD authorisation. Local demo only. | FR-104–106, US-046–048 | Backend / QA |
| Private assessment | `CandidateJobFitPreview.php` checks owned validated CV and explicit JD authority. The endpoint denies without a trusted grant source. Snapshot helper captures version identifiers and inputs, with durable private report storage still unapproved. | FR-032–044, FR-107, FR-139, US-013/048 | Backend / Security and Database Architect |
| Application lifecycle | `DemoController.php` permits optional CV, later owned validated selection and separate applications. Awaiting CV evidence is an eligibility indication. `ApplicationLifecycle.php` constrains ordinary transitions. Persistent private drafts and full immutable submission snapshots remain gaps. | FR-108–117, US-049–051 | Backend / QA and Database Architect |
| Recruiter review | `ApplicationAccess.php` and `RecruiterDisclosure.php` scope demo access and limit disclosure. Unknown, withdrawn and rejected states are excluded. Demo capability flags cannot prove active organisation membership. | FR-149–150, US-050/058–061 | Backend / Security and QA |
| Activity and scoring | `RecruitmentEvents.php` records demo events. `MatchCalculator.php` retains 30/25/15/20/10 weights, classified evidence and incomplete results. No rankings or automatic hiring decisions. | FR-113, FR-127–139, FR-162 | Technical Lead / QA and Security |

## Authentication and privacy review

Server-side validation, hashing, session regeneration, CSRF middleware, throttling, signed verification links, password broker recovery and logout invalidation are implemented. Registration returns the same public acknowledgement for existing and new addresses. Session middleware checks password hashes on subsequent requests. Cookie settings use HTTP-only and SameSite Lax, with Secure enabled by default in production. Runtime behaviour remains unverified. Frontend session restoration and cross-tab invalidation discard stale account responses. No session secrets are stored in local storage.

Security review identified role intent without persistence, absent suspension/deactivation state and no trusted account-to-workspace mapping. Verified email is an account state, and no protected recruitment workspace is exposed to authenticated accounts yet. MFA policy remains open. Mail delivery, signing host, HTTPS, session storage, trusted proxies and revocation need runtime verification. The local demo is restricted by environment and an explicit flag. Demo tokens are public and unsuitable for real data.

## CV and assessment review

Private quarantine, malware scanning, resource-limited extraction, candidate review, immutable CV storage and protected download require approved storage and ownership persistence plus Platform evidence. Preliminary file checks cannot establish safety. No upload endpoint is enabled. The proposed processing contract needs independent validation before integration. A published vacancy does not grant access to a private JD. Assessment initiation fails closed. New assessment history must pin the candidate, CV, profile evidence, vacancy/JD versions, engine and configuration, timestamp and results. Candidate self-assessments remain private and never create applications.

## Application and recruiter review

The local demo uses scoped ownership checks, locks on submission and existing active uniqueness constraints. These have not been tested concurrently. Rejection and withdrawal revoke ordinary recruiter access. Cancellation access remains undecided. Candidate access after withdrawal is subject to policy. The existing demo uses synthetic actor flags, not durable current membership. Recruitment permissions, file disclosure and membership revocation require separate verification before real use. No discovery, unrestricted CV sharing, exports or ranking is enabled.

## QA and operational evidence

`npm test` in `prototype/web` passed 13 tests after the session-epoch correction. TypeScript `tsc --noEmit` and `git diff --check` passed. `npm run build` passed TypeScript and failed at Vite startup because Windows Application Control blocked the installed Rollup native binary. PHP was unavailable on the host PATH. PHP tests were added or inspected without execution. Feature tests use `RefreshDatabase` and some seed data, so they require separately authorised isolated infrastructure. No database connection, migration, seeding or database test was run.

Independent static review identified account enumeration, unbounded search and stale cross-tab responses. The code was adjusted and requires renewed runtime review. Independent frontend QA ran offline tests and type checks and identified the cross-tab race. Session epoch guards and a regression test were added. Component/browser integration and independent Security/Privacy, Database Architect, Platform and full QA acceptance remain outstanding. PostgreSQL Round 2 assurance remains separately blocked.

The backend container now starts the HTTP server without automatic migrations or seeders. Compose requires a unique application key and persistent local session/cache storage. Existing compose infrastructure still uses PostgreSQL 17 and has not been executed. Its test profile is outside the approved PostgreSQL 18 fixture scope. Deployment, monitoring, backup, recovery, scanner capacity and secret management require separate operational evidence.

## Decisions and release dependencies

PO-PACK-03 comparison, 06–08 recruiter membership and ownership, 09 discovery, 11 cancellation access, 12 export/sharing, 13 retention, 14 MFA, 15 taxonomy, 16 notification preferences and 17 monetisation retain their documented boundaries. Core work must not infer those approvals. No billing is implemented. Physical persistence proposals require Database Architect, Technical Lead, Security/Privacy and QA review and separate authorization. The 46-table working design is unchanged. Product Owner and release authorities retain final decisions.

## Verification record

Final checks passed for 13 offline frontend tests, TypeScript and Git whitespace. Build remains blocked by the native binary policy. The PHP suite, browser integration, live authorization, concurrency and operational checks remain unverified. No Git staging, commits or pushes were performed. Pre-existing migration and seeder changes were preserved without execution.
