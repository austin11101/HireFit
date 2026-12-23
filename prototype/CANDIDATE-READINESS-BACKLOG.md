# Candidate readiness and implementation backlog

Estimates are relative complexity (S/M/L/XL), not delivery commitments. Status describes planning readiness, not implementation authorization. All packages require explicit implementation authorization and applicable reviews.

S means a bounded local change, M a cross-layer change with limited dependencies, L a multi-component workflow, and XL a cross-cutting security or processing foundation. Estimates describe relative design and delivery uncertainty. Reference-only rows inherit their owning operation's gate. No status authorises implementation. Requires QA verification (demo source inspected) requires independent QA before release. Use Requires QA verification for unexecuted acceptance evidence, and retain the technical, API, security and PO gates alongside it.

The [catalogue](CANDIDATE-GRANULAR-WORKFLOW-CATALOGUE.md) defines operations, the [API register](CANDIDATE-API-SERVICE-GAP-REGISTER.md) records gaps, and the [test strategy](CANDIDATE-GRANULAR-TEST-STRATEGY.md) defines evidence. All packages require applicable QA verification. A single row shows the next planning gate, not an exhaustive clearance.

## CWF-01 — Identity

Primary gate — PO-PACK-14; Security. Operations C01-01–17. Complexity XL for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C01-01 Open registration | Requires Security/Privacy review | Demonstrate none → form; entry unavailable → retry |
| C01-02 Submit registration | Requires technical design clarification | Demonstrate credentials → generic outcome; invalid input → field errors |
| C01-03 Validate registration | Requires technical design clarification | Demonstrate fields → errors or acceptance; invalid fields → no creation |
| C01-04 Handle duplicate account | Requires technical design clarification | Demonstrate email → generic response; duplicate → no second account |
| C01-05 Create account | Requires technical design clarification | Demonstrate validated identity → account reference; transaction failure → safe retry |
| C01-06 Verify email | Requires technical design clarification | Demonstrate token → verified outcome; invalid proof → generic failure |
| C01-07 Resend verification | Requires Security/Privacy review | Demonstrate request → generic acknowledgement; expired link → resend |
| C01-08 Login | Requires Security/Privacy review | Demonstrate credentials → session; failure → generic error |
| C01-09 Reject invalid credentials | Requires technical design clarification | Demonstrate attempt → denial; retry within rate limit |
| C01-10 Create session | Requires technical design clarification | Demonstrate identity → session; issuance failure → remain signed out |
| C01-11 Expire session | Requires technical design clarification | Demonstrate expired session → 401; re-authenticate |
| C01-12 Logout | Requires technical design clarification | Demonstrate session → revoked; revocation failure → report safely |
| C01-13 Request recovery | Requires technical design clarification | Demonstrate email → generic acknowledgement; no enumeration |
| C01-14 Validate recovery token | Requires technical design clarification | Demonstrate token → valid/invalid; expired → new request |
| C01-15 Reset password | Requires technical design clarification | Demonstrate password → reset outcome; replay denied |
| C01-16 Throttle abuse | Requires technical design clarification | Demonstrate attempts → allow/deny; limit → retry after window |
| C01-17 Notify account event | Requires technical design clarification | Demonstrate event → recipient notice; delivery failure → retry independently |

## CWF-02 — Profile

