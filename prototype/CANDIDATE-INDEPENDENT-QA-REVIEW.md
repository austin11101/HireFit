# HireFit — Independent QA Review: Candidate Experience

## 1. Executive disposition

**Not ready for QA acceptance or implementation authorization.** The planning baseline supports bounded test design. Its 201 operation rows provide traceability and proposed checks, but many repeat generic assertions without concrete fixtures, observable outcomes or failure oracles. High-risk authorization, file processing, lifecycle and assessment races require executable contracts and independent evidence.

This is a static test-design review. No test, build, database operation or application execution was performed. Product Owner documentation acceptance on 18 December 2026 covers planning. The Product Owner remains the sole approver.

## 2. Scope, sources and limitations

The nine planning artefacts are the [catalogue](CANDIDATE-GRANULAR-WORKFLOW-CATALOGUE.md), [CV design](CANDIDATE-CV-UPLOAD-PROCESSING-DESIGN.md), [API gap register](CANDIDATE-API-SERVICE-GAP-REGISTER.md), [responsibility matrix](CANDIDATE-RESPONSIBILITY-MATRIX.md), [security/integrity design](CANDIDATE-SECURITY-PRIVACY-INTEGRITY-REVIEW.md), [test strategy](CANDIDATE-GRANULAR-TEST-STRATEGY.md), [backlog](CANDIDATE-READINESS-BACKLOG.md), [PO decisions](CANDIDATE-PRODUCT-OWNER-DECISIONS.md) and [senior technical review](CANDIDATE-SENIOR-TECHNICAL-REVIEW.md).

Reconciliation was checked against the [cross-document register](CANDIDATE-CROSS-DOCUMENT-RECONCILIATION.md), [reconciliation report](CANDIDATE-RECONCILIATION-REPORT.md), [final corrections](CANDIDATE-FINAL-CORRECTION-REPORT.md), [acceptance readiness](CANDIDATE-DOCUMENTATION-ACCEPTANCE-READINESS-REPORT.md), [Technical Lead review](CANDIDATE-TECHNICAL-LEAD-REVIEW.md), [Security/Privacy review](CANDIDATE-SECURITY-PRIVACY-REVIEW.md), [historical technical baseline](CANDIDATE-EXPERIENCE-TECHNICAL-BASELINE.md) and [historical QA audit](CANDIDATE-WORKFLOW-QA-AUDIT.md). The requested files were present. Historical workflow numbering differs after CWF-06. Use operation meaning and the baseline crosswalk when importing older evidence.

Requirements are [HF-SRS-001 v2.1](../docs/SoftwareRequirementsSpecification.md) and [HF-US-001 v2.2](../docs/User%20StoriesandAcceptanceCriteria.md). Working specifications include [HF-API-001 v2.3](../docs/REST%20API%20Specification.md), [HF-ARCH-001 v2.3](../docs/System%20Architecture%20and%20Infrastructure%20Design.md), [HF-DB-001 v2.4](../docs/DatabaseDesignSpecification.md), [HF-DB-002 v1.5](../docs/HF-DB-002%20%E2%80%94%20Physical%20PostgreSQL%20Database%20Schema%20v1.5.md), [HF-DB-003 v1.4](../docs/Database%20Integrity%2C%20Constraints%20and%20Tenant%20Isolation%20Specification.md), [HF-DB-004 v1.3](../docs/Database%20Migration%20and%20Seeding%20Strategy.md) and [HF-DB-MAP-001 v2.0](../docs/HF-DB-001-to-HF-DB-002-Logical-Physical-Mapping.md) as listed in the [document register](../docs/DOCUMENT-REGISTER.md). Matching reference is [HF-ME-001](../docs/MatchingEngineTechnicalDesignSpecification.md) §§6, 8–9. Policy evidence includes the [decision matrix](../docs/HF-DB-Phase-4-Approval-and-Decision-Matrix.md), [Phase 6B](../docs/HF-DB-Phase-6B-Final-Product-Owner-Decision-Recording-Report.md), [decision pack](../docs/HF-DB-Phase-5A-Remaining-Product-Owner-Decisions.md) §12 and [PO-PACK-01](../docs/system-design/PHASE-9A-PO-PACK-01-DECISION-RECORD.md) / [02](../docs/system-design/PHASE-9A-PO-PACK-02-DECISION-RECORD.md).

The prototype is supporting evidence only. Source inspection of DemoIdentity::handle, DemoController::submit/attach/assess/transition/application/workspace, RecruitmentController::notifications/readNotification/updateConsent/extract, RecruiterDisclosure, RecruitmentEvents, ExpireOffers, MatchCalculator and EvidenceMetrics shows bounded demo paths. Feature tests in backend/tests/Feature/PrototypeWorkflowTest.php, RecruiterDisclosureTest.php and RecruitmentWorkflowsTest.php assert selected scoped access and lifecycle behaviour. Unit tests in backend/tests/Unit/MatchCalculatorTest.php and EvidenceMetricsTest.php and web/tests/format.test.mjs and recruiterLogic.test.mjs cover local logic. Test names and assertions provide no execution result here. No real file scan, production session, concurrent target-stack run or infrastructure evidence is established.

## 3. Workflow testability

