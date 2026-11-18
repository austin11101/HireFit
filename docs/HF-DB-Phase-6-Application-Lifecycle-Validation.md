# HireFit — Phase 6 Application Lifecycle Validation

| Document information | Details |
|---|---|
| Document ID | HF-DB-P6-003 |
| Version | 1.2 |
| Date | 16 November 2026 |
| Status | Technical Lead review approved; Product Owner lifecycle decisions recorded; source reconciliation remains |
| Authoring role | Technical Lead review — approved per Phase 6A project context |
| Approval authority | Product Owner for lifecycle policy; Technical Lead for technical review |
| Outstanding reviewers | Security/Privacy for access consequences; specification owners. Product Owner clarifications listed below were closed by Phase 6B. |
| Sources | HF-DB-001 v2.1 §§11, 19; HF-DB-002 v1.2 §§13, 23–25; HF-DB-003 v1.1 §6; HF-API-001 v2.0 §§11, 22–23, 28; Phase 5C and Phase 6A decisions |

## 1. Approved lifecycle baseline

The Product Owner approved the permitted lifecycle transitions on 13 November 2026 under DB2-OD-002 / DB3-OD-007. The approved explicit edges are:

- SUBMITTED → UNDER_REVIEW.
- UNDER_REVIEW → SHORTLISTED or REJECTED.
- SHORTLISTED → UNDER_REVIEW, OFFERED or REJECTED. Returning from SHORTLISTED to UNDER_REVIEW requires a recorded reason.
- OFFERED → ACCEPTED, DECLINED or REJECTED; nonresponse by the explicit offer deadline transitions to the distinct terminal OFFER_EXPIRED.
- Candidate-initiated withdrawal ends an active application and is terminal.
- CANCELLED is terminal and restricted to an authorized organization action, such as an application created in error or an exceptional administrative circumstance.
- ACCEPTED, DECLINED, REJECTED and OFFER_EXPIRED are terminal.
- No ordinary transition out of a terminal state is permitted.

The previously approved invariant remains: at most one active application per candidate profile/vacancy. Active states are SUBMITTED, UNDER_REVIEW, SHORTLISTED and OFFERED while awaiting response. Withdrawal/reapplication creates a new application ID, independent snapshot, history and assessment history; retries are idempotent; concurrency must ultimately be prevented transactionally.

The vacancy-reopening rule is also Product Owner Approved: only an authorized organization administrator or recruitment manager may formally reopen a vacancy; new submissions are permitted when accepting; historical applications retain their statuses and histories and are not reactivated; active-review applications remain accessible after vacancy closure.

## 2. State-transition matrix

The table below records only approved edges or explicitly unresolved edge scope. It does not infer unlisted transitions. Every permitted state change must append immutable application_status_history atomically. Ordinary recruiter access is distinct from restricted retention access.