Primary gate — CWF-04, CWF-13; PO-PACK-04. Operations C02-01–17. Complexity L for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C02-01 Initialise profile | Requires API contract reconciliation | Demonstrate actor → profile; missing profile → safe empty form |
| C02-02 Retrieve profile | Requires API contract reconciliation | Demonstrate actor → profile; failure → retry |
| C02-03 Edit personal details | Requires API contract reconciliation | Demonstrate fields → validated changes; invalid → preserve edits |
| C02-04 Edit headline | Requires API contract reconciliation | Demonstrate headline → change; invalid → field error |
| C02-05 Edit summary | Requires API contract reconciliation | Demonstrate summary → change; invalid → field error |
| C02-06 Reference to C04-01 | Eligible for technical design | Link C04-01 acceptance evidence; no independent implementation |
| C02-07 Reference to C04-02 | Eligible for technical design | Link C04-02 acceptance evidence; no independent implementation |
| C02-08 Reference to C04-02 | Eligible for technical design | Link C04-02 acceptance evidence; no independent implementation |
| C02-09 Reference to C04-04 | Eligible for technical design | Link C04-04 acceptance evidence; no independent implementation |
| C02-10 Reference to C04-05 | Eligible for technical design | Link C04-05 acceptance evidence; no independent implementation |
| C02-11 Reference to C04-03 | Eligible for technical design | Link C04-03 acceptance evidence; no independent implementation |
| C02-12 Reference to C04-06 | Eligible for technical design | Link C04-06 acceptance evidence; no independent implementation |
| C02-13 Validate profile | Requires API contract reconciliation | Demonstrate fields → errors/result; reject invalid fields |
| C02-14 Save profile | Requires API contract reconciliation | Demonstrate changes → saved profile; failure → retain draft locally |
| C02-15 Show completeness | Requires API contract reconciliation | Demonstrate fields → indicator; missing data → explain optionality |
| C02-16 Control visibility | Requires API contract reconciliation | Demonstrate preference → outcome; failure → no optimistic grant |
| C02-17 Handle concurrent edits | Requires API contract reconciliation | Demonstrate version + edits → conflict/result; reload and reconcile |

## CWF-03 — CV lifecycle

Primary gate — PO-PACK-02; SD-10; Security/Privacy. Operations C03-01–34. Complexity XL for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C03-01 Open CV library | Requires technical design clarification | Demonstrate actor → versions; empty → upload guidance |
| C03-02 Select file | Requires technical design clarification | Demonstrate file → local selection; cancel → no upload |
| C03-03 Check extension | Requires technical design clarification | Demonstrate name → warning; unsupported → reselect |
| C03-04 Check size | Requires technical design clarification | Demonstrate size → warning; oversize → reselect |
| C03-05 Preview selection | Requires technical design clarification | Demonstrate local metadata → preview; cancel clears selection |
| C03-06 Confirm upload | Requires technical design clarification | Demonstrate file → processing receipt; timeout → check receipt before retry |
| C03-07 Validate contents | Requires Security/Privacy review | Demonstrate bytes → accept/reject; malformed → reject |
| C03-08 Deduplicate upload | Requires technical design clarification | Demonstrate request key + digest → receipt; conflicting reuse → reject |
| C03-09 Store temporary file | Requires technical design clarification | Demonstrate bytes → private reference; storage failure → no eligibility |
| C03-10 Check integrity | Requires technical design clarification | Demonstrate digest → integrity result; mismatch → quarantine |
| C03-11 Scan file | Requires technical design clarification | Demonstrate reference → verdict; unsafe/unavailable → remain ineligible |
| C03-12 Release for parsing | Requires technical design clarification | Demonstrate verdict → job; dispatch failure → retry safely |
| C03-13 Dispatch extraction | Requires technical design clarification | Demonstrate version → job receipt; queue unavailable → pending failure |
| C03-14 Extract document | Requires technical design clarification | Demonstrate file → text/partial/error; timeout/corruption → failure |
| C03-15 Map extracted fields | Requires technical design clarification | Demonstrate text → suggestions + uncertainty; partial → mark unknown |
| C03-16 Persist extraction | Requires technical design clarification | Demonstrate suggestions → result; stale job → discard write |
| C03-17 Review extracted data | Requires technical design clarification | Demonstrate version → review data; failed load → retry |
| C03-18 Reference to C04-02 | Eligible for technical design | Link C04-02 acceptance evidence; no independent implementation |
| C03-19 Reference to C04-03 | Eligible for technical design | Link C04-03 acceptance evidence; no independent implementation |
| C03-20 Reference to C04-04 | Eligible for technical design | Link C04-04 acceptance evidence; no independent implementation |
| C03-21 Reference to C04-13 | Eligible for technical design | Link C04-13 acceptance evidence; no independent implementation |
| C03-22 Confirm review | Requires technical design clarification | Demonstrate version + corrections → result; stale version → conflict |
| C03-23 Determine validation | Requires technical design clarification | Demonstrate checks → eligibility; failed check → ineligible |
| C03-24 List versions | Requires Security/Privacy review | Demonstrate actor → version list; empty/failure → appropriate state |
| C03-25 Select current version | Requires technical design clarification | Demonstrate version ID → selected context; ineligible → reject |
| C03-26 Replace CV | Requires technical design clarification | Demonstrate new file → new version; failed replacement → old version unchanged |
| C03-27 Retrieve historical version | Requires technical design clarification | Demonstrate version ID → metadata; other owner → deny |
| C03-28 Associate with application | Requires API contract reconciliation | Owned later association is auditable; foreign and terminal requests denied; prior snapshots unchanged |
| C03-29 Reference to C11-03 | Eligible for technical design | Link C11-03 acceptance evidence; no independent implementation |
| C03-30 Download CV | Requires technical design clarification | Demonstrate version → protected stream; revoked → deny |
| C03-31 Reprocess failed CV | Requires technical design clarification | Demonstrate version → new attempt; unsafe → deny retry until safe |
| C03-32 Handle concurrent uploads | Requires technical design clarification | Demonstrate two uploads → unique receipts; conflict → safe retry |
| C03-33 Handle access loss | Requires technical design clarification | Demonstrate revocation → denied access; quarantine or cleanup per policy |
| C03-34 Delete CV | Requires technical design clarification | Demonstrate request → outcome; referenced version → governed response |