| Workflow | Requirements | Fixture / actor | Objective oracle | Readiness |
|---|---|---|---|---|
| CWF-01 | FR-001–005, 007; US-001–003 | Guest/verified user; owned account | Verify registration, login, expiry, logout and recovery against approved account rules. Reject invalid/replayed proof and forged sessions; do not assert unresolved MFA cohorts or lockout thresholds. | Mixed: baseline specified; policy and session design pending. |
| CWF-02 | FR-006, 064, 071 | Candidate A; own profile | Save valid owned fields; reject foreign IDs, invalid dates and stale overwrites. Verify profile edits leave submitted snapshots unchanged. Reference rows delegate to C04. | Bounded profile specification; visibility remains gated. |
| CWF-03 | FR-009–020, 073–076, 109, 128, 139; US-005–008, 049 | Candidate A; owned immutable file version | Clean file can proceed after required checks; invalid, unscanned or mismatched bytes cannot become eligible or reach recruiters. Validate ownership at download and association; retry must not replace history. | Substantial file and worker evidence pending. |
| CWF-04 | FR-064–071, 075, 130–135; US-029–031, 033 | Candidate A; own structured evidence | Validate owned edits and source references; reject foreign references, invalid ranges and stale writes. Preserve prior assessed evidence and uncertainty. | Bounded specification; source and conflict contracts pending. |
| CWF-05 | FR-021–032, 077–080, 127; US-009–013 | Candidate A; owned or explicitly authorised shared JD | Permit only owned or explicitly authorised shared descriptions for self-assessment. Deny foreign, revoked or wrong-purpose access; preserve source versions and separate editing rights. | Bounded specification; grant and version handoff pending. |
| CWF-06 | FR-024–030, 079–081; US-010/011/042 | Authorized JD owner or processing service; exact source | Keep extracted suggestions unconfirmed until required review; reject stale output and unrelated source IDs. Failed parsing cannot publish requirements. Confirmed versions remain stable. | Specify source and confirmation boundaries; external processing gated. |
| CWF-07 | FR-098/099, 104–107; US-046–048 | Candidate; published vacancies | Return only published permitted vacancy data, filter deterministically and exclude drafts. Changed or closed vacancies must be handled at submission. Candidate discovery is separate. | Bounded published browsing; taxonomy extensions gated. |
| CWF-08 | FR-106–109; US-049 | Candidate A; private owned draft | Save, resume and recover persistent private drafts; no recruiter or candidate B visibility. Draft does not consume active allowance. No invented expiry; closure blocks submission. | Isolation and recovery specification pending. |
| CWF-09 | FR-108–110; US-049; SRS §5.6; PO-PACK-02 | Candidate A; accepting vacancy; optional owned CV | Submit with or without CV; enforce one active submitted application per candidate/vacancy. Revalidate vacancy and ownership atomically. Verify retry and concurrency without rewriting history. | High-risk transactional specification pending. |
| CWF-10 | FR-111–117; US-050/051/060; SRS §§5.6–5.7 | Candidate A; owned application and eligible offer | Verify approved transitions, deadlines and new-ID reapplication. Withdrawal, rejection, cancellation and closure have distinct access consequences. No history rewriting. | Lifecycle outcomes partly specified; cancellation access conditional. |
| CWF-11 | FR-032–044, 127–139, 150; US-013–021, 033/034/048/050 | Authorized recruiter; scoped application; validated CV | Pin exact CV, applicable confirmed requirements, evidence, engine and configuration. Verify fixed weights, uncertainty, role projections and immutable challenge lineage. Block comparison/ranking. | High-risk provenance and disclosure specification pending. |
| CWF-12 | FR-113, 158–159, 162; US-068/069 | Recipient; event scoped to current access | Deliver safe in-app notices and deduplicate retries; deny stale navigation and foreign reads. FR-162 preferences remain Should Have; channels and targets are open. | Bounded in-app design; channels and service targets gated. |
| CWF-13 | FR-118–126; US-032/071; SRS §5.4 | Candidate A; current resource-specific authorization | Consent alone grants no discovery or CV access. Recheck purpose and ownership at read, download and worker publication. Preserve separate grants after withdrawal; retained history cannot be reused for recruitment. | Substantial access enforcement evidence pending. |
| CWF-14 | SRS §5.4; PO-PACK-09; DB2-OD-011 | Future policy review only | Verify no live invitation, automatic application, discovery or implicit CV sharing. Review scope only until explicit policy approval. | Future-only; no executable invitation acceptance outcome. |

Readiness describes specification effort. It grants no implementation approval. Each workflow requires explicit success, denial, unchanged state and relevant side-effect assertions. Local UI actions should assert no unintended request. Internal operations should be checked at their owning service or persistence boundary.

## 4. Requirements and operation traceability

Static comparison found 201 unique IDs in each of the catalogue, test strategy, API gap register, responsibility matrix and backlog. The sets match. CWF-01–13 contain 197 entries and CWF-14 contains four future-policy activities. Matching IDs establish coverage of planning rows, not executable tests or proof of requirements fulfilment. Reference-only rows delegate to the owning operation and should not create duplicate endpoints or writes. The strategy frequently repeats generic denial or interruption language even for local or internal actions. Refine each meaningful oracle and link specific evidence to the requirement and owning operation.