| Source | Target | Authorized actor | Preconditions / business rule | Terminal? | History / access / assessment effect | Decision status |
|---|---|---|---|---|---|---|
| SUBMITTED | UNDER_REVIEW | Authorized organisation actor | Active membership and application-management permission; role mapping is a technical reconciliation item. | No | Append actor, previous/new status, timestamp; ordinary application review may proceed under DB2-OD-009. | Product Owner Approved |
| UNDER_REVIEW | SHORTLISTED | Authorized organisation actor | Active membership and permission. | No | Append history; ordinary review continues. | Product Owner Approved |
| UNDER_REVIEW | REJECTED | Authorized organisation actor | Decision recorded as final; rejected is terminal. | Yes | Append history; ordinary recruiter review/assessment ends; restricted retention is separate. | Product Owner Approved |
| SHORTLISTED | UNDER_REVIEW | Authorized organisation actor | A reason is mandatory and recorded. | No | Append reason and transition history; ordinary review continues. | Product Owner Approved |
| SHORTLISTED | OFFERED | Authorized recruiter/organization actor | Offer includes issue time and explicit response deadline. Offer authority must be checked. | No while awaiting response; active uniqueness remains occupied. | Record offer issuance and status history; notify candidate using approved channel. | Product Owner Approved |
| SHORTLISTED | REJECTED | Authorized organisation actor | Decision recorded as final. | Yes | Append history; ordinary review ends; restricted retention is separate. | Product Owner Approved |
| OFFERED | ACCEPTED | Candidate | Candidate responds before recorded expiry. | Yes | Append history and candidate response; post-acceptance handling must not mutate terminal application status. | Product Owner Approved |
| OFFERED | DECLINED | Candidate | Candidate responds before recorded expiry. | Yes | Append history and candidate response. | Product Owner Approved |
| OFFERED | REJECTED | Authorized organisation actor | Explicit permitted edge; detailed rescission reason/offer handling must be reconciled with API/source wording. | Yes | Append reason/history; ordinary access ends as a final rejection. | Product Owner Approved; source reconciliation remains |
| OFFERED | OFFER_EXPIRED | System lifecycle process | No candidate response by the recorded expiry time. OFFER_EXPIRED is distinct from DECLINED and REJECTED; no automatic rejection. | Yes | Append system transition with offer reference/time; release active uniqueness only after terminal transition commits. | Product Owner Approved |
| SUBMITTED, UNDER_REVIEW, SHORTLISTED, OFFERED | WITHDRAWN | Candidate | Candidate may confirm withdrawal in any listed state, including after offer issue but before acceptance. Withdrawal is immediate and terminal; ACCEPTED is outside this application lifecycle. | Yes | Append actor/time; notify organization; immediately revoke ordinary recruiter view/download/new assessment/recruitment use; stop/revalidate queued work; retain records subject to policy. | Product Owner Approved — 16 Nov 2026; source reconciliation remains |
| SUBMITTED, UNDER_REVIEW, SHORTLISTED, OFFERED | CANCELLED | Authorized organization administrator or recruitment manager | Legitimate exceptional administrative circumstances only; mandatory reason. Not a substitute for rejection. | Yes | Append actor, reason, timestamp and previous status; notify candidate where appropriate; access consequence follows approved access rules. | Product Owner Approved — 16 Nov 2026; source reconciliation remains |
| ACCEPTED, DECLINED, REJECTED, WITHDRAWN, OFFER_EXPIRED | CANCELLED | — | Cancellation prohibited in these states. | — | No transition. | Product Owner Approved — 16 Nov 2026 |
| Rejected application | New linked application after authorized reconsideration | Authorized organization administrator or recruitment manager authorizes; candidate submits | May proceed without formally reopening vacancy; apply normal vacancy and eligibility checks. Preserve rejected original unchanged. New ID; record original reference, reason, authorizer and timestamp. Does not restore access to original. Exceptional process, distinct from ordinary reapplication. | Original remains terminal; new record follows approved initial-state rules | Audit authorization and linkage. | Product Owner Approved — 16 Nov 2026; technical representation pending |
| Any historical application | Reactivation / status rewrite | Any actor | Prohibited for WITHDRAWN; REJECTED, ACCEPTED, DECLINED and OFFER_EXPIRED are terminal. Vacancy reopening does not reactivate historical applications. | Yes | No transition; any new authorized application is a distinct linked/new record as applicable. | Product Owner Approved |
| Persistent draft | Explicit submission | Candidate | Persistent private candidate drafts are in MVP. Candidate can save, resume, edit and delete own draft. Draft is not a submitted application and creates no recruiter access or assessment; it does not block submission or consume active uniqueness. Explicit submission triggers normal validation/eligibility and creates immutable snapshot. Inactivity expiry is configurable; no duration selected. | Submission creates submitted application under approved lifecycle; draft concept remains pre-submission | Do not automatically add DRAFT to submitted-application enum or assume a separate table. | Product Owner Approved — 16 Nov 2026; physical/API design pending |

### Offer timing actions that do not change application status

The issuing recruiter specifies the offer response deadline; issue and expiry times are recorded. An authorized recruiter may extend the deadline only before expiry and must record a reason. The default response period is configurable; no number of days is approved. A new offer requires an explicitly authorized decision. Offer extension and issuance require auditable records but are not additional application status values.

## 3. Vacancy reopening and resolved reconsideration condition

Vacancy closure prevents new applications once the vacancy is no longer accepting applications. Closure alone does not revoke recruiter access to existing applications that remain under active review. Formal reopening permits new applications while accepting and does not reactivate historical records.