## CWF-04 — Professional evidence

Primary gate — DB2-OD-019/030/031. Operations C04-01–13. Complexity L for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C04-01 Add employment | Requires API contract reconciliation | Demonstrate employment → record; invalid range → reject |
| C04-02 Correct employment | Requires API contract reconciliation | Demonstrate record + edits → result; conflict → reload |
| C04-03 Add skill | Requires API contract reconciliation | Demonstrate skill → record; duplicate → reconcile |
| C04-04 Add qualification | Requires API contract reconciliation | Demonstrate qualification → record; invalid → reject |
| C04-05 Add certification | Requires API contract reconciliation | Demonstrate certification → record; invalid dates → reject |
| C04-06 Add project | Requires API contract reconciliation | Demonstrate project → record; missing → retain incomplete |
| C04-07 Add multiple evidence | Requires API contract reconciliation | Demonstrate references → association; wrong owner → deny |
| C04-08 Link CV source | Requires API contract reconciliation | Demonstrate project + CV → link; mismatch → reject |
| C04-09 Validate evidence | Requires API contract reconciliation | Demonstrate fields → validation; incomplete → retain where allowed |
| C04-10 Reference to C11-02 | Eligible for technical design | Link C11-02 acceptance evidence; no independent implementation |
| C04-11 Reference to C11-02 | Eligible for technical design | Link C11-02 acceptance evidence; no independent implementation |
| C04-12 Reference to C11-02 | Eligible for technical design | Link C11-02 acceptance evidence; no independent implementation |
| C04-13 Correct evidence | Requires API contract reconciliation | Demonstrate edit → current state; past snapshot unchanged |

## CWF-05 — Personal job descriptions

Primary gate — DB2-OD-020; SD-07. Operations C05-01–10. Complexity M for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C05-01 Add description | Requires API contract reconciliation | Demonstrate text → JD version; empty → reject |
| C05-02 Edit description | Requires API contract reconciliation | Demonstrate text → new version; conflict → reload |
| C05-03 Preserve source | Requires API contract reconciliation | Demonstrate text → original; storage failure → no success |
| C05-04 Reference to C06-03 | Eligible for technical design | Link C06-03 acceptance evidence; no independent implementation |
| C05-05 Reference to C06-07 | Eligible for technical design | Link C06-07 acceptance evidence; no independent implementation |
| C05-06 Reference to C06-08 | Eligible for technical design | Link C06-08 acceptance evidence; no independent implementation |
| C05-07 Reference to C06-09 | Eligible for technical design | Link C06-09 acceptance evidence; no independent implementation |
| C05-08 List descriptions | Requires API contract reconciliation | Demonstrate actor → list; no grant → deny |
| C05-09 Use shared description | Requires Security/Privacy review | Demonstrate grant + version → allowed; revoked → deny |
| C05-10 Deny private JD | Requires API contract reconciliation | Demonstrate foreign ID → denial; no existence disclosure |

## CWF-06 — Requirement processing