The following index preserves all operation identifiers. T identifiers refer to planned cases in the strategy, with no execution status implied. The workflow requirements above apply to each row. Future activities have no authorized live acceptance behaviour.

| Operation | Catalogue action | Planned case | Evidence status |
|---|---|---|---|
| C01-01 | Open registration | T-C01-01 | Planned |
| C01-02 | Submit registration | T-C01-02 | Planned |
| C01-03 | Validate registration | T-C01-03 | Planned |
| C01-04 | Handle duplicate account | T-C01-04 | Planned |
| C01-05 | Create account | T-C01-05 | Planned |
| C01-06 | Verify email | T-C01-06 | Planned |
| C01-07 | Resend verification | T-C01-07 | Planned |
| C01-08 | Login | T-C01-08 | Planned |
| C01-09 | Reject invalid credentials | T-C01-09 | Planned |
| C01-10 | Create session | T-C01-10 | Planned |
| C01-11 | Expire session | T-C01-11 | Planned |
| C01-12 | Logout | T-C01-12 | Planned |
| C01-13 | Request recovery | T-C01-13 | Planned |
| C01-14 | Validate recovery token | T-C01-14 | Planned |
| C01-15 | Reset password | T-C01-15 | Planned |
| C01-16 | Throttle abuse | T-C01-16 | Planned |
| C01-17 | Notify account event | T-C01-17 | Planned |
| C02-01 | Initialise profile | T-C02-01 | Planned |
| C02-02 | Retrieve profile | T-C02-02 | Planned |
| C02-03 | Edit personal details | T-C02-03 | Planned |
| C02-04 | Edit headline | T-C02-04 | Planned |
| C02-05 | Edit summary | T-C02-05 | Planned |
| C02-06 | Reference to C04-01 | T-C02-06 | Planned |
| C02-07 | Reference to C04-02 | T-C02-07 | Planned |
| C02-08 | Reference to C04-02 | T-C02-08 | Planned |
| C02-09 | Reference to C04-04 | T-C02-09 | Planned |
| C02-10 | Reference to C04-05 | T-C02-10 | Planned |
| C02-11 | Reference to C04-03 | T-C02-11 | Planned |
| C02-12 | Reference to C04-06 | T-C02-12 | Planned |
| C02-13 | Validate profile | T-C02-13 | Planned |
| C02-14 | Save profile | T-C02-14 | Planned |
| C02-15 | Show completeness | T-C02-15 | Planned |
| C02-16 | Control visibility | T-C02-16 | Planned |
| C02-17 | Handle concurrent edits | T-C02-17 | Planned |
| C03-01 | Open CV library | T-C03-01 | Planned |
| C03-02 | Select file | T-C03-02 | Planned |
| C03-03 | Check extension | T-C03-03 | Planned |
| C03-04 | Check size | T-C03-04 | Planned |
| C03-05 | Preview selection | T-C03-05 | Planned |
| C03-06 | Confirm upload | T-C03-06 | Planned |
| C03-07 | Validate contents | T-C03-07 | Planned |
| C03-08 | Deduplicate upload | T-C03-08 | Planned |
| C03-09 | Store temporary file | T-C03-09 | Planned |
| C03-10 | Check integrity | T-C03-10 | Planned |
| C03-11 | Scan file | T-C03-11 | Planned |
| C03-12 | Release for parsing | T-C03-12 | Planned |
| C03-13 | Dispatch extraction | T-C03-13 | Planned |
| C03-14 | Extract document | T-C03-14 | Planned |
| C03-15 | Map extracted fields | T-C03-15 | Planned |
| C03-16 | Persist extraction | T-C03-16 | Planned |
| C03-17 | Review extracted data | T-C03-17 | Planned |
| C03-18 | Reference to C04-02 | T-C03-18 | Planned |
| C03-19 | Reference to C04-03 | T-C03-19 | Planned |
| C03-20 | Reference to C04-04 | T-C03-20 | Planned |
| C03-21 | Reference to C04-13 | T-C03-21 | Planned |
| C03-22 | Confirm review | T-C03-22 | Planned |
| C03-23 | Determine validation | T-C03-23 | Planned |
| C03-24 | List versions | T-C03-24 | Planned |
| C03-25 | Select current version | T-C03-25 | Planned |
| C03-26 | Replace CV | T-C03-26 | Planned |
| C03-27 | Retrieve historical version | T-C03-27 | Planned |
| C03-28 | Associate with application | T-C03-28 | Planned |
| C03-29 | Reference to C11-03 | T-C03-29 | Planned |
| C03-30 | Download CV | T-C03-30 | Planned |
| C03-31 | Reprocess failed CV | T-C03-31 | Planned |
| C03-32 | Handle concurrent uploads | T-C03-32 | Planned |
| C03-33 | Handle access loss | T-C03-33 | Planned |
| C03-34 | Delete CV | T-C03-34 | Planned |
| C04-01 | Add employment | T-C04-01 | Planned |
| C04-02 | Correct employment | T-C04-02 | Planned |
| C04-03 | Add skill | T-C04-03 | Planned |
| C04-04 | Add qualification | T-C04-04 | Planned |
| C04-05 | Add certification | T-C04-05 | Planned |
| C04-06 | Add project | T-C04-06 | Planned |
| C04-07 | Add multiple evidence | T-C04-07 | Planned |
| C04-08 | Link CV source | T-C04-08 | Planned |
| C04-09 | Validate evidence | T-C04-09 | Planned |
| C04-10 | Reference to C11-02 | T-C04-10 | Planned |
| C04-11 | Reference to C11-02 | T-C04-11 | Planned |
| C04-12 | Reference to C11-02 | T-C04-12 | Planned |
| C04-13 | Correct evidence | T-C04-13 | Planned |
| C05-01 | Add description | T-C05-01 | Planned |
| C05-02 | Edit description | T-C05-02 | Planned |
| C05-03 | Preserve source | T-C05-03 | Planned |
| C05-04 | Reference to C06-03 | T-C05-04 | Planned |
| C05-05 | Reference to C06-07 | T-C05-05 | Planned |
| C05-06 | Reference to C06-08 | T-C05-06 | Planned |
| C05-07 | Reference to C06-09 | T-C05-07 | Planned |
| C05-08 | List descriptions | T-C05-08 | Planned |
| C05-09 | Use shared description | T-C05-09 | Planned |
| C05-10 | Deny private JD | T-C05-10 | Planned |
| C06-01 | Submit source | T-C06-01 | Planned |
| C06-02 | Create processing request | T-C06-02 | Planned |
| C06-03 | Extract requirements | T-C06-03 | Planned |
| C06-04 | Classify priority | T-C06-04 | Planned |
| C06-05 | Flag uncertainty | T-C06-05 | Planned |
| C06-06 | Present suggestions | T-C06-06 | Planned |
| C06-07 | Review requirements | T-C06-07 | Planned |
| C06-08 | Correct classification | T-C06-08 | Planned |
| C06-09 | Confirm requirements | T-C06-09 | Planned |
| C06-10 | Persist confirmed version | T-C06-10 | Planned |
| C06-11 | Retry processing | T-C06-11 | Planned |
| C06-12 | Use confirmed requirements | T-C06-12 | Planned |
| C07-01 | Open discovery | T-C07-01 | Planned |
| C07-02 | List published | T-C07-02 | Planned |
| C07-03 | Search title | T-C07-03 | Planned |
| C07-04 | Apply filters | T-C07-04 | Planned |
| C07-05 | Paginate results | T-C07-05 | Planned |
| C07-06 | Open details | T-C07-06 | Planned |
| C07-07 | Display requirements | T-C07-07 | Planned |
| C07-08 | Show organisation | T-C07-08 | Planned |
| C07-09 | Handle closed vacancy | T-C07-09 | Planned |
| C07-10 | Handle changed vacancy | T-C07-10 | Planned |
| C07-11 | Return to results | T-C07-11 | Planned |
| C08-01 | Open vacancy | T-C08-01 | Planned |
| C08-02 | Review description | T-C08-02 | Planned |
| C08-03 | Review mandatory | T-C08-03 | Planned |
| C08-04 | Review preferred | T-C08-04 | Planned |
| C08-05 | Select optional CV | T-C08-05 | Planned |
| C08-06 | Prepare draft | T-C08-06 | Planned |
| C08-07 | Save draft | T-C08-07 | Planned |
| C08-08 | Resume draft | T-C08-08 | Planned |
| C08-09 | Update draft | T-C08-09 | Planned |
| C08-10 | Handle closure | T-C08-10 | Planned |
| C08-11 | Delete draft | T-C08-11 | Planned |
| C09-01 | Initiate application | T-C09-01 | Planned |
| C09-02 | Validate identity | T-C09-02 | Planned |
| C09-03 | Validate vacancy | T-C09-03 | Planned |
| C09-04 | Select optional CV | T-C09-04 | Planned |
| C09-05 | Validate CV ownership | T-C09-05 | Planned |
| C09-06 | Validate CV eligibility | T-C09-06 | Planned |
| C09-07 | Review application | T-C09-07 | Planned |
| C09-08 | Confirm submission | T-C09-08 | Planned |
| C09-09 | Prevent duplicate | T-C09-09 | Planned |
| C09-10 | Handle concurrent submit | T-C09-10 | Planned |
| C09-11 | Persist submission | T-C09-11 | Planned |
| C09-12 | Pin vacancy context | T-C09-12 | Planned |
| C09-13 | Pin or associate CV | T-C09-13 | Planned |
| C09-14 | Record timestamp | T-C09-14 | Planned |
| C09-15 | Notify candidate | T-C09-15 | Planned |
| C09-16 | Expose recruiter inbox | T-C09-16 | Planned |
| C09-17 | Recover interruption | T-C09-17 | Planned |
| C10-01 | List applications | T-C10-01 | Planned |
| C10-02 | Filter history | T-C10-02 | Planned |
| C10-03 | Open application | T-C10-03 | Planned |
| C10-04 | Display status | T-C10-04 | Planned |
| C10-05 | Display history | T-C10-05 | Planned |
| C10-06 | Show recruiter action | T-C10-06 | Planned |
| C10-07 | Show offer | T-C10-07 | Planned |
| C10-08 | Show deadline | T-C10-08 | Planned |
| C10-09 | Respond to offer | T-C10-09 | Planned |
| C10-10 | Initiate withdrawal | T-C10-10 | Planned |
| C10-11 | Confirm withdrawal | T-C10-11 | Planned |
| C10-12 | Handle terminal state | T-C10-12 | Planned |
| C10-13 | Reapply | T-C10-13 | Planned |
| C10-14 | Check terminal access | T-C10-14 | Planned |
| C11-01 | Check eligibility | T-C11-01 | Planned |
| C11-02 | Execute assessment | T-C11-02 | Planned |
| C11-03 | Persist result | T-C11-03 | Planned |
| C11-04 | List assessments | T-C11-04 | Planned |
| C11-05 | Open assessment | T-C11-05 | Planned |
| C11-06 | Show overall | T-C11-06 | Planned |
| C11-07 | Show categories | T-C11-07 | Planned |
| C11-08 | Show coverage | T-C11-08 | Planned |
| C11-09 | Show gaps | T-C11-09 | Planned |
| C11-10 | Distinguish uncertainty | T-C11-10 | Planned |
| C11-11 | Show projects | T-C11-11 | Planned |
| C11-12 | Show CV source | T-C11-12 | Planned |
| C11-13 | Show job source | T-C11-13 | Planned |
| C11-14 | Show method version | T-C11-14 | Planned |
| C11-15 | Explain result | T-C11-15 | Planned |
| C11-16 | Challenge result | T-C11-16 | Planned |
| C11-17 | Resolve challenge | T-C11-17 | Planned |
| C11-18 | Preserve history | T-C11-18 | Planned |
| C11-19 | Filter disclosure | T-C11-19 | Planned |
| C12-01 | Create event | T-C12-01 | Planned |
| C12-02 | Resolve recipient | T-C12-02 | Planned |
| C12-03 | Check permission | T-C12-03 | Planned |
| C12-04 | Persist notice | T-C12-04 | Planned |
| C12-05 | List notifications | T-C12-05 | Planned |
| C12-06 | Mark read | T-C12-06 | Planned |
| C12-07 | Navigate notice | T-C12-07 | Planned |
| C12-08 | Handle duplicates | T-C12-08 | Planned |
| C12-09 | Handle delivery failure | T-C12-09 | Planned |
| C12-10 | Manage preferences | T-C12-10 | Planned |
| C12-11 | Protect content | T-C12-11 | Planned |
| C13-01 | Retrieve preference | T-C13-01 | Planned |
| C13-02 | Display preference | T-C13-02 | Planned |
| C13-03 | Update preference | T-C13-03 | Planned |
| C13-04 | Validate consent | T-C13-04 | Planned |
| C13-05 | Record consent | T-C13-05 | Planned |
| C13-06 | Enforce protected access | T-C13-06 | Planned |
| C13-07 | Separate CV access | T-C13-07 | Planned |
| C13-08 | Separate assessment access | T-C13-08 | Planned |
| C13-09 | Revoke access | T-C13-09 | Planned |
| C13-10 | Audit access | T-C13-10 | Planned |
| C13-11 | Apply retention | T-C13-11 | Planned |
| C14-01 | Review future scope | T-C14-01 | Policy review only |
| C14-02 | Define permitted initiators | T-C14-02 | Policy review only |
| C14-03 | Define response rules | T-C14-03 | Policy review only |
| C14-04 | Verify separation | T-C14-04 | Policy review only |

