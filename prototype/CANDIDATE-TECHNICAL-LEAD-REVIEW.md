# Candidate experience — independent Technical Lead review

## Executive disposition

**Not ready for implementation authorization.** The accepted planning baseline supports parallel detailed specification of bounded work. The application, CV, assessment, authorization and worker contracts need further design and independent review before implementation. No critical finding of an exposed production system was established by this static review. Demo credentials would be a critical deployment risk if enabled with real data. The High findings below block the corresponding implementation or acceptance gates.

This is an independent engineering recommendation, with no Product Owner, Security/Privacy, QA, Platform Operations or ERD approval. The Product Owner's 18 December documentation acceptance covers planning only. No application tests, builds or database operations were run.

## Scope and evidence

Reviewed the thirteen accepted files listed in the assignment under `prototype/CANDIDATE-*`, including the reconciliation and acceptance reports. The catalogue, API register, responsibility matrix, test strategy and backlog each contain the same 201 operation IDs. Their row-level inputs, actions, permissions and failure hints are planning descriptions. They do not define executable contracts. The earlier technical baseline and QA audit are supporting evidence with different workflow numbering. See the operation assessment below.

Authoritative requirements [HF-SRS-001 v2.1](../docs/SoftwareRequirementsSpecification.md) §§5.4, 5.6–5.8, FR-108–110, FR-128, FR-139, FR-058, FR-162 and [HF-US-001 v2.2](../docs/User%20StoriesandAcceptanceCriteria.md) US-024, US-046–051, US-056, US-060–062. Reviewed the [Phase 4 matrix](../docs/HF-DB-Phase-4-Approval-and-Decision-Matrix.md), [Phase 6B](../docs/HF-DB-Phase-6B-Final-Product-Owner-Decision-Recording-Report.md) §§2.1–2.4, [PO decision register](CANDIDATE-PRODUCT-OWNER-DECISIONS.md), [PO-PACK-01](../docs/system-design/PHASE-9A-PO-PACK-01-DECISION-RECORD.md), [PO-PACK-02](../docs/system-design/PHASE-9A-PO-PACK-02-DECISION-RECORD.md) and [decision pack](../docs/HF-DB-Phase-5A-Remaining-Product-Owner-Decisions.md) §12.

Working references include [HF-DB-002 v1.5](../docs/HF-DB-002%20%E2%80%94%20Physical%20PostgreSQL%20Database%20Schema%20v1.5.md) §§5, 13–15, 19, 25–26, 33–34; [HF-API-001 v2.3](../docs/REST%20API%20Specification.md) §§4–6, 11–12, 18–20, 30; [HF-ARCH-001 v2.3](../docs/System%20Architecture%20and%20Infrastructure%20Design.md) §§4, 9–12, 25; [HF-ME-001 v2.0](../docs/MatchingEngineTechnicalDesignSpecification.md) §§6, 8–9; and the document register and logical/physical mapping. Phase 7B follow-up approval dated 17 November retains its recorded scope. The v1.4 DB2 amendment dated 17 November and v1.5 later physical choices require separate validation. §5 retains 46 working tables, with no final physical ERD approval.

## Approved boundaries

FR-110 and SRS §5.6 permit one active submitted application per profile/vacancy. SUBMITTED, UNDER_REVIEW, SHORTLISTED and OFFERED awaiting response are active. Private drafts do not consume the allowance. Withdrawn and rejected records stay terminal. Reapplication after withdrawal requires an accepting vacancy and a new ID. Phase 6B §2.1 permits authorised exceptional reconsideration with a new linked ID and recorded reason, actor and time, subject to eligibility. Reopening never reactivates history.

PO-PACK-02 permits submission without CV. Assessment requires an associated validated CV and pins the exact version. Library versions, application association and assessment inputs are distinct. Preserve submission context and the actual assessed requirements, evidence, configuration, engine version and time. Do not require manual confirmation of every extracted field.

DB2-OD-009 immediately revokes ordinary recruiter review after withdrawal. Preserve immutable application/status and assessment history, separately authorised purpose-bound retention/compliance access and no new assessment or recruitment reuse. Independent sharing grants are not automatically revoked. CV delivery has its own current authorisation. SRS §5.7 ends ordinary review after rejection and PO-PACK-01 separately ends ordinary assessment/evidence view and download. Cancellation is open under PO-PACK-11. Closure alone does not revoke active-review access. PO-PACK-10 is conditional and PO-PACK-13 open.

Weights remain skills 30%, experience 25%, education 15%, responsibilities 20%, additional criteria 10%. Individual assessment is distinct from paused comparison/ranking under PO-PACK-03. Consent does not enable discovery or CV disclosure. PO-PACK-09 is open, general-purpose sharing deferred and invitations future-only. FR-058 report download and FR-162 preferences are Should Have; PO-PACK-12 and PO-PACK-16 remain open.

## Architecture and ownership

The modular monolith in HF-ARCH-001 §4 supports a single Laravel authority for domain commands and policy checks. Central identity establishes the actor. Candidate profile owns editable current fields and structured evidence, the CV library owns immutable file versions, and vacancies own published versions and confirmed requirements. Private drafts belong to the candidate and never enter recruiter queries. Submission owns an immutable candidate/vacancy/organisation/version snapshot and explicit CV association history. Assessments reference exact input versions and append results and challenge history. Profile edits must affect future selections only. Organisation membership and capabilities constrain application-scoped access; sharing grants have independent scope and cannot confer broad tenant access. Notifications reference events and reauthorize destinations. Audit/retention records require separate purpose-bound access.