Primary gate — CWF-05 or vacancy; SD-15. Operations C06-01–12. Complexity L for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C06-01 Submit source | Requires technical design clarification | Demonstrate text → request; empty → reject |
| C06-02 Create processing request | Requires technical design clarification | Demonstrate source version → receipt; dispatch failure → no confirmation |
| C06-03 Extract requirements | Requires technical design clarification | Demonstrate text → suggestions; failure → retry |
| C06-04 Classify priority | Requires technical design clarification | Demonstrate text → labels; ambiguous → uncertain |
| C06-05 Flag uncertainty | Requires technical design clarification | Demonstrate suggestions → confidence; unknown → review |
| C06-06 Present suggestions | Requires technical design clarification | Demonstrate version → list; failure → retry |
| C06-07 Review requirements | Requires technical design clarification | Demonstrate list → review; missing → no confirmation |
| C06-08 Correct classification | Requires technical design clarification | Demonstrate edit → draft; invalid → reject |
| C06-09 Confirm requirements | Requires technical design clarification | Demonstrate draft → confirmed version; stale → conflict |
| C06-10 Persist confirmed version | Requires technical design clarification | Demonstrate confirmed → version; write failure → rollback |
| C06-11 Retry processing | Requires technical design clarification | Demonstrate attempt → outcome; repeated failure → visible error |
| C06-12 Use confirmed requirements | Requires technical design clarification | Demonstrate version → snapshot; unconfirmed → 409 |

## CWF-07 — Vacancy discovery

Primary gate — identity and published vacancy read. PO-PACK-15 applies to advanced taxonomy. CWF-08/09 depend on CWF-07 because preparation and submission require an eligible vacancy. Operations C07-01–11. Complexity M.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C07-01 Open discovery | Requires QA verification (demo source inspected) | Demo workspace returns published titles only; full acceptance requires QA |
| C07-02 List published | Requires QA verification (demo source inspected) | Demo workspace returns published titles only; full acceptance requires QA |
| C07-03 Search title | Requires QA verification | Verify existing client title filter returns matching published titles and an empty result for no match; full search contract remains open |
| C07-04 Apply filters | Requires technical design clarification | Demonstrate filters → results; invalid → reject |
| C07-05 Paginate results | Requires API contract reconciliation | Demonstrate cursor/page → results; stale page → refresh |
| C07-06 Open details | Requires API contract reconciliation | Demonstrate ID → public detail; closed → unavailable |
| C07-07 Display requirements | Requires API contract reconciliation | Demonstrate version → requirements; unconfirmed → not available |
| C07-08 Show organisation | Requires API contract reconciliation | Demonstrate ID → public info; missing → omit |
| C07-09 Handle closed vacancy | Requires API contract reconciliation | Demonstrate ID → unavailable; refresh list |
| C07-10 Handle changed vacancy | Requires API contract reconciliation | Demonstrate version → current detail; stale → inform |
| C07-11 Return to results | Requires API contract reconciliation | Demonstrate query → list; refresh on return |

## CWF-08 — Application preparation

Primary gate — CWF-07/03; SD-03. Operations C08-01–11. Complexity L for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C08-01 Open vacancy | Blocked by another workflow | Demonstrate ID → public detail; closed → unavailable |
| C08-02 Review description | Blocked by another workflow | Demonstrate version → description; failure → retry |
| C08-03 Review mandatory | Blocked by another workflow | Demonstrate version → mandatory; unconfirmed → omit |
| C08-04 Review preferred | Blocked by another workflow | Demonstrate version → preferred; unconfirmed → omit |
| C08-05 Select optional CV | Blocked by another workflow | Demonstrate ID/null → selection; invalid → reselect |
| C08-06 Prepare draft | Blocked by another workflow | Demonstrate context → draft view; failure → no submission |
| C08-07 Save draft | Blocked by another workflow | Demonstrate fields → draft; failure → retry |
| C08-08 Resume draft | Blocked by another workflow | Demonstrate ID → draft; foreign → deny |
| C08-09 Update draft | Blocked by another workflow | Demonstrate changes → draft; conflict → reload |
| C08-10 Handle closure | Blocked by another workflow | Demonstrate version/status → warning; closed → block submit |
| C08-11 Delete draft | Blocked by another workflow | Demonstrate ID → outcome; foreign → deny |