Maintain a trace chain from requirement and approved decision to operation, typed contract, case, fixture, run and defect. Split compound cases and mark policy-dependent assertions blocked. Reconcile requirement priority explicitly, including FR-058 and FR-162 as Should Have. CWF-07 covers published vacancy browsing, which remains separate from candidate discovery.

## 5. Test strategy and test-level allocation

| Level | Responsibility | Evidence |
|---|---|---|
| Unit | Fixed scoring, evidence deduplication, version comparison, safe validation | Independent reference inputs and outputs, invalid input cases |
| Domain/service | Approved transitions, ownership, idempotent command decisions | Before/after state and event receipts |
| HTTP contract | Authentication, authorization, projection, error and retry behaviour | Redacted requests/responses and absence of unauthorized fields |
| PostgreSQL integration | Transactions, ownership integrity, locking and concurrent writes | Isolated target-version database, coordinated independent connections |
| Worker integration | Scan verdict, immutable input, failure and replay | Controlled scanner/parser/queue doubles and persisted receipts |
| Browser/accessibility | Draft recovery, revoked views, loading/error and keyboard interaction | Browser traces and manual assistive-technology checks |
| Operations/security | Deployment boundaries, backup restore, incident and service targets | Independent Operations and Security evidence |

All proposed mechanisms need Technical Lead review where not already specified. Use real PostgreSQL semantics for integration checks, with isolated synthetic data. A mock or SQLite run cannot establish PostgreSQL locking or isolation. Do not run environment startup or setup scripts against existing data.