The catalogue delegates reference-only rows to owning workflows. Keep React responsible for interaction and local display, API for transport and authenticated projections, domain services for invariant enforcement, persistence for reviewed integrity and workers for version-bound processing. Cross-domain calls should use explicit inputs and receipts. Avoid a circular dependency between CWF-07 browsing and CWF-09 submission, or between CWF-03 file processing and CWF-04 corrections. CWF-11 consumes pinned inputs; it must not mutate profile or submission history. Physical representation and service interfaces remain proposals.

## API and frontend assessment

The [API register](CANDIDATE-API-SERVICE-GAP-REGISTER.md) distinguishes working contracts, local actions and services, but most rows lack actual request/response schemas. HF-API-001 §30 governs earlier examples. Document method/path, actor and resource checks, input types, field allowlists, response versions, validation and error envelopes, pagination and stable ordering, rate limits, retry and idempotency semantics per HTTP boundary. Separate domain commands, persistence and jobs from public endpoints. Define safe 401/403/404, validation, conflict, oversized and transient-failure behaviour without leaking resource existence. Status codes in planning rows are proposals. Do not infer API approval from existing demo routes.

The [responsibility matrix](CANDIDATE-RESPONSIBILITY-MATRIX.md) assigns ownership but needs contract-level handoff and failure definitions. React must not decide authorization or eligibility. Clear stale data on identity/permission changes and handle loading, empty, failed, retry and conflict states. Provide keyboard focus, error association, accessible progress and screen-reader announcements. `DiscoveryConsent` leaves a loading message visible after fetch failure; its wording implies future discovery. Validate wording against the disabled scope. The client uses a broad workspace response, so minimize server projections and define cache invalidation.

## CV processing

C03 requires authenticated streaming limits and content validation, private quarantine, digest-bound safety verdict, restricted extraction, source-backed mapping, optional correction and explicit eligibility. Failed or partial processing cannot validate a file. C04 owns structured correction; C09 owns association; C11 pins the selected version. Bind each attempt to an immutable version and recheck authority on execution and delivery. Define recoverable versus permanent failure, durable receipt and dispatch, duplicate suppression, stale-write protection and orphan reconciliation. Storage and database commits cannot be presumed atomic. Signed URLs may survive revocation until expiry, requiring a reviewed delivery strategy. Scanner, parser, object storage, queue, limits and operational budgets remain undecided. No provider selected.

## Assessment integrity

FR-139 requires exact CV and vacancy versions, scoring configuration and engine version. Capture a consistent input bundle before calculation and persist its identity with the result. Recheck authorization and lifecycle before publishing, including withdrawal or membership changes during processing. A later CV upload or vacancy edit cannot rewrite prior results. Selection of the applicable requirement version after an intervening edit needs clarification; do not automatically choose latest. Record evidence references and correction/challenge lineage, preserve prior versions and avoid automatic application status changes. Compare the fixed category weights and evidence coverage rules to independent reference cases. Missing evidence remains uncertain. No comparative ranking is authorized.

## Authorization and privacy

Enforce server-side ownership and current organisation membership/capabilities on each resource. A recruiter membership alone does not authorize all candidate data. Evaluate application metadata, CV bytes/download, assessment result/evidence, sharing grants and audit separately. Recheck at delivery, issued links, caches, notification navigation and worker publication. Withdrawal revokes ordinary review, with retained history limited to separately approved purposes; no recruitment reuse. Rejection has its separate PO-PACK-01 assessment/evidence rule. Cancellation remains open; vacancy closure alone does not revoke active review. Candidate summary after withdrawal is conditional under PO-PACK-10. No new permissions or retention periods are inferred.

POPIA assessment requires independent Privacy/legal review of purpose, lawful processing, minimisation, operator arrangements, access, retention, holds, deletion and backup handling. Review tenant isolation, least privilege, file scanning, encryption, audit access and incident response with Security. This review establishes no legal compliance conclusion.

## Concurrency and recovery

Business uniqueness, concurrent submissions and replay are distinct. Coordinate candidate/vacancy submission with closure/reopening and other submissions, validate the active set under transaction and evaluate physical enforcement separately. A replay key must be scoped to actor and payload, reject conflicting reuse and reauthorize before returning a receipt. Select a bounded replay policy separately. CV version allocation needs serialization and stable identity. Concurrent edits need conflict detection. Assessment must bind one consistent input bundle and recheck access at commit/publication. Worker retries require idempotent effects, durable handoff, bounded retries and reconciliation after partial failure. These are design recommendations pending validation.

## Events and operations

Persist business events with state changes where feasible. Separate in-app notices from optional delivery channels. Deduplicate by event and recipient; recheck current permission on list, read and navigation. Avoid sensitive CV text or confidential deliberations in messages and logs. Preserve required notices; FR-162 preference management is Should Have and PO-PACK-16 remains open. Pending jobs need current authority and safe failure handling. Platform Operations must supply deployment, backup/restore, queue recovery, capacity, monitoring and incident evidence. Set service targets through the existing decision process.

## Testing and observability

The [test strategy](CANDIDATE-GRANULAR-TEST-STRATEGY.md) lists planned positives and negatives across operations. Add measurable contract schemas and fault boundaries before execution. QA needs independent cross-tenant and cross-candidate tests, revoke-during-job and stale-link tests, concurrent submit and replay tests, snapshot mutation tests, unsafe/partial file tests, lifecycle and challenge tests, accessibility and recovery tests. Use isolated synthetic fixtures. Establish agreed latency, queue lag, retry and recovery measures with Operations; no numeric targets are approved here. Log safe correlation IDs, actor/service identity, action, outcome and time. Restrict audit access and test redaction, integrity and failed operations. Do not log raw documents or credentials.

