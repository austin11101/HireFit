# HireFit — Independent Security and Privacy Review: Candidate Experience

## 1. Executive disposition

**Requires substantial security/privacy redesign.** The accepted documentation is a planning baseline. It supports further detailed specification, but does not establish enforceable production controls. The prototype demonstrates selected synthetic ownership and lifecycle checks. It lacks production identity, protected file processing, complete resource-specific delivery controls and independently verified audit and operational safeguards.

No live exposure or breach was established. Demo identity would present a critical impersonation risk if exposed with real data. The findings below rate the documented design and observed prototype behaviour in the intended real-data context. This review grants no implementation, ERD, legal compliance, Security/Privacy or Technical Lead approval.

## 2. Scope and limitations

The Product Owner accepted the candidate documentation on 18 December 2026 for planning. The independent Technical Lead report recommends no implementation authorization and records 19 findings. This review examines that report independently. The target is Laravel 13, PHP 8.5, React, TypeScript and PostgreSQL 18. The existing demo uses a different backend/database stack and is not an approved production design.

Inspection was static. No tests, builds, database operations, penetration tests, infrastructure checks or live data processing were performed. Test names below identify assertions in source, not passing results. Runtime configuration, deployed exposure, provider contracts, actual encryption, authorization races and independent test evidence were unavailable. Proposed safeguards are recommendations for review, not approved permissions, policies or technologies.

## 3. Sources inspected