## 6. Detailed risk-based scenario catalogue

Each scenario below is planned. Capture actor, resource ownership, request and correlation identifiers, before/after state, audit and notification effects, and redacted response. Use direct HTTP or service calls as well as UI checks. Where a contract is proposed, obtain its review before declaring a pass.

### QAS-01 — Cross-candidate isolation

C02, C03, C08, C10, C11 and C13. Seed candidates A and B with separate profiles, CV versions, drafts, applications and results. A retrieves and edits A successfully. Substitute B's IDs in paths, body and nested references for reads, updates, downloads, draft resume/delete and result access. Expect denial with no B data, mutation or notification. Repeat with no session and expired session. Check direct API responses and persistence, not just hidden buttons. Record sanitized denial evidence.

### QAS-02 — Tenant and capability boundaries

C07, C09–13. Seed organisations X and Y, an authorized X reviewer and a limited X member. Only the permitted X application-scoped view succeeds. Substitute Y application, assessment, evidence, notification and CV IDs. The limited member cannot gain review access through membership alone. Forge organisation IDs and nested references. Remove membership or capability during an open session and before worker publication; subsequent access must recheck current authority. Confirm denied changes leave records untouched.

### QAS-03 — Withdrawal and rejection races

C10-11–14, C11, C12, C13-09. Coordinate a reader, download and pending job with withdrawal of the same application. After withdrawal commits, ordinary recruiter review is immediately denied; retained immutable history remains unchanged and inaccessible for recruitment reuse. Test separate purpose-bound compliance access only when authorized. Repeat final rejection for ordinary review and assessment/evidence viewing and downloading under PO-PACK-01. Verify CV delivery independently. Vacancy closure alone preserves authorized active-review access. Cancellation access remains blocked for a PO decision under PO-PACK-11.