## CWF-09 — Submission

Primary gate — PO-PACK-02; SD-02/03. Operations C09-01–17. Complexity L for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C09-01 Initiate application | Requires technical design clarification | Demonstrate vacancy → context; closed → unavailable |
| C09-02 Validate identity | Requires technical design clarification | Demonstrate session → actor; unauthenticated → 401 |
| C09-03 Validate vacancy | Requires technical design clarification | Demonstrate vacancy → eligibility; closed → 409 |
| C09-04 Select optional CV | Requires technical design clarification | Demonstrate CV ID/null → selection; foreign → deny |
| C09-05 Validate CV ownership | Requires technical design clarification | Demonstrate IDs → validated association; mismatch → reject |
| C09-06 Validate CV eligibility | Requires technical design clarification | Demonstrate version → result; invalid → reject association |
| C09-07 Review application | Requires technical design clarification | Demonstrate context → preview; stale → refresh |
| C09-08 Confirm submission | Requires technical design clarification | Demonstrate request → receipt; failure → no partial record |
| C09-09 Prevent duplicate | Requires technical design clarification | Demonstrate keys → conflict; 409 → show existing |
| C09-10 Handle concurrent submit | Requires technical design clarification | Demonstrate requests → one active; retry returns safe outcome |
| C09-11 Persist submission | Requires technical design clarification | Demonstrate context → ID; rollback on failure |
| C09-12 Pin vacancy context | Requires technical design clarification | Demonstrate version → snapshot reference; failure → rollback |
| C09-13 Pin or associate CV | Requires API contract reconciliation | Submit with owned CV or none; later association audited without changing submission or prior assessment |
| C09-14 Record timestamp | Requires technical design clarification | Demonstrate clock → timestamp; failure → rollback |
| C09-15 Notify candidate | Requires technical design clarification | Demonstrate event → notice; delivery failure → preserve application |
| C09-16 Expose recruiter inbox | Requires technical design clarification | Demonstrate application → permitted view; foreign → deny |
| C09-17 Recover interruption | Requires technical design clarification | Demonstrate request key → result; avoid duplicate on retry |

## CWF-10 — Application tracking

Primary gate — PO-PACK-01/10/11. Operations C10-01–14. Complexity M for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C10-01 List applications | Requires QA verification (demo source inspected) | Demo workspace returns only actor-owned applications; full acceptance requires QA |
| C10-02 Filter history | Requires API contract reconciliation | Demonstrate filter → subset; no match → empty |
| C10-03 Open application | Requires API contract reconciliation | Demonstrate ID → detail; foreign → deny |
| C10-04 Display status | Requires API contract reconciliation | Demonstrate record → status; stale → refresh |
| C10-05 Display history | Requires API contract reconciliation | Demonstrate events → timeline; no access → deny |
| C10-06 Show recruiter action | Requires API contract reconciliation | Demonstrate event → projection; private content → omit |
| C10-07 Show offer | Requires API contract reconciliation | Demonstrate offer → detail; missing → refresh |
| C10-08 Show deadline | Requires API contract reconciliation | Demonstrate deadline → display; expired → no action |
| C10-09 Respond to offer | Requires API contract reconciliation | Demonstrate response → status; late → conflict |
| C10-10 Initiate withdrawal | Requires API contract reconciliation | Demonstrate ID → confirmation; cancel → unchanged |
| C10-11 Confirm withdrawal | Requires API contract reconciliation | Demonstrate confirmed → withdrawn; missing confirmation → 422 |
| C10-12 Handle terminal state | Requires API contract reconciliation | Demonstrate state → denial; conflict → refresh |
| C10-13 Reapply | Requires API contract reconciliation | Demonstrate vacancy → new application; closed → deny |
| C10-14 Check terminal access | Requires API contract reconciliation | Demonstrate state → permitted projection; resource-specific policy; withdrawal review revocation approved and cancellation policy open |

## CWF-11 — Assessment results