## Prototype evidence and compatibility

All test references below are source inspection only. No execution occurred in this review. Earlier [QA audit](CANDIDATE-WORKFLOW-QA-AUDIT.md) results concern synthetic fixtures and do not establish production acceptance.

| Capability | Source and test evidence | Limit |
|---|---|---|
| Demo identity and workspace | `prototype/backend/app/Http/Middleware/DemoIdentity.php::handle`; `routes/api.php` GET workspace; `DemoController::workspace`; `PrototypeWorkflowTest::test_access_is_scoped_and_demo_access_can_be_disabled` | Token lookup, scoped counts and disabled demo response. Public personas are not account sessions or production authorization. Workspace invokes `ExpireOffers::run` and records recruiter views, so GET can write. |
| Submission and lifecycle | `DemoController::submit/transition/withdraw/reconsider`; `RecruitmentWorkflowsTest::test_expiry_and_withdrawal_reapplication_preserve_history` and `test_reconsideration_creates_a_link_without_reopening_rejected_record` | Locks and selected transitions/new IDs; no explicit replay contract, private drafts or immutable submission version. No parallel race proof. |
| CV association and assessment | `DemoController::attach/assess`; `PrototypeWorkflowTest::test_no_cv_submission_then_assessment_and_version_pinning` | Synthetic CV is marked validated without file intake. Version replacement preserves prior CV ID in the test. Assessment reads current vacancy, not a settled selection rule. No scan, parser, storage or worker proof. |
| Matching | `prototype/backend/app/Services/MatchCalculator.php::calculate`, `EvidenceMetrics.php`; `MatchCalculatorTest::test_reference_weighted_overall_is_82`, `EvidenceMetricsTest` | Fixed weights and selected deterministic examples. No complete target-stack, fairness or production replay evidence. |
| Disclosure and tenant access | `RecruiterDisclosure::evidence/result`, `RecruitmentController::history/notifications`; `RecruiterDisclosureTest::test_revoked_review_capability_removes_notification_and_application_access`, `test_nested_evidence_fields_are_filtered` | Selected permission checks and field filtering. Free-text references still need review. Demo cancellation denial does not decide PO-PACK-11. |
| UI and notifications | `prototype/web/src/main.tsx`, `PortalViews.tsx`, `DiscoveryConsent.tsx`, `Notifications.tsx`, `RecruiterViews.tsx`; `prototype/web/tests/format.test.mjs`, `recruiterLogic.test.mjs` | Navigation, local filtering and selected formatting/logic assertions. No browser accessibility or end-to-end candidate coverage established. |
| Event delivery | `RecruitmentEvents::record`, `ExpireOffers::run`, `RecruitmentController::readNotification`; `RecruitmentWorkflowsTest::test_shortlist_is_independent_and_status_events_are_scoped` | In-app event/recipient records and scoped read checks. No external delivery, durable worker recovery or operational evidence. |

Composer requires Laravel 12 and PHP ^8.2, lockfile Laravel v12.77.0; `prototype/backend/Dockerfile` uses PHP 8.4 and `prototype/compose.yaml` PostgreSQL 17 with synchronous queue and array sessions/cache. React 19 and TypeScript 5.8 are declared in `prototype/web/package.json`. Target Laravel 13 / PHP 8.5 / PostgreSQL 18 compatibility is unverified. Review dependencies, extensions, SQL semantics, locking, session and queue behaviour on the target stack before reuse. Compose starts migrations and seeders on API startup. No container was started.

## Findings register

Severity reflects risk if the proposed path is implemented or exposed. Planning means detailed specification can proceed with the stated dependency isolated. Implementation and production acceptance remain separately gated.