### QAS-04 — Independent sharing and stale delivery

C13-06–09, C03-30. Create an independently authorized sharing grant, withdraw an application and test that the grant is evaluated on its own scope and validity. Consent alone grants nothing. Exercise previously issued links, browser refresh, cached responses and notification navigation after revocation. New protected deliveries must use current authorization. Previously downloaded copies cannot be recalled. Signed-link revocation guarantees require a reviewed delivery design.

### QAS-05 — File safety and interrupted upload

C03-06–17, 22–23, 30–34. Upload synthetic clean supported content as A; bind receipt, ownership, digest and version. Reject spoofed MIME/signature, empty, oversized, malformed or decompression-heavy fixtures. Simulate storage success followed by persistence failure; no eligible file or recruiter access may result. Verify orphan reconciliation without deleting unrelated objects. Scanner unavailable, failed verdict, digest mismatch or stale callback must not release content. Retry against the same immutable version; parser failure cannot validate it.

### QAS-06 — Private drafts

C08-05–11. A saves, reloads and resumes a private draft after an interrupted request. B and a recruiter cannot list or retrieve it, including counts and notices. Drafts persist without an invented expiry and do not consume the one-active-application allowance. Simulate concurrent saves and vacancy closure before submission; detect conflict and revalidate the vacancy. A failed save must not overwrite the last committed draft.

### QAS-07 — Submission concurrency and replay

C09-02–17. Submit without a CV and with an owned eligible CV. Both may submit; foreign CV and closed vacancy fail. Without a CV, show Awaiting CV Evidence as an eligibility indication, not an application state. Coordinate two submissions for the same candidate/vacancy and a concurrent closure; one active submitted application at most. Lose the response after commit and retry. Business uniqueness is approved; replay key semantics are a technical proposal requiring review. If supported, identical replay returns the original authorized receipt and changed payload fails safely. Assert one logical submission event.

### QAS-08 — Lifecycle and history

C10. Exercise approved transitions and offer deadlines with a controlled clock. Race offer response against expiry and withdrawal against review. Confirm terminal history is preserved, withdrawal reapplication requires an accepting vacancy and a new ID, and authorized reconsideration creates a linked record with reason, actor and time. Invalid transitions cause no side effects. Do not infer cancellation access from withdrawal or rejection.

### QAS-09 — Assessment pinning and concurrent work

C11-01–03, 12–18. Block assessment without a validated associated CV. Supply one and record exact CV, applicable confirmed requirement/vacancy version, evidence, configuration, engine identity and time. Replace CV or edit vacancy/profile while preparing and during commit. No mixed inputs or historical rewrites. Version selection after an intervening edit remains a clarification; test agreed policy once decided. Replay duplicate requests and interrupt worker commit; check authorized publication and no duplicate result effects.

### QAS-10 — Scoring and uncertainty

C04, C11. Independently calculate skills 30%, experience 25%, education 15%, responsibilities 20%, other 10%. Category scores 90, 80, 100, 70, 60 yield 82 overall. Use complete evidence, missing evidence, duplicate requirement IDs, absent categories and unassessable inputs. Missing evidence is uncertainty and cannot be fabricated as experience or absence. Test reference calculations independently of implementation; partial/coverage rules follow reviewed matching specification. No comparison, ranking or automatic application decision is authorized.

### QAS-11 — Challenge and correction lineage

C11-16–18. Candidate challenges an owned result; foreign result and unauthorized correction fail. Record authorized resolution and its reason, actor, timestamp and version linkage. Prior result and application status remain unchanged. Race two corrections and replay a delayed worker result. Assert no silent overwrite and safe candidate notification. Clarify unresolved reviewer and version-selection details before asserting a specific technical mechanism.

### QAS-12 — Worker and notification recovery

C03-13–16, C12. Crash before and after durable handoff, redeliver the same job and delay a callback until after revocation. Recheck authority before publishing; no stale writes or duplicate logical notices. Transient failures retry within reviewed bounds; permanent failures surface for reconciliation. A recipient can read only their notice. Follow a stale link after membership removal and verify no resource disclosure. Required notices remain distinct from optional channels and Should Have preferences.

