# Candidate and recruiter workflow audit and remediation

## Disposition

**Implementation partial, independent approval outstanding.** The existing prototype has useful application, vacancy, lifecycle and scoring components. It uses demo identities and synthetic evidence. It does not yet implement production authentication, real CV intake or durable candidate self-assessment. No database changes or executions were authorised for this work. The approved SRS v2.1 and User Stories v2.2 remain unchanged. No findings are closed.

## Initial inventory and traceability

| ID | Requirement / workflow | Existing evidence | Gap and risk | Correction / disposition | Owner and reviewer |
|---|---|---|---|---|---|
| WF-01 | FR-001–008, account and profile | DemoIdentity, DemoActor, PortalSection profile, DiscoveryConsent | Static bearer personas; profile is read-only. No registration, sessions, recovery or structured editing. Demo credentials are unsuitable for real use. | Restricted local demo remains; production identity and profile persistence need separate design and implementation. Blocked pending identity and database work. | Technical Lead, Security/Privacy, QA |
| WF-02 | FR-009–019, CV library | demo_cv_versions, DemoController::attach, CV page | Previously generated a validated CV on attachment without file processing. Real private storage, scanning, extraction, review and validation absent. | Select existing owned validated versions for attachment; retain history. File intake requires private storage, scanner, processing and persistence approval. | Platform, Security/Privacy, Database Architect, QA |
| WF-03 | FR-104–106, US-046–048 | workspace published query, CandidateOpportunityController, CandidateOpportunities | Search formerly title only with no detail view. Public vacancy information must remain separate from private JD grants. | Add published-only detail and title search. Additional filters and richer search remain incomplete. | Technical Lead, QA |
| WF-04 | FR-032, FR-107, FR-139, US-013 | MatchCalculator, AssessmentInputSnapshot, CandidateJobFitPreview | No trusted candidate JD ownership or explicit shared-JD grant source; no durable private self-assessment record. Publication alone does not authorise access. | Preview service requires explicit authorisation; endpoint denies until a trusted grant source exists. No automatic application. Blocked for separately reviewed persistence and grant design. | Database Architect, Technical Lead, Security/Privacy, QA |
| WF-05 | FR-109–112, US-049/050 | DemoController::submit, attach, workspace, ApplicationLifecycle | Original submission omitted CV choice and attachment fabricated a validated version. | Support optional owned validated CV at submission and later selection; record attachment event. No CV remains awaiting evidence. Existing assessment snapshots are not rewritten. Private persistent drafts remain missing. | Technical Lead, Database Architect, QA |
| WF-06 | FR-100–103, vacancy management | RecruitmentController, VacancyManager, version snapshots | Draft editing, confirmation and publication exist. Permissions are demo actor flags; actual membership revocation races unproven. | Preserve organisation checks and publication validation. Review current membership enforcement before real use. | Technical Lead, Security/Privacy, QA |
| WF-07 | FR-149, recruiter application access, PO-PACK-01 | ApplicationAccess, DemoController::application/evidence, RecruiterDisclosure | Unknown status previously permitted by exclusion logic; cross-tenant access and revoked access require end-to-end verification. | Fail closed on unknown statuses; shortlist only active states. Restricted evidence projection and terminal-state revocation retained. | Security/Privacy, QA |
| WF-08 | FR-113, notifications and interactions | RecruitmentEvents, notifications routes, Notifications | In-app demo events exist; durable delivery, replay and full audit controls unverified. No unrestricted messaging added. | Record CV selection event. Keep notification preferences Should and independent of application state. | Platform, Security/Privacy, QA |
| WF-09 | FR-118–126, US-052, discovery | DiscoveryConsent, recruiter discovery availability, no candidate search route | Consent alone cannot grant access; PO-PACK-09 remains open. | Keep discovery and CV access disabled. Candidate vacancy search remains available. | Product Owner, Security/Privacy |
| WF-10 | FR-138, PO-PACK-03 | individual results and descriptive reports | Comparison priority conflict remains unresolved. | No comparison, ranking or leaderboard added. | Product Owner, Technical Lead |
| WF-11 | FR-108, US-049, private drafts | No persistent draft relation in prototype | Drafts cannot be saved, resumed or deleted; must not count as active or be recruiter-visible. | Separate database design and authorisation required. | Database Architect, Product Owner, QA |
| WF-12 | NFR-001–007, operational safety | private filesystem configuration, local demo middleware | No real upload validation, malware quarantine, production session/CSRF or verified deployment controls. | Keep real data disabled; require dedicated file-processing and authentication implementation and independent review. | Security/Privacy, Platform, Technical Lead |