| ID | Severity | Operations / source | Evidence and impact | Recommended resolution / owner | Block |
|---|---|---|---|---|---|
| CTL-01 | High | C01-01–17, C13-06; catalogue CWF-01; DemoIdentity::handle | Public demo bearer personas lack production session, expiry and recovery controls; exposure with real data enables impersonation. | TL and Security specify session, recovery, throttling, revocation and disabled demo deployment; QA verifies negatives. | Implementation, production |
| CTL-02 | High | C03-06–17, 22–23, 30–34; CV design §§End-to-end flow, Transaction and recovery decisions | Synthetic attach bypasses actual bytes, scan and private delivery. Unknown verdict or orphaned storage can expose unsafe files. | TL, Security and Operations validate digest-bound scan, isolated parser, durable handoff, failure reconciliation and revocable delivery. | CV implementation, production |
| CTL-03 | High | C08-06–11, C09-04–13; HF-API-001 §30.1–2, DB2 §34 | Demo submit always nulls CV and records no submission vacancy snapshot; no private draft contract. Later attach mutates the application pointer without an association event. | TL specify private draft isolation, optional selection, audited association and immutable submission context; QA test both paths. | Application implementation |
| CTL-04 | High | C11-01–03, 12–14, 18; DB2 §§19.4–19.6, 34; DemoController::assess | Reads current vacancy; selection after edit remains unclear. Snapshot has no separate engine build identity. Concurrent edits can misattribute inputs. | PO clarify selection policy if needed; TL specify consistent input bundle, engine/config identity and commit-time recheck. QA replay and race tests. | Assessment implementation |
| CTL-05 | High | C09-09/10/17; API register CWF-09, HF-API §30.1 | Demo locks vacancy/actor but no durable request replay or parallel proof. Distinct requests and retries can diverge. | TL review transactional active-set enforcement and scoped payload-bound replay with reauthorization; QA exercise simultaneous requests and lost responses. No physical constraint approved. | Application implementation |
| CTL-06 | High | C10-11/14, C13-06–10; security review Revocation, DB2 §33 | Demo filters terminal states together and cannot evidence separate retained purposes, file rights or revocation during queued work. | Security/Privacy validate resource-specific authorization, independent sharing grants, stale links/caches and worker publication; TL enforce approved distinct outcomes. PO-PACK-11 remains open. | Access implementation, production |
| CTL-07 | High | C11-04–19; API register CWF-11, US-050, DB2 §34 | Candidate projection omits approved explanations and source detail; challenge/correction lifecycle absent in demo. Broad workspace output risks disclosure. | TL and Privacy define role-specific allowlists, versioned challenge contract and independent review; QA test confidential nested data and unchanged application status. | Assessment implementation |
| CTL-08 | High | C03-08/12/13/16/31/32, C12-01–09; CV design §Transaction and recovery decisions, compose.yaml | Sync queue and proposed handoff lack durable retry evidence. Duplicate or stale work can overwrite or publish after revocation. | TL and Operations choose reviewed durable handoff, idempotent effects, bounded retries and reconciliation; QA fault-inject restarts. | Worker implementation, production |
| CTL-09 | Medium | C01–13 HTTP rows; API register §Interpretation, HF-API §§18–20, 30 | Most rows describe intent without method/path, typed request/response, status/error schema, pagination, rate or retry contracts. | TL specify only actual HTTP boundaries, classify internal work and document per-route contracts and negative examples. | Detailed contract planning |
| CTL-10 | Medium | C02-13–17, C04-01–13, C05-01–10; responsibility matrix CWF-02/04/05 | Current profile, corrected evidence, original CV and JD source versions require explicit ownership and conflict semantics. Demo lacks candidate profile/JD editing. | TL specify version references, stale edit handling and owner/grant checks; preserve historical snapshots. | Profile/JD implementation |
| CTL-11 | Medium | C06-01–12, C07-06–10; API register CWF-06/07 | Regex extraction is unconfirmed; public detail, stable pagination and stale version responses lack contracts. | TL specify source version, confirmation and public projection; QA test unpublished, changed and closed vacancies. | Detail/processing implementation |
| CTL-12 | Medium | C12-01–11; RecruitmentEvents::record, CWF-12 | Event/recipient insertOrIgnore handles selected duplicates; delivery recovery and read/navigation semantics lack proof. | TL/Operations specify durable event identity, retry and redaction; PO-PACK-16 governs channels, FR-162 remains Should. | Delivery implementation |
| CTL-13 | Medium | C01-11, C02-16, C10-05, C13-02; main.tsx, DiscoveryConsent.tsx | Failed consent fetch can leave loading visible; broad workspace refresh can retain stale display data. Browser keyboard and accessibility evidence absent. | Frontend TL specify failure/retry, identity reset, focus and accessible status; QA validate with assistive technology. | UI acceptance |
| CTL-14 | Medium | C03-34, C13-10/11; security review Audit/Retention, DB2 §17 | No approved retention periods, deletion/hold, backup expiry or complete audit integrity evidence. | PO and Privacy/legal determine policy; Security/Operations validate purpose-bound audit and restore handling. | Real-data production |
| CTL-15 | Medium | C07–13; test strategy priority cases, backlog CWF-07–13 | Planned tests lack agreed measurable latency, recovery, load, concurrency and accessibility criteria. Historical demo assertions do not cover target stack. | QA and Operations define isolated target-stack evidence and agreed service targets, exercise failure and recovery. | Production acceptance |
| CTL-16 | Medium | CWF-01–13; composer.lock, Dockerfile, compose.yaml | Prototype Laravel 12/PHP 8.4/PostgreSQL 17 differs from target. Container startup mutates its demo database. | TL/Operations validate dependency and extension compatibility, database semantics and deployment controls in isolated environments. | Target implementation, production |
| CTL-17 | Medium | C03-23/27, C11-01–03, C13-07/08; CV design §Version integrity | Older CV eligibility after security restriction and applicable requirement selection after edit remain unspecified. | TL distinguish technical eligibility from policy; refer material policy choices to PO and Security. Do not assume latest or allow stale unsafe versions. | Affected design and implementation |
| CTL-18 | Low | C03-28/29, C04-10–12, C05-04–07; catalogue reference rows | Duplicate references can be mistaken for separate APIs or writes. | TL retain delegation and trace test ownership to the named operation. | Planning hygiene |
| CTL-19 | Informational | C14-01–04; PO register, catalogue CWF-14 | Future review activities are not live invitations. Discovery and comparative ranking remain paused. | PO retains decisions; keep future operations disabled until explicit approval. | Scope boundary |

## Decision and approval dependencies

PO-PACK-03 comparison/ranking remains open and paused despite FR-138/US-056 tension. PO-PACK-06/07/08 registration, organisation creation/first ownership and capabilities remain open. PO-PACK-09 discovery remains open; opt-in grants no access. PO-PACK-10 is conditional on account/retention policy. PO-PACK-11 cancellation access and PO-PACK-12 export/external sharing remain open. PO-PACK-13 retention, deletion, holds and backups remain open. PO-PACK-14 authentication policy, 15 taxonomy, 16 channels/service targets and 17 monetisation remain open. PO-PACK-01/02 and DB2-OD-009 remain approved only at policy scope.