- Accepted planning artefacts under prototype: [granular catalogue](CANDIDATE-GRANULAR-WORKFLOW-CATALOGUE.md), [CV design](CANDIDATE-CV-UPLOAD-PROCESSING-DESIGN.md), [API gap register](CANDIDATE-API-SERVICE-GAP-REGISTER.md), [responsibility matrix](CANDIDATE-RESPONSIBILITY-MATRIX.md), [security/integrity review](CANDIDATE-SECURITY-PRIVACY-INTEGRITY-REVIEW.md), [test strategy](CANDIDATE-GRANULAR-TEST-STRATEGY.md), [backlog](CANDIDATE-READINESS-BACKLOG.md), [PO decisions](CANDIDATE-PRODUCT-OWNER-DECISIONS.md), [cross-document reconciliation](CANDIDATE-CROSS-DOCUMENT-RECONCILIATION.md), [reconciliation report](CANDIDATE-RECONCILIATION-REPORT.md), [final corrections](CANDIDATE-FINAL-CORRECTION-REPORT.md), [acceptance readiness](CANDIDATE-DOCUMENTATION-ACCEPTANCE-READINESS-REPORT.md), [senior technical review](CANDIDATE-SENIOR-TECHNICAL-REVIEW.md).
- [Independent Technical Lead review](CANDIDATE-TECHNICAL-LEAD-REVIEW.md), Findings register and CWF-01–14.
- [Candidate experience technical baseline](CANDIDATE-EXPERIENCE-TECHNICAL-BASELINE.md) and [workflow QA audit](CANDIDATE-WORKFLOW-QA-AUDIT.md) are supporting evidence.
- [HF-SRS-001 v2.1](../docs/SoftwareRequirementsSpecification.md) §§5.4, 5.6–5.8, FR-108–110, FR-128, FR-139, FR-058 and FR-162. [HF-US-001 v2.2](../docs/User%20StoriesandAcceptanceCriteria.md) US-024, US-046–051, US-056 and US-060–062.
- [HF-DB-002 v1.5](../docs/HF-DB-002%20%E2%80%94%20Physical%20PostgreSQL%20Database%20Schema%20v1.5.md) §§5, 13–19, 25–26, 33–34, logical/physical mapping, [HF-API-001 v2.3](../docs/REST%20API%20Specification.md) §§4–6, 18–20, 30 and [HF-ARCH-001 v2.3](../docs/System%20Architecture%20and%20Infrastructure%20Design.md) §§4, 9–12, 25.
- [Phase 4 approval matrix](../docs/HF-DB-Phase-4-Approval-and-Decision-Matrix.md), [Phase 6B decision report](../docs/HF-DB-Phase-6B-Final-Product-Owner-Decision-Recording-Report.md) §§2.1–2.4, [decision pack](../docs/HF-DB-Phase-5A-Remaining-Product-Owner-Decisions.md) §12, [PO-PACK-01](../docs/system-design/PHASE-9A-PO-PACK-01-DECISION-RECORD.md), [PO-PACK-02](../docs/system-design/PHASE-9A-PO-PACK-02-DECISION-RECORD.md).
- [Matching design](../docs/MatchingEngineTechnicalDesignSpecification.md) §§6, 8–9, [document register](../docs/DOCUMENT-REGISTER.md), [requirements register](../docs/REQUIREMENTS-REGISTER.md). Prototype paths and method-level evidence appear in section 14.
- South African [Protection of Personal Information Act 4 of 2013](https://www.weersa.environment.gov.za/media/documents/popia04of2013_vol581no37067.pdf), particularly sections 8–24 and 72. Statutory references identify review questions for qualified counsel, not legal conclusions.

## 4. Threat model and trust boundaries

Assets include identity and session credentials, private drafts, profile fields, CV bytes and versions, evidence, vacancy versions, applications, assessments and challenges, sharing grants, notices and audit records. Availability matters for time-sensitive applications and offers. Integrity matters for reproducible, attributable decisions.

| Actor or boundary | Entry point and threat | Control assumption to verify |
|---|---|---|
| Anonymous visitor | Registration, login, recovery, public vacancies, oversized requests and enumeration | Server validates and throttles public entry points; public projections contain published data only |
| Candidate | Profile, file, draft and application identifiers; substitution of another candidate's IDs | Identity comes from verified session; ownership checked for every nested resource |
| Recruiter | Application inbox, evidence, downloads, assessment commands; cross-tenant IDOR or stale access | Current membership, capability, application relationship and lifecycle checked for each purpose |
| Organisation administrator | Membership and capability changes; self-escalation or unauthorized first-owner claim | Delegation and onboarding policy remain open; no implicit broad candidate access |
| Limited organisation member | Notifications, nested evidence and guessed IDs bypass review capability | Membership alone grants no review or CV access |
| Platform support/administrator | Audit, retention and support tools used for ordinary recruitment | Separate purpose-bound access, privileged accountability and independent review |
| Worker | Queued IDs, retries, callbacks and stale permissions; duplicate or stale writes | Authenticated service identity, immutable input binding and publication-time checks |
| External processor | CV/OCR extraction, logs and callbacks; leakage, malicious output or cross-border processing | No provider approved here; contract, data flow and security review precede disclosure |
| Stolen credential or file link | Replay of token, session or URL after suspension or revocation | Limited lifetime and current authorization; possession alone must not confer indefinite access |

STRIDE informs the analysis. Spoofing concerns identity and service credentials. Tampering concerns file bytes, source versions, scoring inputs and audit events. Repudiation concerns missing actor and outcome records. Disclosure concerns nested payloads, storage, logs and notifications. Denial of service concerns parsing, login and queue exhaustion. Elevation concerns tenant boundaries, delegation and privileged history access. Privacy risks also arise from excessive collection, repurposing and retention even when access is technically authorized.

The browser, API, persistence, object storage, queue/worker and any external processor are distinct trust boundaries. Client validation, opaque IDs and hidden UI controls are not authorization. No assumed network perimeter, trusted file, provider or secure production deployment was verified.

## 5. Authentication and account security

CWF-01 and HF-API-001 §§4–6, 30 describe intentions. DemoIdentity::handle checks a configuration flag and looks up the SHA-256 hash of a bearer token. The UI exposes demo personas and compose explicitly enables demo mode. The disabled-mode test is a useful narrow assertion. It establishes no production login, email verification, recovery, MFA, token expiry or revocation.

An accidental deployment of the demo configuration with real records could permit impersonation. Production deployment needs a reviewed separation from demo routes, identities and seed credentials, plus deployment checks that reject unsafe configuration. Registration and resend need abuse controls, duplicate-account handling and verification proofs with bounded, single-use validity. Login and recovery need generic responses, throttling and monitoring without disclosing account existence. Rotate session identifiers on authentication or privilege change, protect cookies and request forgery boundaries if cookie sessions are used, and specify session expiry, logout, stolen-token response and suspension/deactivation propagation. Avoid credentials in browser logs or persistent client storage. Security must validate support access and privilege elevation independently.

PO-PACK-14 leaves MFA cohorts, recovery and lockout policy open. The review does not select them. A security design must distinguish agreed baseline safeguards from policy-dependent choices.

## 6. Authorization and tenant isolation

The approved identity and candidate profile are distinct. Organisation membership and permissions constrain access and do not authorize all candidate information. PO-PACK-06/07/08 leave registration, initial ownership and capability policy open. The following checks identify required enforcement, without defining new permissions.

| Resource | Enforcement concern |
|---|---|
| Profile and structured evidence | Candidate ownership for edits and reads; only explicitly authorized projections for other purposes |
| CV library and each version | Owner or independently authorized application-scoped access; verify version ownership and current eligibility |
| Private drafts | Candidate-only queries and writes; never include in recruiter inboxes, counts or notifications |
| Submitted application and history | Current organisation membership, permitted capability, application/vacancy scope and lifecycle; enforce candidate ownership separately |
| Assessment result and evidence | Separate candidate summary and recruiter application-scoped projections; nested evidence must belong to the pinned input and authorized application |
| Sharing grant | Scope, recipient, purpose and current validity independently checked; no implied CV access or discovery |
| Notifications | Recipient ownership plus current authorization for any referenced resource on listing, reading and navigation |
| Audit and retained records | Separately authorized purpose-bound access; retained history cannot support new assessment or recruitment |
| File delivery and issued links | Reauthorize the exact version and purpose at delivery; test expiry and revocation behaviour for issued links |

DemoController::application checks candidate ownership or recruiter organisation and review capability, excluding selected terminal states. This is evidence of a scoped demo guard, not exhaustive policy coverage. Nested references, storage delivery, direct endpoints, revocation during transactions and worker publication require separate enforcement. Database constraints and tenant isolation controls need independent validation; do not assume a join or an application-level filter proves isolation. Recheck active membership after changes and at sensitive write/publication boundaries. Do not trust tenant IDs supplied by clients.

## 7. CV and document security

C03-06–17, C03-22–23 and C03-30–34 and the CV design describe a proposed flow. The demo attach path creates a synthetic validated version without receiving or scanning real file bytes. It cannot demonstrate safe uploads. An unvalidated file must remain ineligible for assessment and inaccessible to recruiters.

Require authenticated ownership and request/streaming limits before storage. Check permitted extensions, declared MIME and actual file signatures with format-aware validation. Bound size, page count, nesting, decompression, CPU and memory; reject malformed or unsupported files. Do not unpack arbitrary archives. Use server-generated names and private locations, never user-controlled paths. Quarantine until a digest-bound scan and validation verdict is available. Unknown, failed or unavailable scanning remains ineligible. Parse only the exact clean version in a restricted process with no unnecessary network or storage access. Treat parser output and embedded instructions as untrusted data.

Bind ownership, digest, immutable object version, scan verdict and extraction attempt. Deduplicate safely without revealing whether another candidate uploaded the same content. Protect storage and transport, restrict service credentials and prevent public bucket access. Reconcile temporary/orphaned objects after failed writes; deletion and holds depend on PO-PACK-13. Reject stale callbacks and never overwrite reviewed data with a delayed extraction.

Authorize downloads independently of upload, association and assessment. A signed URL may remain usable until expiry after revocation; assess a revocable delivery path and short validity against the required immediate boundary. A previously downloaded copy cannot be recalled. No external OCR or AI provider is selected. Review data minimization, operator terms, location, training/retention settings, callback authentication and deletion before any transfer.

## 8. Assessment confidentiality and integrity

FR-139 and PO-PACK-02 require a validated CV before assessment, not before submission. Distinguish CV library versions, application associations and assessment input. Capture the exact CV, vacancy and requirement versions, evidence, scoring configuration, engine identity and time as a consistent immutable input bundle. Preserve previous results and challenge/correction lineage. Later edits or uploads must not silently replace historical inputs. The selection of an applicable requirement version after an intervening edit remains a separate clarification.

DemoController::assess snapshots current requirements, evidence and configuration and checks a validated CV pointer. The inspected path does not establish a separate engine build identity or a complete commit-time authorization check. Require ownership and eligibility checks on exact inputs, consistent version selection, authorized reruns and revalidation before publication. Handle concurrent edits and retries without mixing versions or duplicating results.

Retain the approved weights of skills 30%, experience 25%, education 15%, responsibilities 20% and other 10%. Missing evidence remains uncertainty, not proof of absent experience. Individual assessment does not authorize comparison or automated ranking. PO-PACK-03 remains paused. Privacy and the appropriate policy owners must review fairness, explainability and any applicable automated-decision obligations; this review establishes no new policy.

Malicious CV or JD text can contain instructions aimed at an extraction model or scoring pipeline. The current regex extraction is not evidence of AI safety. Any future AI-assisted path needs isolation of document content from instructions, constrained structured outputs, source validation, no authority to change permissions or scores, and review of provider leakage. No external model is approved.

## 9. Withdrawal, rejection and revocation

DB2-OD-009 immediately revokes ordinary recruiter review after withdrawal. Preserve immutable history with separate purpose-bound retention/compliance access and no recruitment reuse. Independent sharing grants are not automatically revoked. CV delivery requires its own authorization. Final rejection ends ordinary review; PO-PACK-01 separately ends ordinary assessment/evidence viewing and downloading. Cancellation access remains open under PO-PACK-11. Vacancy closure alone does not revoke access to active-review applications. Candidate summary access after withdrawal remains conditional under PO-PACK-10.

| Event | Required consequence and evidence |
|---|---|
| Withdrawal | Deny new ordinary review reads and writes immediately; preserve history; independently test sharing grants and CV delivery |
| Final rejection | Deny ordinary review and assessment/evidence access, including direct download and notification links |
| Cancellation | Do not infer a policy from demo denial; keep access policy open for PO decision |
| Vacancy closure | Preserve authorized active-review access unless another event revokes it |
| Membership or capability removal | Deny subsequent sensitive requests, pending publication and notification navigation |
| Retention or legal access | Require separately authorized purpose; prevent recruitment queries and reassessment from reusing retained records |

Existing browser sessions must reauthorize each request. Prevent shared caches from storing sensitive responses and clear local views on identity or permission changes. Client clearing is supplementary because copies already seen cannot be erased. Test signed links, prefetch, downloaded files, pending notices, queued jobs, retries and already-started work. Recheck before releasing output; discard or quarantine stale results. Define the race boundary and test it under concurrent revocation. Never promise recall of downloaded material.

## 10. POPIA and privacy assessment

The following are review issues, not certification. Applicability and lawful processing grounds require qualified Privacy/legal review.

| Topic | Documented or proposed control | Gap or decision |
|---|---|---|
| Lawfulness and purpose, sections 8–11 and 13 | Separate profile, application, assessment and sharing purposes | Determine accountable parties, lawful grounds and notices for each purpose; consent is not a universal basis |
| Further processing and quality, sections 15–16 | Versioned evidence, separate purposes and correction history | Validate provenance, correction workflow and prevention of incompatible reuse |
| Minimality and openness, sections 10, 17–18 | Proposed scoped projections and consent preference | Confirm field necessity, notices, recipients and transparent processing explanations |
| Safeguards and operators, sections 19–21 | Proposed access control, quarantine and restricted worker processing | Verify operational safeguards and written operator arrangements where applicable |
| Compromises, section 22 | Audit and incident planning proposed | Establish escalation, evidence preservation and notification assessment with Privacy and Operations |
| Participation, sections 23–24 | Candidate correction and challenge planning | Specify verified access/correction requests, response ownership and propagation without rewriting history |
| Retention, section 14 | Purpose-bound history is distinct from ordinary access | PO-PACK-13 leaves retention, holds, deletion and backup handling open; no duration is selected |
| Cross-border transfers, section 72 | No provider or location selected | Assess proposed transfers, subprocessors and safeguards before disclosure |

Assess section 71 where automated decisions may have legal or substantial effects. Do not assume the matching score is exempt or authorize ranking. Special personal information, if collected, requires separate analysis. No legal basis, consent text, retention duration or operator arrangement is approved by this review.

## 11. Data minimisation and disclosure

Use purpose-specific server projections for profile, CV metadata, application review and assessment results. Validate values as well as keys. RecruiterDisclosure::evidence and ::result reduce selected fields, but reference strings and labels can still contain sensitive text. Verify every reference against the authorized pinned resource; prefer bounded references and separately authorized detail retrieval. Do not expose internal deliberations or unrelated candidates' evidence. Candidate explanations need a distinct allowlist.

The broad demo workspace and frontend state are unsuitable as proof of least disclosure. Review nested serialization, pagination, search indexes, caches, browser storage, analytics, notification previews, logs and exception responses. Return safe error envelopes with correlation IDs and no traces or document content. Exports and external sharing remain open under PO-PACK-12; FR-058 download is Should Have. Do not infer a general export right from in-platform viewing.

## 12. Auditability and accountability

Record material authentication and recovery events, profile access and changes, CV upload/processing/correction/download, submission and withdrawal, recruiter review, assessment creation and viewing, sharing grants, privileged/retention access, denied operations and sensitive worker actions. Use actor or service identity, purpose, resource reference, action, outcome, timestamp and correlation ID. Apply proportionality to access-event volume and protect against log injection.

RecruitmentEvents::record records selected state events and notifications. It does not establish complete access, failure, file or privileged audit coverage. Review append-only integrity, restricted access, tamper detection, clock consistency and durable delivery of audit events. Exclude tokens, passwords, file contents and sensitive free text. Audit retention and access remain separately governed under PO-PACK-13.

## 13. Infrastructure and operational security

The demo compose configuration uses fixed local credentials, demo identity, synchronous queue and local port bindings. Docker startup performs demo database setup. These are synthetic conveniences. They do not demonstrate production isolation or deployment controls.

Platform Operations must provide evidence for secret injection and rotation, encrypted transport and storage, restricted database and object-store identities, separate worker credentials, queue access and authenticated job payloads, network egress restrictions, encrypted backups and restricted restores. Verify environment separation, deployment policy checks, dependency and image vulnerability management, patch ownership, monitoring and alert routing, incident playbooks, capacity limits and recovery exercises. Review dependency compatibility against the target stack. No vendor, hosting location or service target is selected.

## 14. Prototype security evidence

All observations are static. Paths are relative to prototype. Test assertions are not execution results.

| Path and symbol | Observed behaviour and limit | Production control |
|---|---|---|
| backend/app/Http/Middleware/DemoIdentity.php, handle | Flag and bearer hash lookup; no production session lifecycle. Safe only with synthetic isolated identities | Separate demo deployment; verified revocable identity and abuse controls |
| backend/app/Http/Controllers/DemoController.php, application, workspace | Candidate/organisation checks; workspace filters selected terminal states and returns broad data. ExpireOffers can run on read. No exhaustive authorization proof | Resource-specific policy, read-only queries, current permission and limited projections |
| Same file, submit, attach | Vacancy/actor locking; submit has no pinned vacancy snapshot, attaches synthetic validated CV and mutates pointer | Immutable submission context, explicit association history, scoped replay and genuine file validation |
| Same file, assess, transition, reconsider | Snapshot and lifecycle checks in selected paths; current input selection and concurrency remain incomplete | Version-bound inputs, authorized commit, immutable history and reasoned reconsideration |
| backend/app/Http/Controllers/RecruitmentController.php, notifications, readNotification, updateConsent, extract | Some recipient checks; preference event is not a grant; extraction uses regex. No provider or complete worker proof | Reauthorize notification destinations; separate consent and access; validate untrusted extraction |
| backend/app/Services/RecruiterDisclosure.php, evidence, result, references | Filters selected keys and string references; arbitrary string content is not ownership validation | Validate reference ownership, value safety and role-specific disclosure |
| backend/app/Services/RecruitmentEvents.php, record; backend/app/Services/ExpireOffers.php, run | Records selected events; expiry affects lifecycle. Does not prove complete audit or durable delivery | Transactional events, scoped access audit, controlled idempotent expiry |
| backend/app/Services/MatchCalculator.php, calculate; EvidenceMetrics | Fixed category weights and evidence metrics in synthetic calculation | Independent reference tests, input provenance and authorized invocation |
| web/src/DiscoveryConsent.tsx, component; web/src/main.tsx, workspace and persona selection; web/src/api.ts, request helper | Consent error can leave loading visible; broad workspace and demo tokens. No proof of safe cache or production session | Reset views on identity change, safe errors, minimal payloads and session handling |
| compose.yaml; backend/Dockerfile; backend/composer.lock | Demo enabled in compose; Laravel 12, PHP 8.4 and PostgreSQL 17 differ from target. Fixed local credentials and startup seeding | Isolated demo only, target-stack compatibility and deployment safeguards |

Source assertions in backend/tests/Feature/PrototypeWorkflowTest.php include scoped access, disabled demo, no-CV submission, version pinning and withdrawal/rejection. RecruiterDisclosureTest.php covers nested filters and revoked review capability. RecruitmentWorkflowsTest.php covers tenant boundaries, expiry and reconsideration. MatchCalculatorTest.php includes a weighted reference example. web/tests/format.test.mjs and recruiterLogic.test.mjs cover local logic. None proves production authentication, file scanning, concurrency, infrastructure or independent security testing.

## 15. Independent assessment of Technical Lead findings

The classifications below concern Security/Privacy confirmation. A technical finding may remain valid outside this review's remit. Severity is assessed separately in section 16.

| Finding | Classification | Reason and dependency |
|---|---|---|
| CTL-01 | Security/Privacy confirmed | Demo impersonation risk if exposed; Security and QA validate production identity |
| CTL-02 | Security/Privacy confirmed | No real file quarantine or safe delivery evidence; Operations and QA needed |
| CTL-03 | Security/Privacy confirmed | Mutable associations and missing snapshot undermine provenance; TL and QA |
| CTL-04 | Security/Privacy confirmed | Mixed inputs and incomplete engine identity threaten integrity; TL, QA and PO only for unresolved version policy |
| CTL-05 | Partially confirmed | Concurrency and replay can corrupt records; distinct technical correctness issue, parallel QA evidence absent |
| CTL-06 | Security/Privacy confirmed | Current guards do not prove delivery-time revocation; PO-PACK-11 remains open |
| CTL-07 | Security/Privacy confirmed | Projection and challenge gaps; validate role-specific disclosure and independent QA |
| CTL-08 | Security/Privacy confirmed | Synchronous demo queue and unproven retries risk stale publication; Operations and QA |
| CTL-09 | Partially confirmed | Contract completeness primarily technical; authorization and safe error contracts have privacy impact |
| CTL-10 | Partially confirmed | Ownership/version conflict risk is relevant; editing semantics require TL evidence |
| CTL-11 | Partially confirmed | Unconfirmed extraction and publication boundaries matter; pagination primarily technical |
| CTL-12 | Security/Privacy confirmed | Notification content and reauthorization require evidence; channel policy remains open |
| CTL-13 | Partially confirmed | Stale views and failure handling matter; accessibility acceptance belongs to QA |
| CTL-14 | Security/Privacy confirmed | Retention and audit evidence missing; Privacy/legal and Operations required |
| CTL-15 | Requires additional evidence | QA and Operations must supply independent target-stack and recovery results |
| CTL-16 | Partially confirmed | Deployment isolation is security relevant; stack compatibility belongs to TL and Operations |
| CTL-17 | Security/Privacy confirmed | Unsafe or stale CV eligibility can invalidate provenance; TL and Security, PO only for unresolved policy |
| CTL-18 | Outside Security/Privacy scope | Reference delegation is chiefly documentation hygiene unless duplicate writes occur |
| CTL-19 | Security/Privacy confirmed | Future-only discovery and paused ranking must remain unavailable; PO controls scope |

No Technical Lead finding is accepted or closed by this assessment.

## 16. Security and Privacy findings register

All findings remain open for independent review. Severity reflects plausible real-data impact and evidence available. No production compromise was observed. The block level indicates the earliest affected gate, not an approval of other work.

### SP-01 — Demo identity deployment boundary

- Severity and scope — High. C01-08–12, C13-06; CTL-01, CTL-16. Catalogue CWF-01; HF-ARCH-001 §9; DemoIdentity::handle and compose.yaml.
- Evidence and threat — Demo tokens select seeded actors when enabled. A deployment carrying this mode and real data could permit impersonation. No live exposure was established.
- Impact and mitigation — Candidate or recruiter compromise. Separate demo identity and seed data from real deployments, enforce deployment checks, and specify secure session, recovery, revocation and abuse controls.
- Owner and gate — Security and TL with Platform Operations. Blocks identity implementation and real-data production.
- Verification — Negative deployment checks, disabled demo route tests, session fixation, expiry, recovery replay, throttling and suspension tests on the target stack.

### SP-02 — Incomplete resource and revocation enforcement

- Severity and scope — High. C03-30, C10-14, C13-06–10; CTL-06. HF-DB-002 §§33–34; HF-API-001 §30; DemoController::application.
- Evidence and threat — Selected application guards exist, but separate file, evidence, retained-history and delivery checks are unproven. A stale session, nested ID or issued link could bypass revocation.
- Impact and mitigation — Cross-candidate or cross-organisation disclosure. Enforce current purpose-specific authorization at each resource and delivery boundary; preserve independent grants and unresolved cancellation policy.
- Owner and gate — Security and TL. Blocks sensitive access implementation and production.
- Verification — Two-candidate and two-tenant negative tests, revoked membership, withdrawal/rejection races, nested IDs, direct links and cache tests.

### SP-03 — Untrusted CV processing

- Severity and scope — High. C03-06–17, 22–23, 30–34; CTL-02, CTL-08, CTL-17. CV design End-to-end flow and Version integrity; DemoController::attach.
- Evidence and threat — Synthetic validation bypasses real bytes, quarantine, scanning and parser isolation. Malformed or substituted content could reach processing or disclosure.
- Impact and mitigation — Malware, resource exhaustion, data exposure or false eligibility. Bind clean verdicts to immutable digests, isolate parsing, limit resources and fail closed on unknown results.
- Owner and gate — Security, TL and Operations. Blocks real-file implementation and production.
- Verification — Synthetic malformed and oversized files, scan failure, digest mismatch, path traversal, parser isolation and revoked delivery tests.

### SP-04 — Mutable or incomplete assessment provenance

- Severity and scope — High. C09-11–13, C11-01–03, 12–18; CTL-03, CTL-04, CTL-17. HF-DB-002 §§19, 34; HF-API-001 §30; DemoController::submit, attach, assess.
- Evidence and threat — Submission snapshot and association history are incomplete; assessment reads current requirements without a distinct engine build identity. Edits or substitution could change the attributed inputs.
- Impact and mitigation — Unreproducible or misattributed decisions. Pin immutable submission and assessment contexts separately, validate ownership and eligibility, record engine/configuration identity and preserve correction lineage.
- Owner and gate — TL and Security; PO only for unresolved requirement-version selection. Blocks assessment implementation.
- Verification — Concurrent edits, CV replacement, invalid version references, deterministic replay and challenge-history tests.

### SP-05 — Stale worker publication and duplicate effects

- Severity and scope — High. C03-13–16, 31–33, C11-02–03, C12-08–09; CTL-08. CV design Transaction and recovery decisions; compose.yaml; HF-ARCH-001 §§9–12.
- Evidence and threat — Sync demo queue and proposed handoffs do not prove durable, idempotent recovery. A retry after revocation could publish stale sensitive output.
- Impact and mitigation — Unauthorized publication, inconsistent records and availability loss. Bind jobs to immutable inputs, use durable handoff and bounded retries, recheck authority at commit and reconcile orphaned effects.
- Owner and gate — TL and Operations with Security review. Blocks worker implementation and production.
- Verification — Crash between storage and commit, repeated delivery, revoked actor during processing and delayed callback tests.

### SP-06 — Sensitive data in projections

- Severity and scope — High. C11-04–19, C12-05–07, C13-06–08; CTL-07, CTL-12. HF-API-001 §§18–20, 30; RecruiterDisclosure::result, evidence and references; DemoController::workspace.
- Evidence and threat — Field filtering leaves free-form references and labels; broad workspace responses lack a proven purpose-specific contract. Nested content could reveal unrelated or confidential data.
- Impact and mitigation — Unauthorized disclosure and privacy harm. Define separate server projections, verify referenced ownership, minimize preview content and bound untrusted text.
- Owner and gate — Privacy, Security and TL. Blocks assessment/disclosure implementation.
- Verification — Seed unrelated references, sensitive strings and malicious content; inspect full payloads, errors, notices and browser state.

### SP-07 — Retention, operators and data-subject rights

- Severity and scope — High. C03-34, C10-05, C11-18, C13-10–11; CTL-14. PO-PACK-13; HF-DB-002 §17; candidate security/integrity review Audit/Retention.
- Evidence and threat — No approved record-specific retention, hold, backup or operator arrangements. Indefinite storage or premature deletion could violate purpose or destroy evidence.
- Impact and mitigation — Privacy and accountability harm. Obtain qualified review of purposes, lawful processing, access/correction, holds, deletion and restore handling before real data. Review any external transfer separately.
- Owner and gate — Product Owner and qualified Privacy/legal, with Operations. Blocks real-data production; policy-dependent detail remains open.
- Verification — Approved policy and data-flow inventory, tested deletion/hold and backup restore controls, operator evidence and rights-request exercises.

### SP-08 — Audit coverage and integrity

- Severity and scope — Medium. C01-17, C03-30, C10-11, C11-17–18, C13-10; CTL-14. RecruitmentEvents::record; HF-DB-002 §17; catalogue CWF-13.
- Evidence and threat — Selected events exist without demonstrated access, denial, privileged or file audit coverage. Sensitive activity may be untraceable.
- Impact and mitigation — Weak accountability and incident investigation. Specify purpose-bound event fields, integrity safeguards, access restrictions and redaction.
- Owner and gate — Security and Operations with TL. Blocks audit acceptance and real-data production.
- Verification — Event coverage, tamper detection, restricted access and secret-redaction evidence.

### SP-09 — Stale client state and unsafe failure display

- Severity and scope — Medium. C01-11–12, C02-16, C10-05, C13-02; CTL-13. web/src/DiscoveryConsent.tsx and web/src/main.tsx; HF-API-001 §§18–20.
- Evidence and threat — Consent fetch failure can leave loading visible; broad workspace state creates stale-display risk on identity change. Browser storage and cache policy are unverified.
- Impact and mitigation — Residual display or misleading consent status. Clear sensitive state on identity change, use reviewed cache controls and provide accessible failure/retry states.
- Owner and gate — Frontend TL and QA with Security review. Blocks UI acceptance.
- Verification — Logout, switch-user, revoke, back navigation and failed-fetch tests, including assistive technology.

### SP-10 — Operational isolation and recovery evidence

- Severity and scope — Medium. C03-13, C12-09 and all deployment paths; CTL-15, CTL-16. HF-ARCH-001 §25; compose.yaml, Dockerfile and composer.lock.
- Evidence and threat — Target stack, production secrets, backup restore, alerting and patch processes lack independent operational evidence.
- Impact and mitigation — Exposure or service loss under failure. Require environment separation, least privilege, dependency review, monitoring, restore and incident exercises.
- Owner and gate — Platform Operations and TL. Blocks production acceptance.
- Verification — Target-stack compatibility, secret rotation, network/storage access checks, recovery exercise and incident alert evidence.

**Totals** — Critical 0, High 7, Medium 3, Low 0, Informational 0. High risks cover demo identity, authorization, files, provenance, workers, disclosure and privacy lifecycle. No finding is marked resolved.

## 17. Product Owner decisions required

Preserve PO-PACK-01 and 02 approved outcomes and the approved withdrawal rule. PO-PACK-03 remains paused on FR-138/US-056 comparison. PO-PACK-04/05 are settled in the baseline. PO-PACK-06/07/08 remain open for recruiter onboarding, organisation ownership and capabilities. PO-PACK-09 discovery remains open and disabled; consent alone grants no access. PO-PACK-10 is conditional on account/retention policy. PO-PACK-11 cancellation access, 12 export/sharing, 13 retention/holds/backups, 14 authentication policy, 15 taxonomy governance, 16 channels/service targets and 17 monetisation remain open. FR-162 preferences remain Should Have. No new decisions are recorded.

## 18. Legal and Privacy decisions required

Qualified reviewers should determine responsible-party/operator roles, lawful grounds and notices, candidate rights handling, sensitive information safeguards, transfer conditions, retention triggers, holds and backup expiry. Review automated-decision applicability and disclosure of scoring. Establish security-compromise assessment and notification ownership. These questions require legal and policy decisions before real-data use.

## 19. Technical Lead dependencies

Specify resource authorization and purpose boundaries, immutable submission and assessment contexts, version-bound file processing, concurrency and replay, safe response contracts and worker publication checks. Separate technical enforcement from unresolved policy. Validate the proposed physical schema and database constraints separately; the 46-table working inventory and ERD remain unapproved. No schema change is made here.

## 20. QA validation requirements

Independently test cross-tenant and cross-candidate IDs, privilege escalation, revoked sessions and memberships, direct and expired links, withdrawal/rejection races, independent grants, and conditional cancellation access once decided. Exercise unsafe files, partial scans, duplicate jobs, retry after crash, stale CVs, concurrent submissions and version changes. Inspect all projections and logs for seeded sensitive content. Test challenge lineage, fixed score reference cases, missing evidence, disabled ranking and accessible error states. Use isolated synthetic fixtures on the target stack; obtain results before acceptance.

## 21. Platform Operations dependencies

Provide evidence of secure deployment gates, secret rotation, network and storage isolation, encryption, worker identity and queue controls. Demonstrate monitored failure recovery, restricted restore access, backup lifecycle, dependency patching and incident response. Privacy must review any external processing before data leaves the approved boundary. Agree service targets through PO-PACK-16 without assuming values.

## 22. Recommended remediation sequence

1. Specify identity and resource authorization boundaries, including lifecycle revocation and demo isolation.
2. Define safe CV intake, immutable provenance, consistent assessment inputs and version-bound worker handoffs.
3. Define role-specific projections, audit events and revocable delivery; resolve policy-dependent branches with their owners.
4. Obtain Privacy/legal and Operations evidence for real-data processing, retention and recovery.
5. Have QA independently validate target-stack positive, negative, race and failure cases. Return findings to Security and the Technical Lead for separate decisions.

## 23. Overall readiness

**Requires substantial security/privacy redesign.** Detailed specification can proceed for bounded areas without granting implementation authorization.

| Workflow | Readiness |
|---|---|
| CWF-01 identity | Detailed contract planning only; production blocked by identity and PO-PACK-14 decisions |
| CWF-02 profile | Owner-scoped specification can proceed; visibility remains gated |
| CWF-03 CV lifecycle | Design requires substantial file-security and recovery evidence |
| CWF-04 professional evidence | Version and ownership specification can proceed; no invented evidence |
| CWF-05 personal JD | Owner-scoped version contract can proceed; validate source integrity |
| CWF-06 JD processing | Constrained extraction specification can proceed; external processing gated |
| CWF-07 vacancy browsing | Published-only projection can be specified; discovery remains separate |
| CWF-08 private draft | Owner-only design can proceed; enforce isolation and stale-write handling |
| CWF-09 submission | Specify immutable context and concurrency; CV optional at submission |
| CWF-10 application history | Specify lifecycle revocation; cancellation policy remains open |
| CWF-11 assessment | Block implementation pending provenance, disclosure and authorization controls |
| CWF-12 notifications | Specify minimal in-app events; channels and preferences remain gated |
| CWF-13 access and consent | Substantial enforcement and privacy review required; consent is no grant |
| CWF-14 future invitations | Policy review only; no live invitations or automatic applications |

Formal Product Owner, Technical Lead, Security/Privacy, QA and Platform Operations decisions remain with their respective owners. Documentation acceptance grants no implementation, ERD or legal approval.

## 24. Repository safety record

Entry and exit branch were main, with HEAD 9198c8b04e190ddfdd4e53458ec2b5c22ea98c41. The index was empty at both checks. The 12 modified tracked paths and 43 untracked paths below were present on entry and remain unchanged. SHA-256 comparison of all 55 files found no changes. Exit status adds only this report as untracked. Ignored files were outside the comparison.

Read-only Git status at entry, also present at exit

```text
 M docs/DOCUMENT-REGISTER.md
 M docs/MatchingEngineTechnicalDesignSpecification.md
 M prototype/backend/app/Http/Controllers/DemoController.php
 M prototype/backend/database/seeders/DemoSeeder.php
 M prototype/backend/database/seeders/DemoShowcaseSeeder.php
 M prototype/backend/routes/api.php
 M prototype/backend/routes/console.php
 M prototype/backend/tests/Feature/PrototypeWorkflowTest.php
 M prototype/web/src/PortalViews.tsx
 M prototype/web/src/main.tsx
 M prototype/web/src/style.css
 M prototype/web/src/types.ts
?? docs/MATCH-SCORING-CALIBRATION-AND-VALIDATION.md
?? docs/MATCH-SCORING-RESEARCH-AND-DESIGN.md
?? docs/PROTOTYPE-BUILD-READINESS-ASSESSMENT.md
?? docs/system-design/diagrams/source/__pycache__/render_diagrams.cpython-313.pyc
?? prototype/CANDIDATE-API-SERVICE-GAP-REGISTER.md
?? prototype/CANDIDATE-CROSS-DOCUMENT-RECONCILIATION.md
?? prototype/CANDIDATE-CV-UPLOAD-PROCESSING-DESIGN.md
?? prototype/CANDIDATE-DOCUMENTATION-ACCEPTANCE-READINESS-REPORT.md
?? prototype/CANDIDATE-EXPERIENCE-TECHNICAL-BASELINE.md
?? prototype/CANDIDATE-FINAL-CORRECTION-REPORT.md
?? prototype/CANDIDATE-GRANULAR-TEST-STRATEGY.md
?? prototype/CANDIDATE-GRANULAR-WORKFLOW-CATALOGUE.md
?? prototype/CANDIDATE-PRODUCT-OWNER-DECISIONS.md
?? prototype/CANDIDATE-READINESS-BACKLOG.md
?? prototype/CANDIDATE-RECONCILIATION-REPORT.md
?? prototype/CANDIDATE-RESPONSIBILITY-MATRIX.md
?? prototype/CANDIDATE-SECURITY-PRIVACY-INTEGRITY-REVIEW.md
?? prototype/CANDIDATE-SENIOR-TECHNICAL-REVIEW.md
?? prototype/CANDIDATE-TECHNICAL-LEAD-REVIEW.md
?? prototype/CANDIDATE-WORKFLOW-QA-AUDIT.md
?? prototype/RECRUITER-EXPERIENCE-IMPLEMENTATION.md
?? prototype/RECRUITER-OUTSTANDING-API-REQUIREMENTS.md
?? prototype/RECRUITER-PO-DECISION-BRIEFS.md
?? prototype/RECRUITER-SECURITY-PRIVACY-GAPS.md
?? prototype/RECRUITER-TEST-ACCEPTANCE.md
?? prototype/RECRUITER-USER-STORY-VALIDATION.md
?? prototype/RECRUITER-WORKFLOW-GAP-ANALYSIS.md
?? prototype/RECRUITER-WORKFLOW-IMPLEMENTATION-REPORT.md
?? prototype/RECRUITER-WORKFLOW-TRACEABILITY.md
?? prototype/backend/app/Http/Controllers/RecruitmentController.php
?? prototype/backend/app/Services/ExpireOffers.php
?? prototype/backend/app/Services/RecruiterDisclosure.php
?? prototype/backend/app/Services/RecruitmentEvents.php
?? prototype/backend/database/migrations/2026_12_18_000001_extend_prototype_recruitment_workflows.php
?? prototype/backend/tests/Feature/RecruiterDisclosureTest.php
?? prototype/backend/tests/Feature/RecruitmentWorkflowsTest.php
?? prototype/web/src/DiscoveryConsent.tsx
?? prototype/web/src/Notifications.tsx
?? prototype/web/src/Reconsiderations.tsx
?? prototype/web/src/RecruiterViews.tsx
?? prototype/web/src/VacancyManager.tsx
?? prototype/web/src/recruiterLogic.ts
?? prototype/web/tests/recruiterLogic.test.mjs
```

No staging, commit, amendment, push or other Git mutation occurred. No code, configuration, tests, database or schema was changed.