Phase 6B resolves the cross-approval condition: an authorized organization administrator or recruitment manager may approve exceptional reconsideration without formal vacancy reopening, subject to normal vacancy and eligibility checks. It remains distinct from ordinary reapplication. The rejected original stays terminal; reconsideration creates a new linked application and records reason, authorizer and timestamp.

Phase 6B expressly permits candidate-confirmed withdrawal from OFFERED before acceptance and limits organization cancellation to SUBMITTED, UNDER_REVIEW, SHORTLISTED and OFFERED. Both outcomes remain terminal, and cancellation is prohibited for ACCEPTED, DECLINED, REJECTED, WITHDRAWN and OFFER_EXPIRED.

## 4. Technical enforcement recommendation

The Technical Lead review is completed and approved. Its technical approach remains: serialize application submission against vacancy closure/reopening; enforce active uniqueness in PostgreSQL as well as the Laravel domain service; lock the application during state changes; validate actor and transition; update application state and append history in one transaction; persist idempotency replay identity; and make workers revalidate application state and authorization before sensitive reads and result publication.

These recommendations do not select or authorize a specific index, constraint, column, table, migration or implementation. The status vocabulary and offer/reconsideration fields in HF-DB-002, HF-DB-003, HF-DB-004 and HF-API-001 require controlled reconciliation first.

## 5. Remaining lifecycle issues

| ID | Severity | Classification | Decision | Remaining issue / evidence | Recommendation | Required authority | Blocks implementation? |
|---|---|---|---|---|---|---|---|
| P6-LC-001 | High | Specification conflict; Technical gap; Implementation blocker | DB2-OD-002 / DB3-OD-007 | PO transition graph is approved, but DB2 values are lowercase and omit ACCEPTED, DECLINED, CANCELLED and OFFER_EXPIRED; API includes HIRED; DB1 includes INTERVIEW/CLOSED. | Reconcile exact canonical values and legacy mappings to the approved graph; do not equate statuses by assumption. | Technical Lead; Product Owner only for mapping ambiguity | Yes |
| P6-LC-002 | High | Product Owner decision closed; Technical/API reconciliation blocker | DB2-OD-002 / DB3-OD-007 | Phase 6B permits OFFERED→WITHDRAWN; cancellation source states are exactly SUBMITTED, UNDER_REVIEW, SHORTLISTED and OFFERED; persistent drafts are approved separately from submitted statuses. | Reconcile approved edges, actors, history, notification and access revocation; design draft representation without assuming a table. | Technical Lead; Security/Privacy where relevant | Yes |
| P6-LC-003 | High | Product Owner decision closed; Technical reconciliation remains | DB2-OD-002 / DB3-OD-007 | Phase 6B permits exceptional authorized reconsideration without vacancy reopening; normal vacancy/eligibility checks apply and original remains terminal. | Reconcile new linked-record representation and authorization audit; keep ordinary withdrawal reapplication distinct. | Technical Lead; Security/Privacy where access affected | Yes |
| P6-LC-004 | High | Technical gap; Schema impact; API impact | DB2-OD-002 / DB3-OD-007 | Offer issue/expiry/extension data and OFFER_EXPIRED are absent from current physical/API status contracts. | Reconcile storage, audit, configurable default, expiry processing and API behavior without inventing a duration. | Technical Lead; Security/Privacy where notification/access data applies | Yes for offers |
| P6-LC-005 | High | Technical gap; Schema impact; Implementation blocker | DB2-OD-002 / DB3-OD-007 | DB2 §13.1 lacks active uniqueness; API §22 has no durable persistence/lifetime design for idempotency. | Reconcile partial unique invariant, conflict remediation and durable retry identity; do not rely on pre-checks. | Technical Lead | Yes |
| P6-LC-006 | Medium | Technical gap; Audit requirement | DB2-OD-002 / DB3-OD-007 | Rejected reconsideration requires original-reference linkage, reason, authorizer and timestamp; no physical structure selected. | Specify a durable auditable link and ensure original application/access stays unchanged. | Technical Lead; Security/Privacy review for access boundary | Yes for reconsideration |

## 6. Current disposition

The Technical Lead review was completed and approved previously. Phase 6B closes the four Product Owner clarification questions. Implementation remains blocked by physical/API status reconciliation, active uniqueness/idempotency design, draft and lifecycle representation, and separate Security/Privacy review where applicable. No source status specification was edited in this phase.