Security/Privacy must review tenant controls, privilege changes, file isolation, sensitive disclosures, audit, restricted purposes and POPIA considerations. Legal/privacy review must establish applicable obligations and retention policy. This review makes no legal conclusion. QA must independently execute contract, isolation, lifecycle, replay, concurrency, file, accessibility and recovery scenarios. Operations must provide deployment, restore, monitoring, queue and incident evidence. No service targets or provider choices are approved here.

## Recommended sequence

1. Isolate open PO policies and identify the bounded candidate-only work that can be specified independently.
2. In parallel, specify identity, resource authorization, versioned command contracts, CV processing and safe event handoff. Review these with the Technical Lead and Security/Privacy.
3. Agree QA evidence and Operations recovery/observability measures. Resolve version-selection and physical-integrity questions with their owners.
4. Submit the physical ERD for its separate approval after dependencies are resolved. Preserve the 46-table working inventory until an authorised change.
5. Seek explicit Product Owner implementation authorization. Prepare implementation tasks only after that gate. No code or database changes are authorized by this review.

## Evidence limitations and repository protection

The accepted baseline is untracked in the current Git tree. Its thirteen files exist and were read in their current state. Git provides no acceptance-time commit or signed hashes to independently prove byte identity on 18 December. The user's acceptance is recorded as supplied. Entry and exit SHA-256 comparisons establish preservation during this review only.

Entry and exit branch `main`, HEAD `9198c8b04e190ddfdd4e53458ec2b5c22ea98c41`, empty index. The entry tree contained 11 modified tracked files and 43 untracked files, including unrelated prototype code, tests, migration, documentation and a cache. Only this new review was added. Hash comparison of the 54 entry paths found no changes or deletions. No paths were staged, committed or pushed. `git diff --check` passed with line-ending warnings on pre-existing tracked files. The new report's local Markdown targets and whitespace were checked separately. The 201 operation IDs match the catalogue.

The operation classifications identify the primary gate for each row. They do not certify all contracts or prove test execution. For example, C09-10 needs simultaneous requests on independent connections, C11-03 needs an edit/withdrawal race between capture and publication, and C03-16 needs a worker restart after partial persistence. C13-09 needs separate checks of review access, retained-purpose access, file delivery and independent grants. Specify expected persisted effects, safe responses and audit evidence before executing these cases. C14 remains review-only.

The working API's inherited §30.4 and DB2's inherited access paragraph group some terminal access language together. Read later requirements-aligned addenda and PO-PACK-01 with the accepted resource-specific scope. Any future contract review must preserve the distinction between withdrawal review and rejection assessment/evidence, with cancellation open. No new permissions or schema choices follow from the inherited wording.

## Operation-level assessment

The following classifications are primary planning gates and responsibility proposals, not approved endpoints. HTTP means an external boundary to specify, with path/method still subject to review. Domain, frontend, job, persistence and platform describe internal responsibilities. Reference rows delegate to the catalogue owner and have no separate write or endpoint. The catalogue supplies actor, preconditions, input/output, permission, side effects and failure hints; the responsibility matrix supplies layer handoffs and the test strategy supplies planned T- IDs. Across rows, explicit typed payloads, durable effects, retry keys, audit fields, notification recipients and operational limits remain incomplete. Apply CTL-09/15 to each relevant boundary. A primary gate does not clear the other gates.

### CWF-01

Identity entry and recovery need session/token lifetime, enumeration and abuse controls. PO-PACK-14 and Security govern MFA/recovery. DemoIdentity is a token lookup only.

Evidence inspected — DemoIdentity::handle; PrototypeWorkflowTest::test_access_is_scoped_and_demo_access_can_be_disabled. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C01-01 Open registration | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C01-02 Submit registration | Not sufficiently specified | HTTP | Future policy only; no live contract |
| C01-03 Validate registration | Technical clarification | Domain | Define failure, authority and version handoff |
| C01-04 Handle duplicate account | Technical clarification | Domain | Define failure, authority and version handoff |
| C01-05 Create account | Technical clarification | Persistence | Define failure, authority and version handoff |
| C01-06 Verify email | Technical clarification | HTTP | Define failure, authority and version handoff |
| C01-07 Resend verification | Technical clarification | HTTP | Define failure, authority and version handoff |
| C01-08 Login | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C01-09 Reject invalid credentials | Technical clarification | Domain | Define failure, authority and version handoff |
| C01-10 Create session | Technical clarification | Persistence | Define failure, authority and version handoff |
| C01-11 Expire session | Technical clarification | Domain | Define failure, authority and version handoff |
| C01-12 Logout | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C01-13 Request recovery | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C01-14 Validate recovery token | Technical clarification | Domain | Define failure, authority and version handoff |
| C01-15 Reset password | Technical clarification | HTTP | Define failure, authority and version handoff |
| C01-16 Throttle abuse | Technical clarification | Platform | Define failure, authority and version handoff |
| C01-17 Notify account event | Technical clarification | Job | Define failure, authority and version handoff |

### CWF-02

Separate identity/profile ownership and current editable fields from immutable submitted and assessed snapshots. Define validation, conflict response and visibility projections.