Primary gate — PO-PACK-01–05; SD-05/11. Operations C11-01–19. Complexity L for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C11-01 Check eligibility | Requires Security/Privacy review | Demonstrate context → decision; missing → block |
| C11-02 Execute assessment | Requires Security/Privacy review | Demonstrate snapshot → result; failure → no completed result |
| C11-03 Persist result | Requires Security/Privacy review | Demonstrate result → assessment; failure → rollback |
| C11-04 List assessments | Requires Security/Privacy review | Demonstrate actor → list; foreign → exclude |
| C11-05 Open assessment | Requires Security/Privacy review | Demonstrate ID → summary; revoked → deny |
| C11-06 Show overall | Requires Security/Privacy review | Demonstrate result → score; incomplete → no invented score |
| C11-07 Show categories | Requires Security/Privacy review | Demonstrate result → categories; missing → show unavailable |
| C11-08 Show coverage | Requires Security/Privacy review | Demonstrate result → coverage; unknown → unavailable |
| C11-09 Show gaps | Requires Security/Privacy review | Demonstrate result → gaps; no evidence ≠ no experience |
| C11-10 Distinguish uncertainty | Requires Security/Privacy review | Demonstrate statuses → explanation; unknown → no negative inference |
| C11-11 Show projects | Requires Security/Privacy review | Demonstrate snapshot → projection; private → omit |
| C11-12 Show CV source | Requires Security/Privacy review | Demonstrate ID → context; later upload → unchanged |
| C11-13 Show job source | Requires Security/Privacy review | Demonstrate version → context; missing → disclose gap |
| C11-14 Show method version | Requires Security/Privacy review | Demonstrate version → context; unknown → flag |
| C11-15 Explain result | Requires Security/Privacy review | Demonstrate snapshot → explanation; no evidence → explicit uncertainty |
| C11-16 Challenge result | Requires Security/Privacy review | Demonstrate reason + version → receipt; foreign → deny |
| C11-17 Resolve challenge | Requires Security/Privacy review | Demonstrate decision → outcome; no auto status change |
| C11-18 Preserve history | Requires Security/Privacy review | Demonstrate version → original; update → no overwrite |
| C11-19 Filter disclosure | Requires Security/Privacy review | Demonstrate snapshot → safe summary; unexpected fields → omit |

## CWF-12 — Notifications

Primary gate — PO-PACK-16; FR-162 Should. Operations C12-01–11. Complexity M for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C12-01 Create event | Requires API contract reconciliation | Demonstrate action → event; failure → consistent transaction |
| C12-02 Resolve recipient | Requires API contract reconciliation | Demonstrate event → recipients; no recipient → no leak |
| C12-03 Check permission | Requires API contract reconciliation | Demonstrate actor → allowed events; revoked → exclude |
| C12-04 Persist notice | Requires API contract reconciliation | Demonstrate event + recipient → notice; failure → recover |
| C12-05 List notifications | Requires API contract reconciliation | Demonstrate actor → list; failure → retry |
| C12-06 Mark read | Requires API contract reconciliation | Demonstrate ID → read; foreign → deny |
| C12-07 Navigate notice | Requires API contract reconciliation | Demonstrate ID → allowed detail; revoked → unavailable |
| C12-08 Handle duplicates | Requires API contract reconciliation | Demonstrate event key → notice; new event distinct |
| C12-09 Handle delivery failure | Requires API contract reconciliation | Demonstrate failure → retry; no duplicate application |
| C12-10 Manage preferences | Requires Product Owner decision | Demonstrate settings → result; FR-162 Should → no mandatory scope |
| C12-11 Protect content | Requires API contract reconciliation | Demonstrate event → safe text; confidential data → omit |

## CWF-13 — Privacy and sharing