### QAS-13 — Disclosure and browser failure

C02, C03, C11–13. Seed distinctive synthetic secrets in unrelated evidence, file names, labels and error inputs. Inspect nested responses, logs, notification previews, browser storage and cache behaviour for leakage. Candidate summaries and recruiter projections differ. Force 401, permission denial, timeout and failed consent fetch. Verify accessible status, retry, focus, keyboard navigation and no stale user data after logout. CV download is independent of report export or external sharing.

### QAS-14 — Retention and operations

C03-34, C13-10–11. Verify access and correction, audit integrity and approved purpose boundaries. Retention schedules, holds, deletion and backup handling require PO and Privacy/legal decisions. In an isolated environment, Operations demonstrates restore without resurrecting deleted data into ordinary use, restricted restore access, incident alert routing and queue recovery. No duration or service target is assumed.

## 7. Coverage boundaries

Approved outcomes include optional CV submission, mandatory validated CV before assessment, fixed weights, immutable pinned inputs, private persistent drafts, one active application, distinct withdrawal and rejection access rules, and no implied discovery from consent. Technical safeguards include transaction ordering, replay keys, digest binding and worker deduplication, subject to independent technical review. Policy cases include cancellation, discovery, export, retention and authentication cohorts. Infrastructure cases include restoration, scanner availability and delivery recovery. Cases with unclear version selection, unspecified response contracts or missing policy must remain blocked until clarified.

## 8. Security/Privacy findings to QA

| Finding | Planned validation | Evidence missing |
|---|---|---|
| SP-01 | QAS-01; disable demo identity, expire/revoke sessions, abuse recovery | Target authentication and deployment tests |
| SP-02 | QAS-02–04; nested IDs and revoke during delivery | Cross-tenant and race evidence |
| SP-03 | QAS-05; hostile files and scanner outage | Isolated scan/parser and storage tests |
| SP-04 | QAS-09–11; immutable version and engine identity | Snapshot and challenge evidence |
| SP-05 | QAS-12; crash and replay | Worker fault-injection results |
| SP-06 | QAS-13; sensitive nested values | Full projection and log inspection |
| SP-07 | QAS-14; rights and hold workflows | Approved policy and independent privacy evidence |
| SP-08 | QAS-14; actor/purpose/outcome audit | Integrity and access tests |
| SP-09 | QAS-13; stale display and failure focus | Browser and accessibility results |
| SP-10 | QAS-14; environment and restore controls | Operations evidence |

## 9. Technical Lead findings to QA

| Finding | QA implication and evidence gap |
|---|---|
| CTL-01 | QAS-01; production identity and demo exclusion |
| CTL-02 | QAS-05; real file processing and quarantine evidence |
| CTL-03 | QAS-06–09; optional CV, draft and immutable submission |
| CTL-04 | QAS-09–11; pinned inputs and engine/version reproducibility |
| CTL-05 | QAS-07; coordinated concurrency and lost response |
| CTL-06 | QAS-02–04; resource-specific revocation |
| CTL-07 | QAS-11, 13; role projections and challenge history |
| CTL-08 | QAS-12; durable retry and stale publication |
| CTL-09 | Typed API contracts, safe errors and pagination before contract tests |
| CTL-10 | Profile/JD ownership, stale edit and snapshot regression |
| CTL-11 | Unconfirmed extraction and published-only vacancy detail |
| CTL-12 | QAS-12; event deduplication and navigation |
| CTL-13 | QAS-13; focus, loading and error recovery |
| CTL-14 | QAS-14; retention, hold and audit evidence |
| CTL-15 | Measurable targets and isolated QA/Operations runs required |
| CTL-16 | Target stack compatibility and safe deployment evidence |
| CTL-17 | QAS-05, 09; stale CV eligibility and version policy |
| CTL-18 | Reference rows delegate to owner tests; avoid duplicate writes |
| CTL-19 | CWF-14 future-only; assert no live invitation or ranking |

## 10. Product Owner and policy dependencies

PO-PACK-01 and 02 are approved policy outcomes. PO-PACK-03 comparison remains paused; 04/05 are settled; 06–08 onboarding and capability policy remain open; 09 discovery remains disabled/policy-gated; 10 conditional candidate summary access depends on account/retention policy. 11 cancellation access, 12 report export/sharing, 13 retention/holds/backups, 14 authentication policy, 15 taxonomy, 16 channels/service targets and 17 monetisation retain recorded open status. Do not assert unapproved outcomes. FR-162 preferences and FR-058 report download remain Should Have. Consent grants no discovery or CV access. No new lifecycle state, physical constraint or ERD approval follows from this review.

## 11. Test data and isolation

Use fabricated candidates A/B, organisations X/Y, differing capabilities, shared and private job descriptions, distinct CV digests, multiple versions, expired sessions and independent grants. Seed sentinel strings for leakage detection. Use fixed clocks, deterministic IDs and explicit fixture ownership. No real CVs, personal information or production credentials. Isolate storage, queues, database and external processor doubles per run. Reset only approved ephemeral fixtures during a separately authorized execution phase.

## 12. Target-stack environment