Evidence inspected — DemoController::workspace; no profile edit test. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C02-01 Initialise profile | Technical clarification | Domain | Define failure, authority and version handoff |
| C02-02 Retrieve profile | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C02-03 Edit personal details | Technical clarification | HTTP | Define failure, authority and version handoff |
| C02-04 Edit headline | Technical clarification | HTTP | Define failure, authority and version handoff |
| C02-05 Edit summary | Technical clarification | HTTP | Define failure, authority and version handoff |
| C02-06 Reference to C04-01 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/4/-/0/1/ |
| C02-07 Reference to C04-02 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/4/-/0/2/ |
| C02-08 Reference to C04-02 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/4/-/0/2/ |
| C02-09 Reference to C04-04 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/4/-/0/4/ |
| C02-10 Reference to C04-05 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/4/-/0/5/ |
| C02-11 Reference to C04-03 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/4/-/0/3/ |
| C02-12 Reference to C04-06 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/4/-/0/6/ |
| C02-13 Validate profile | Technical clarification | Domain | Define failure, authority and version handoff |
| C02-14 Save profile | Technical clarification | Persistence | Define failure, authority and version handoff |
| C02-15 Show completeness | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C02-16 Control visibility | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C02-17 Handle concurrent edits | Technical clarification | Domain | Define failure, authority and version handoff |

### CWF-03

Define streaming limits, digest/scan binding, quarantine, durable dispatch, stale-attempt checks, retry and revocable delivery. No real scanner/storage/parser selected; PO-PACK-13 gates deletion.

Evidence inspected — DemoController::attach; PrototypeWorkflowTest::test_no_cv_submission_then_assessment_and_version_pinning. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C03-01 Open CV library | Product Owner | Frontend | Keep approved scope; isolate open policy |
| C03-02 Select file | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C03-03 Check extension | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C03-04 Check size | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C03-05 Preview selection | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C03-06 Confirm upload | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C03-07 Validate contents | Technical clarification | Domain | Define failure, authority and version handoff |
| C03-08 Deduplicate upload | Technical clarification | Domain | Define failure, authority and version handoff |
| C03-09 Store temporary file | Blocked dependency | Persistence | Resolve prerequisite before completing this path |
| C03-10 Check integrity | Technical clarification | Domain | Define failure, authority and version handoff |
| C03-11 Scan file | Provider/infrastructure | Job | Infrastructure evidence required |
| C03-12 Release for parsing | Provider/infrastructure | Job | Infrastructure evidence required |
| C03-13 Dispatch extraction | Provider/infrastructure | Job | Infrastructure evidence required |
| C03-14 Extract document | Provider/infrastructure | Job | Infrastructure evidence required |
| C03-15 Map extracted fields | Provider/infrastructure | Job | Infrastructure evidence required |
| C03-16 Persist extraction | Blocked dependency | Persistence | Resolve prerequisite before completing this path |
| C03-17 Review extracted data | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C03-18 Reference to C04-02 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/4/-/0/2/ |
| C03-19 Reference to C04-03 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/4/-/0/3/ |
| C03-20 Reference to C04-04 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/4/-/0/4/ |
| C03-21 Reference to C04-13 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/4/-/1/3/ |
| C03-22 Confirm review | Technical clarification | HTTP | Define failure, authority and version handoff |
| C03-23 Determine validation | Technical clarification | Domain | Define failure, authority and version handoff |
| C03-24 List versions | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C03-25 Select current version | Technical clarification | Domain | Define failure, authority and version handoff |
| C03-26 Replace CV | Technical clarification | HTTP | Define failure, authority and version handoff |
| C03-27 Retrieve historical version | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C03-28 Associate with application | Technical clarification | Domain | Define failure, authority and version handoff |
| C03-29 Reference to C11-03 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/1/1/-/0/3/ |
| C03-30 Download CV | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C03-31 Reprocess failed CV | Provider/infrastructure | Job | Infrastructure evidence required |
| C03-32 Handle concurrent uploads | Provider/infrastructure | Domain | Infrastructure evidence required |
| C03-33 Handle access loss | Provider/infrastructure | Domain | Infrastructure evidence required |
| C03-34 Delete CV | Technical clarification | HTTP | Define failure, authority and version handoff |

### CWF-04

Own structured evidence and provenance independently of file intake. Multiple project evidence is approved logically; physical representation remains conditional. References delegate to C11 where named.

Evidence inspected — EvidenceMetrics; EvidenceMetricsTest; synthetic project metrics only. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C04-01 Add employment | Technical clarification | HTTP | Define failure, authority and version handoff |
| C04-02 Correct employment | Technical clarification | HTTP | Define failure, authority and version handoff |
| C04-03 Add skill | Technical clarification | HTTP | Define failure, authority and version handoff |
| C04-04 Add qualification | Technical clarification | HTTP | Define failure, authority and version handoff |
| C04-05 Add certification | Technical clarification | HTTP | Define failure, authority and version handoff |
| C04-06 Add project | Technical clarification | HTTP | Define failure, authority and version handoff |
| C04-07 Add multiple evidence | Technical clarification | HTTP | Define failure, authority and version handoff |
| C04-08 Link CV source | Technical clarification | Domain | Define failure, authority and version handoff |
| C04-09 Validate evidence | Technical clarification | Domain | Define failure, authority and version handoff |
| C04-10 Reference to C11-02 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/1/1/-/0/2/ |
| C04-11 Reference to C11-02 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/1/1/-/0/2/ |
| C04-12 Reference to C11-02 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/1/1/-/0/2/ |
| C04-13 Correct evidence | Technical clarification | HTTP | Define failure, authority and version handoff |

### CWF-05

Preserve owned JD versions and independently verify explicit shared-JD authorization. Define grant expiry/revocation and source-version conflict handling without granting CV access.