Primary gate — PO-PACK-09/13; DB2-OD-011. Operations C13-01–11. Complexity L for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C13-01 Retrieve preference | Requires Security/Privacy review | Demonstrate actor → setting; failure → retry |
| C13-02 Display preference | Requires Security/Privacy review | Demonstrate setting → display; failed fetch → explicit failure |
| C13-03 Update preference | Requires Security/Privacy review | Demonstrate choice → setting; invalid → reject |
| C13-04 Validate consent | Requires Security/Privacy review | Demonstrate choice → accepted; recruiter → 403 |
| C13-05 Record consent | Requires Security/Privacy review | Demonstrate choice → event; write failure → rollback |
| C13-06 Enforce protected access | Requires Security/Privacy review | Demonstrate actor + ID → projection; foreign → deny |
| C13-07 Separate CV access | Requires Security/Privacy review | Demonstrate application → filtered evidence; no access → deny |
| C13-08 Separate assessment access | Requires Security/Privacy review | Demonstrate result → allowed fields; private → omit |
| C13-09 Revoke access | Requires Security/Privacy review | Verify rejection denies ordinary assessment/evidence; withdrawal review revoked under DB2-OD-009 and cancellation awaits PO-PACK-11 |
| C13-10 Audit access | Requires Security/Privacy review | Demonstrate read → event; audit failure → governed failure |
| C13-11 Apply retention | Requires Product Owner decision | Demonstrate policy → outcome; no invented duration |

## CWF-14 — Recruiter invitations

Primary gate — PO approval required. Operations C14-01–04. Complexity L for the package.

| Operation | Readiness | Exit criterion |
|---|---|---|
| C14-01 Review future scope | Deferred or future scope | Demonstrate proposal → decision; remain disabled |
| C14-02 Define permitted initiators | Deferred or future scope | Demonstrate proposal → review; no approval → no invite |
| C14-03 Define response rules | Deferred or future scope | Demonstrate proposal → review; no automatic application |
| C14-04 Verify separation | Deferred or future scope | Demonstrate design → review; no approval → no implementation |

## Sequence and gates

Dependency direction — CWF-07 reads published vacancies independently of applications. CWF-08 requires an eligible vacancy and optionally an owned CV. CWF-09 revalidates and submits, and CWF-10 tracks the resulting record. CWF-11 assessment is a separate action with its own validated-CV and confirmed-requirements gate. Candidate discovery is unrelated to vacancy browsing.

1. Contract and test design can proceed independently for ownership, scoring, lifecycle and projections. Resolve policy only where needed.
2. CWF-01 identity and ownership precede real accounts; PO-PACK-14 and Security review govern MFA. CWF-02/04 profile and evidence follow.
3. CWF-03 secure intake needs storage, scanning, retention and worker design review. CWF-06 processing can be designed alongside it.
4. CWF-07–10 vacancy discovery, drafts, submission and tracking require shared recruiter contracts and tested concurrency. CWF-12/13 enforce recipient and privacy controls.
5. CWF-11 assessment summaries and challenges require disclosure review. CWF-05 personal descriptions depend on owned/authorised JD design. CWF-14 remains future and cannot start without explicit policy.

Readiness describes evidence or the next planning gate. Existing behaviour verified applies only to the named demo action. Eligible for technical design permits analysis, not implementation. Every package requires separate implementation authorisation and applicable independent reviews. See the [catalogue](CANDIDATE-GRANULAR-WORKFLOW-CATALOGUE.md), [API register](CANDIDATE-API-SERVICE-GAP-REGISTER.md), [test strategy](CANDIDATE-GRANULAR-TEST-STRATEGY.md) and [security review](CANDIDATE-SECURITY-PRIVACY-INTEGRITY-REVIEW.md).


## Final reconciliation boundaries

C09-12 and C11-01–03 require separate submission and assessment contexts. Version selection after an intervening edit remains a technical/PO clarification and blocks acceptance of that path.

In-platform candidate summary access and authorised recruiter access to application-scoped evidence are separate from report download/export, external report sharing, CV download and external CV sharing. Check file permissions separately. FR-058 PDF download is Should; PO-PACK-12 remains open for export/sharing and PO-PACK-09 remains open for discovery. General-purpose sharing is deferred under DB2-OD-011. No additional disclosure rights are granted.

Under approved DB2-OD-009, withdrawal immediately revokes ordinary recruiter review of the withdrawn application. Preserve immutable application/status history and pinned assessment versions. Retained history requires separate purpose-bound retention/compliance authorization and cannot support new assessments or other recruitment use. CV delivery requires its own current authorization at download. Existing candidate sharing grants remain independent. No universal result-view or evidence-download rule follows from withdrawal. See the [outcome matrix](CANDIDATE-FINAL-CORRECTION-REPORT.md). No retention period or implementation authorization is established.