## Changes and evidence

- `backend/app/Http/Controllers/CandidateOpportunityController.php`, `backend/routes/api.php`, `web/src/CandidateOpportunities.tsx`, `web/src/main.tsx` — connect published vacancy details, title/description search, category filters and optional CV submission; protect private JD assessment. WF-03/04/05.
- `backend/app/Services/CandidateJobFitPreview.php`, `backend/tests/Unit/CandidateJobFitPreviewTest.php` — isolated calculation foundation with explicit JD authorization, owned validated CV and version capture. WF-04. No durable record or live grant source.
- `backend/app/Http/Controllers/DemoController.php`, `web/src/PortalViews.tsx`, `backend/tests/Feature/PrototypeWorkflowTest.php` — select existing CVs, enforce ownership and validation, record attachment event, add negative test cases. WF-05.
- `backend/app/Services/ApplicationAccess.php`, `backend/tests/Unit/ApplicationAccessTest.php`, `backend/app/Http/Controllers/RecruitmentController.php` — deny unknown review states and restrict shortlist mutations. WF-07.
- `backend/app/Services/CvFileInspection.php`, `backend/tests/Unit/CvFileInspectionTest.php` — preliminary PDF/DOCX extension, MIME, content, size and digest checks, with bounded DOCX expansion. WF-02. This service has no upload route and always requires scanning. The caller must supply a configured size limit; no product limit is assumed. It cannot establish file safety or validation eligibility.
- Paths above are relative to `prototype/`. Existing unrelated changes were preserved. No schema or migrations modified by this work.

## Verification and independent review

`npm exec -- tsc --noEmit` passed. `npm test` passed 8 frontend tests. `npm run build` passed TypeScript but Vite failed because Windows Application Control blocked the installed Rollup native module. PHP and PHPUnit were unavailable on the host PATH, so PHP syntax and unit tests were not executed. Feature tests use RefreshDatabase and are not authorised against the existing configuration. No database connections or migrations were run.

Read-only Security/Privacy and QA review challenged the JD permission assumption and confirmed the need for a trusted grant source, durable history, secure file processing and independent runtime evidence. Its outcome is conditional evidence only, with no formal approval. Technical Lead, Database Architect and Platform must independently review proposed boundaries; QA must run the added PHP tests in a separately authorised isolated environment. The external PostgreSQL Round 2 gate remains blocked.

## Prioritised next work

1. Obtain a trusted JD ownership/grant mechanism and approved private assessment persistence design, then wire the preview and durable reports. Do not equate published vacancy visibility with a grant.
2. Establish secure CV intake, scanning, extraction, private delivery and immutable versions; approve necessary database changes separately.
3. Implement production identity, membership and permission enforcement, including revocation races and cross-account tests.
4. Add persistent private drafts and remaining search filters. Resolve PO-PACK-03/06/07/08/09/11/12/13/14/15/16/17 only through their decision owners.
5. Restore an approved build toolchain and PHP runtime; run authorised isolated tests and obtain independent specialist review before proposing closure.

The matching weights remain skills 30%, experience 25%, education 15%, responsibilities 20% and other criteria 10%. No comparison, ranking, discovery, external sharing or production deployment was enabled.