Validate Laravel 13, PHP 8.5, React, TypeScript and PostgreSQL 18 with pinned dependencies and supported extensions. The prototype uses Laravel 12, PHP 8.4 and PostgreSQL 17. Inspect lock files and environment manifests; compatibility is unverified. Require separate worker processes and independent database connections for races, plus controlled service failures. Demo compose startup mutates its database; never run it against shared or real data. Operations must agree measurable performance, capacity and recovery targets.

## 13. Evidence and reporting

Record requirement, operation, finding, test ID, version, commit and environment, fixture and actor, expected/actual outcome, state and audit evidence, timestamp and correlation ID. Redact credentials, personal data and file contents. Attach reproducible traces and independent reviewer identity. Distinguish planned, blocked, not run, passed and failed. A source assertion or successful UI action cannot establish backend authorization. Report coverage by requirement, operation and risk, including explicit exclusions and policy blockers.

## 14. QA findings register

All findings remain open. Severity reflects testability risk for the proposed real-data design. Policy uncertainty is a dependency and is not itself a QA defect.

| ID / severity | Scope and source | Gap and failure impact | Correction / owner / gate | Objective evidence |
|---|---|---|---|---|
| QA-01 High | C01, C13; SP-01, CTL-01 | No target session lifecycle or demo deployment proof; impersonation could go undetected | TL/Security specify identity contracts; blocks identity implementation acceptance | Session and deployment negative suite |
| QA-02 High | C02/03/08/10/11/13; SP-02 | Generic ownership checks miss nested and revoked access | TL/Security define resource-specific oracles; blocks access acceptance | Two-tenant, two-candidate and revocation race traces |
| QA-03 High | C03; SP-03, CTL-02 | Synthetic attach cannot validate real bytes or failure safety | TL/Operations/Security define intake failure contracts; blocks file acceptance | QAS-05 isolated fault results |
| QA-04 High | C08/09; CTL-03/05 | Sequential tests cannot establish atomic uniqueness and replay | TL specify concurrency and replay; blocks submission acceptance | Coordinated transactions and event counts |
| QA-05 High | C11; SP-04, CTL-04/07/17 | Missing coherent version oracle and immutable challenge proof | TL specify pinned bundle; PO clarifies version policy if necessary; blocks assessment acceptance | QAS-09–11 replay and lineage results |
| QA-06 High | C03/12/13; SP-05, CTL-08 | No crash or delayed publication evidence; duplicate or stale disclosure possible | TL/Operations define recoverable handoffs; blocks worker acceptance | Crash/replay/revocation results |
| QA-07 High | C11–13; SP-06/08 | Key filtering alone misses sensitive values and audit gaps | Security/TL define projection and audit assertions; blocks disclosure acceptance | Sentinel scan of responses, logs, notices and audit |
| QA-08 Medium | C10/13; SP-07, CTL-14 | Retention and restore cannot be tested against an approved policy yet | PO/Privacy/Operations supply policy and restore expectations; blocks real-data acceptance | Approved policy and isolated restore/rights exercises |
| QA-09 Medium | C01/02/10/13; SP-09, CTL-13 | Loading and stale UI lack accessible failure evidence | Frontend TL/QA define keyboard, focus and retry oracles; blocks UI acceptance | Browser and assistive-technology results |
| QA-10 Medium | C01–13; SP-10, CTL-15/16 | Target stack and operational targets unverified | TL/Operations/QA define isolated environment and agreed targets; blocks production acceptance | Compatibility and recovery reports |
| QA-11 Medium | C02/04/05/06/07; CTL-10/11 | Generic cases omit source/version conflict and public projection detail | TL specify owner, stale edit and publication contracts; blocks affected contract acceptance | Version conflict and unpublished-resource tests |
| QA-12 Low | Reference rows, C14; CTL-18/19 | Duplicate or future rows can be counted as executable coverage | QA/TL maintain delegation and policy-only labels; blocks coverage reporting | Unique trace and absent live invitation routes |

## 15. Remediation sequence

1. Agree objective contracts for ownership, lifecycle, immutable inputs and failure states with the Technical Lead and Security/Privacy.
2. Resolve only the policy-dependent branches with the Product Owner and qualified reviewers. Continue independent test design.
3. Prepare isolated target-stack fixtures and deterministic fault injection. Agree service targets with Operations.
4. Execute independent unit, contract, integration, concurrency and browser tests when authorized. Review redacted evidence and defects.
5. Return results and open risks to the Product Owner for a formal decision.

## 16. Workflow readiness

CWF-02/04/05/06/07 and bounded in-app CWF-12 can progress to detailed specification with scoped contracts. CWF-01/03/08/09/10/11/13 need material enforcement or policy clarification before affected acceptance. CWF-14 remains future policy review only. The per-workflow assessment in section 3 identifies the specific boundary. None is approved for production by this review.

## 17. Overall QA disposition

**Independent QA recommendation — further specification and evidence required.** Twelve findings remain open, seven High, four Medium and one Low. No test execution, QA approval, production readiness, schema approval or implementation authorization is claimed. The Product Owner retains final approval.

## 18. Repository safety

Entry branch main, HEAD 9198c8b04e190ddfdd4e53458ec2b5c22ea98c41. The index was empty. Existing tracked modifications and untracked files were preserved by SHA-256 comparison. Only this report was added. Read-only Git inspection and whitespace validation do not change Git state. No tests, builds, database operations, staging, commits or pushes were performed.