Evidence inspected — RecruitmentController::extract; no candidate JD routes. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C05-01 Add description | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C05-02 Edit description | Technical clarification | HTTP | Define failure, authority and version handoff |
| C05-03 Preserve source | Technical clarification | Persistence | Define failure, authority and version handoff |
| C05-04 Reference to C06-03 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/6/-/0/3/ |
| C05-05 Reference to C06-07 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/6/-/0/7/ |
| C05-06 Reference to C06-08 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/6/-/0/8/ |
| C05-07 Reference to C06-09 | Security/Privacy | Delegate | /n/o/ /s/e/p/a/r/a/t/e/ /i/m/p/l/e/m/e/n/t/a/t/i/o/n/;/ /d/e/l/e/g/a/t/e/ /t/o/ /C/0/6/-/0/9/ |
| C05-08 List descriptions | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C05-09 Use shared description | Technical clarification | Domain | Define failure, authority and version handoff |
| C05-10 Deny private JD | Technical clarification | Domain | Define failure, authority and version handoff |

### CWF-06

Extraction produces suggestions, not confirmed requirements. Specify version-bound review, stale confirmation conflicts and retry handoff. Regex demo is limited.

Evidence inspected — RecruitmentController::extract; RecruitmentWorkflowsTest::test_extraction_is_unconfirmed_and_cancellation_requires_exception_permission. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C06-01 Submit source | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C06-02 Create processing request | Technical clarification | Domain | Define failure, authority and version handoff |
| C06-03 Extract requirements | Provider/infrastructure | Job | Infrastructure evidence required |
| C06-04 Classify priority | Provider/infrastructure | Job | Infrastructure evidence required |
| C06-05 Flag uncertainty | Technical clarification | Job | Define failure, authority and version handoff |
| C06-06 Present suggestions | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C06-07 Review requirements | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C06-08 Correct classification | Detailed specification | HTTP | Bounded design can be specified; acceptance still pending |
| C06-09 Confirm requirements | Technical clarification | HTTP | Define failure, authority and version handoff |
| C06-10 Persist confirmed version | Blocked dependency | Persistence | Resolve prerequisite before completing this path |
| C06-11 Retry processing | Provider/infrastructure | Job | Infrastructure evidence required |
| C06-12 Use confirmed requirements | Technical clarification | Domain | Define failure, authority and version handoff |

### CWF-07

Published candidate read precedes preparation. Specify public field allowlist, stable pagination, supported filters and stale/closed detail behavior. Advanced taxonomy remains PO-PACK-15.

Evidence inspected — DemoController::workspace; PrototypeWorkflowTest::test_access_is_scoped_and_demo_access_can_be_disabled. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C07-01 Open discovery | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C07-02 List published | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C07-03 Search title | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C07-04 Apply filters | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C07-05 Paginate results | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C07-06 Open details | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C07-07 Display requirements | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C07-08 Show organisation | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C07-09 Handle closed vacancy | Technical clarification | Domain | Define failure, authority and version handoff |
| C07-10 Handle changed vacancy | Detailed specification | HTTP | Bounded design can be specified; acceptance still pending |
| C07-11 Return to results | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |

### CWF-08

Private persistent drafts have separate lifecycle and ownership. Define save/resume/delete concurrency, configurable expiry and submission handoff; no submitted DRAFT state.

Evidence inspected — No private draft route or test identified. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C08-01 Open vacancy | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C08-02 Review description | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C08-03 Review mandatory | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C08-04 Review preferred | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C08-05 Select optional CV | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C08-06 Prepare draft | Technical clarification | Domain | Define failure, authority and version handoff |
| C08-07 Save draft | Technical clarification | HTTP | Define failure, authority and version handoff |
| C08-08 Resume draft | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C08-09 Update draft | Technical clarification | HTTP | Define failure, authority and version handoff |
| C08-10 Handle closure | Technical clarification | Domain | Define failure, authority and version handoff |
| C08-11 Delete draft | Technical clarification | HTTP | Define failure, authority and version handoff |

### CWF-09

FR-110 is business uniqueness. Define transaction ordering with vacancy closure, actor and active-set checks, immutable snapshot and separately scoped replay. No approved physical unique constraint.

Evidence inspected — DemoController::submit; RecruitmentWorkflowsTest::test_expiry_and_withdrawal_reapplication_preserve_history. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C09-01 Initiate application | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C09-02 Validate identity | Technical clarification | Domain | Define failure, authority and version handoff |
| C09-03 Validate vacancy | Technical clarification | Domain | Define failure, authority and version handoff |
| C09-04 Select optional CV | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C09-05 Validate CV ownership | Technical clarification | Domain | Define failure, authority and version handoff |
| C09-06 Validate CV eligibility | Technical clarification | Domain | Define failure, authority and version handoff |
| C09-07 Review application | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C09-08 Confirm submission | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C09-09 Prevent duplicate | Technical clarification | Domain | Define failure, authority and version handoff |
| C09-10 Handle concurrent submit | Technical clarification | Domain | Define failure, authority and version handoff |
| C09-11 Persist submission | Blocked dependency | Persistence | Resolve prerequisite before completing this path |
| C09-12 Pin vacancy context | Blocked dependency | Persistence | Resolve prerequisite before completing this path |
| C09-13 Pin or associate CV | Technical clarification | Domain | Define failure, authority and version handoff |
| C09-14 Record timestamp | Blocked dependency | Persistence | Resolve prerequisite before completing this path |
| C09-15 Notify candidate | Technical clarification | Job | Define failure, authority and version handoff |
| C09-16 Expose recruiter inbox | Technical clarification | Domain | Define failure, authority and version handoff |
| C09-17 Recover interruption | Technical clarification | Domain | Define failure, authority and version handoff |

### CWF-10

Specify owner-scoped history and offer deadline races. Withdrawal review revocation, rejection evidence and cancellation access are separate. Reapplication creates new IDs; reconsideration links history.

Evidence inspected — DemoController::transition; RecruitmentWorkflowsTest::test_offer_deadline_and_terminal_response_are_enforced. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C10-01 List applications | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C10-02 Filter history | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C10-03 Open application | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C10-04 Display status | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C10-05 Display history | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C10-06 Show recruiter action | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C10-07 Show offer | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C10-08 Show deadline | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C10-09 Respond to offer | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C10-10 Initiate withdrawal | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C10-11 Confirm withdrawal | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C10-12 Handle terminal state | Technical clarification | Domain | Define failure, authority and version handoff |
| C10-13 Reapply | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C10-14 Check terminal access | Technical clarification | Domain | Define failure, authority and version handoff |

### CWF-11

Pin exact input bundle and engine/configuration identity; resolve version selection after edits. Challenges preserve prior versions. Candidate projection is allowlisted; comparison remains paused.

Evidence inspected — DemoController::assess; MatchCalculatorTest::test_reference_weighted_overall_is_82; PrototypeWorkflowTest::test_no_cv_submission_then_assessment_and_version_pinning. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C11-01 Check eligibility | Technical clarification | Domain | Define failure, authority and version handoff |
| C11-02 Execute assessment | Technical clarification | HTTP | Define failure, authority and version handoff |
| C11-03 Persist result | Blocked dependency | Persistence | Resolve prerequisite before completing this path |
| C11-04 List assessments | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C11-05 Open assessment | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C11-06 Show overall | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C11-07 Show categories | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C11-08 Show coverage | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C11-09 Show gaps | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C11-10 Distinguish uncertainty | Detailed specification | Domain | Bounded design can be specified; acceptance still pending |
| C11-11 Show projects | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C11-12 Show CV source | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C11-13 Show job source | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C11-14 Show method version | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C11-15 Explain result | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C11-16 Challenge result | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C11-17 Resolve challenge | Technical clarification | HTTP | Define failure, authority and version handoff |
| C11-18 Preserve history | Blocked dependency | Persistence | Resolve prerequisite before completing this path |
| C11-19 Filter disclosure | Technical clarification | Domain | Define failure, authority and version handoff |

### CWF-12

Separate business event, recipient and delivery attempt. Specify durable deduplication, current visibility, retry and safe payload. Preferences are Should; channels/targets remain open.

Evidence inspected — RecruitmentEvents::record; RecruitmentWorkflowsTest::test_shortlist_is_independent_and_status_events_are_scoped. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C12-01 Create event | Blocked dependency | Domain | Resolve prerequisite before completing this path |
| C12-02 Resolve recipient | Technical clarification | Domain | Define failure, authority and version handoff |
| C12-03 Check permission | Technical clarification | Domain | Define failure, authority and version handoff |
| C12-04 Persist notice | Blocked dependency | Persistence | Resolve prerequisite before completing this path |
| C12-05 List notifications | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C12-06 Mark read | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C12-07 Navigate notice | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C12-08 Handle duplicates | Technical clarification | Domain | Define failure, authority and version handoff |
| C12-09 Handle delivery failure | Provider/infrastructure | Job | Infrastructure evidence required |
| C12-10 Manage preferences | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C12-11 Protect content | Technical clarification | Domain | Define failure, authority and version handoff |

### CWF-13

Check current ownership, tenant capability and purpose at read, delivery and job publication. Consent is independent of grants. Retention, discovery, cancellation and export decisions remain open.

Evidence inspected — RecruiterDisclosureTest::test_revoked_review_capability_removes_notification_and_application_access; PrototypeWorkflowTest::test_evidence_is_limited_to_active_organisation_applications. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C13-01 Retrieve preference | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C13-02 Display preference | Detailed specification | Frontend | Bounded design can be specified; acceptance still pending |
| C13-03 Update preference | Product Owner | HTTP | Keep approved scope; isolate open policy |
| C13-04 Validate consent | Technical clarification | Domain | Define failure, authority and version handoff |
| C13-05 Record consent | Blocked dependency | Persistence | Resolve prerequisite before completing this path |
| C13-06 Enforce protected access | Technical clarification | Domain | Define failure, authority and version handoff |
| C13-07 Separate CV access | Technical clarification | Domain | Define failure, authority and version handoff |
| C13-08 Separate assessment access | Technical clarification | Domain | Define failure, authority and version handoff |
| C13-09 Revoke access | Technical clarification | Domain | Define failure, authority and version handoff |
| C13-10 Audit access | Blocked dependency | Persistence | Resolve prerequisite before completing this path |
| C13-11 Apply retention | Technical clarification | Unspecified | Define failure, authority and version handoff |

### CWF-14

Future policy review only. No invitation, discovery, automatic application or CV access is authorized.

Evidence inspected — No live invitation endpoint or test identified. Evidence is bounded and synthetic; test names identify source only.

| Operation | Technical classification | Primary responsibility | Review note |
|---|---|---|---|
| C14-01 Review future scope | Not sufficiently specified | Unspecified | Future policy only; no live contract |
| C14-02 Define permitted initiators | Not sufficiently specified | Unspecified | Future policy only; no live contract |
| C14-03 Define response rules | Not sufficiently specified | Unspecified | Future policy only; no live contract |
| C14-04 Verify separation | Not sufficiently specified | Unspecified | Future policy only; no live contract |

## Finding totals

19 findings — Critical 0, High 8, Medium 9, Low 1, Informational 1. No finding is marked resolved.

