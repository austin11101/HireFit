# HireFit — Phase 6A Product Owner Decision Recording Report

| Document information | Details |
|---|---|
| Document ID | HF-DB-P6A-001 |
| Version | 1.1 |
| Date | 16 November 2026 |
| Status | Phase 6A decisions preserved; Phase 6B follow-on approvals cross-referenced; specification reconciliation pending |
| Authoring role | Controlled documentation update |
| Approval authority | Product Owner for the decisions recorded herein |
| Outstanding reviewers | Security/Privacy remains separate and pending; technical source-specification reconciliation remains required |
| Scope | Record five explicit Product Owner approvals; no source specification or implementation change |

## Phase 6B follow-on decision record

On 16 November 2026 the Product Owner approved four further lifecycle clarifications: exceptional rejected-application reconsideration may proceed without vacancy reopening; candidates may withdraw from OFFERED before acceptance; organization cancellation is limited to SUBMITTED, UNDER_REVIEW, SHORTLISTED and OFFERED under the approved exceptional conditions; and persistent private candidate drafts are included in MVP as a separate pre-submission concept. These decisions close the four corresponding Product Owner questions without changing the five Phase 6A decisions below. Full approved wording and conditions are in HF-DB-Phase-6B-Final-Product-Owner-Decision-Recording-Report.md. Technical source reconciliation, Security/Privacy review where applicable, ERD approval and implementation remain separate gates.

## 1. Purpose and scope

This report records five Product Owner decisions explicitly approved on 13 November 2026, updates the relevant decision registers and Phase 6 review records, and identifies remaining conflicts. It does not revise technical specifications, approve an ERD, change the database inventory, or authorize implementation.

The repository contained pre-existing tracked modifications and untracked documents before this task. They were preserved. Technical review approval is recorded as completed and approved per the project context supplied for Phase 6A; this update did not repeat that review or perform new technical testing. Security/Privacy approval has not been provided and is not inferred.

## 2. Approved decisions

### 2.1 DB2-OD-002 / DB3-OD-007 — Permitted application lifecycle transitions

**Status:** Product Owner Approved
**Authority:** Product Owner
**Approval date:** 13 November 2026

Permitted transitions:

- SUBMITTED → UNDER_REVIEW.
- UNDER_REVIEW → SHORTLISTED or REJECTED.
- SHORTLISTED → UNDER_REVIEW, OFFERED or REJECTED.
- Returning from SHORTLISTED to UNDER_REVIEW requires a recorded reason.
- OFFERED → ACCEPTED, DECLINED, REJECTED or OFFER_EXPIRED under the separately approved offer-expiry rule.
- WITHDRAWN is terminal and initiated by the candidate.
- CANCELLED is terminal and restricted to an authorized organization action, such as an application created in error or an exceptional administrative circumstance.
- ACCEPTED, DECLINED, REJECTED and OFFER_EXPIRED are terminal.
- No ordinary transition out of any terminal state is permitted.

The existing approved rules remain: at most one active application per candidate profile/vacancy; SUBMITTED, UNDER_REVIEW, SHORTLISTED and OFFERED while awaiting response are active; withdrawal ends the active application; permitted post-withdrawal reapplication creates a new ID, independent snapshot, status history and assessment history only while the vacancy accepts applications; concurrent submissions must ultimately be prevented transactionally; retries must be idempotent.

**Original technical recommendation:** define explicit transition edges and actors; enforce allowed transitions in the service layer and a controlled database path, write status history atomically, use a unique active-application strategy for concurrency, and make retries idempotent.

**Alternatives considered in the technical review:** leave transition edges open; permit generic arbitrary status updates; or rely only on application-side pre-checks for uniqueness. These were not selected.

**Consequences:** business behavior and permitted transitions are approved. Database status values, transition guards, service authorization, API values, status history and concurrent uniqueness still require source-specification reconciliation. This decision does not authorize any index, constraint, column, migration or implementation.

**Remaining review:** Technical Lead review completed and approved; physical/API specification reconciliation remains. Security/Privacy review remains pending where access consequences apply. Specification reconciliation is required before ERD or implementation.

**Related earlier decisions:** DB2-OD-002 / DB3-OD-007 Phase 5C active-application, withdrawal and reapplication approval; DB2-OD-009 access revocation after withdrawal/final rejection.

### 2.2 DB2-OD-002 / DB3-OD-007 — Rejected application reconsideration

**Status:** Product Owner Approved
**Authority:** Product Owner
**Approval date:** 13 November 2026

A rejected application remains terminal. Where an organization authorizes reconsideration, create a new linked application with a new ID. Preserve the original rejected application, assessment, decision and history. Record the original application reference, reason, authorizing person and timestamp. Reconsideration does not reactivate, rewrite or automatically restore recruiter access to the original application. The process must be auditable and is distinct from ordinary post-withdrawal reapplication.

**Original technical recommendation:** preserve terminal application history and represent reconsideration as a separately linked new application with explicit authorization provenance.

**Alternatives considered:** reactivate/rewrite the rejected row; create a new independent row without a link; or create a linked new row. The approved outcome is the linked new row.

**Consequences:** this requires a durable relationship and audit representation in a future technical design; no field, table, constraint or API mechanism is selected or authorized here.

**Remaining review:** Technical Lead review completed and approved; linked-record and audit representation still requires source-specification reconciliation. Security/Privacy review remains pending for access to original and reconsidered records. Specification reconciliation is required before ERD or implementation.

**Related earlier decisions:** DB2-OD-002 / DB3-OD-007 Phase 5C condition that rejected applications may be resubmitted only after formal reopening or organization-authorized reconsideration; DB2-OD-009 limits ordinary access after final rejection.

### 2.3 DB2-OD-002 / DB3-OD-007 — Pending offers and offer expiry

**Status:** Product Owner Approved
**Authority:** Product Owner
**Approval date:** 13 November 2026

Every offer has an explicit response deadline. The recruiter issuing an offer specifies it; issue and expiry times are recorded. The candidate may accept or decline before expiry. An authorized recruiter may extend the deadline before expiry and must record a reason. If no response occurs before expiry, the application moves to distinct terminal status OFFER_EXPIRED. Expiry is not decline or rejection. A new offer requires an explicit authorized decision. The default response period remains configurable; no duration is approved.

**Original technical recommendation:** model deadline and extension as auditable offer lifecycle data, drive expiry to a distinct terminal state, keep the pending offer active for uniqueness, and make the default configurable.

**Alternatives considered:** no deadline; treating expiry as decline/rejection; or a distinct configurable-expiry outcome. The distinct OFFER_EXPIRED outcome was approved.

**Consequences:** the current physical schema/API status contracts do not yet represent OFFER_EXPIRED, offer issue/expiry, or extension history. These require specification reconciliation and technical design. No expiry duration, column, table, job or implementation is approved here.

**Remaining review:** Technical Lead review completed and approved; DB/API status, deadline, extension and expiry-processing representation requires source-specification reconciliation. Security/Privacy review remains pending where offer records/notifications affect personal information. Specification reconciliation is required before ERD or implementation.

**Related earlier decisions:** DB2-OD-002 / DB3-OD-007 Phase 5C rule that OFFERED remains active while awaiting response.

### 2.4 Vacancy reopening

**Status:** Product Owner Approved
**Authority:** Product Owner
**Approval date:** 13 November 2026
**Identifier:** No separate official decision ID assigned; recorded as a DB2-OD-002 / DB3-OD-007 related lifecycle decision.

Only an authorized organization administrator or recruitment manager may formally reopen a vacancy. Reopening permits new applications when the vacancy is accepting applications. Previously rejected candidates may submit a new application only where the organization formally reopened the vacancy. Reopening does not reactivate rejected, withdrawn, accepted or declined applications; existing records retain their status/history. Active-review applications remain accessible to authorized recruiters consistently with the approved vacancy-closure policy.

**Original technical recommendation:** model vacancy accepting/closed/reopened state separately from application state, serialize reopening with submission eligibility, and never reactivate an historical application.

**Alternatives considered:** reopen historical application rows; reopen vacancy and accept new application rows; or leave reopening undefined. The approved rule keeps historical rows unchanged and permits new rows when accepting.

**Consequences:** vacancy authorization, state/event audit and the rejected-candidate condition need to be reconciled with existing lifecycle and API specifications. No vacancy status field or reopening implementation is authorized.

**Remaining review:** Technical Lead review completed and approved; vacancy/application state and audit representation requires source-specification reconciliation. Security/Privacy review remains pending where access to retained applications is affected. Specification reconciliation is required before ERD or implementation.

**Related earlier decisions:** DB2-OD-002 / DB3-OD-007 previously approved condition permitting reconsideration when the organization authorizes it; DB2-OD-009 rule that vacancy closure alone does not revoke access to active-review applications.

**Unresolved cross-approval point:** the earlier DB2-OD-002 approval permits rejected reapplication after vacancy reopening **or** organization-authorized reconsideration. The Phase 6A vacancy-reopening decision says previously rejected candidates may submit a new application **only where** the vacancy has formally reopened, while the separate reconsideration decision expressly permits a new linked application when reconsideration is authorized. These conditions may conflict if reconsideration is authorized without reopening. This report preserves both approvals; Product Owner clarification is required before specification reconciliation. No precedence is inferred.

**Phase 6B resolution:** on 16 November 2026 the Product Owner explicitly approved exceptional reconsideration without formally reopening the vacancy, subject to authorized approval, a new linked application, preservation of the rejected original, and normal vacancy/eligibility checks. This follow-on decision resolves the ambiguity above without changing the original Phase 6A record. See the Phase 6B report.

**Transition-scope clarification at Phase 6A:** the explicit permitted-edge list did not state whether a candidate may withdraw an OFFERED application, did not list permitted CANCELLED source states, and did not specify persisted DRAFT applications. At that time, this record did not add those edges and called for Product Owner clarification. Those questions were resolved by the four Phase 6B approvals dated 16 November 2026, which are recorded in the follow-on report and cross-referenced above.

### 2.5 DB2-OD-010 — Candidate assessment challenges and corrections

**Status:** Product Owner Approved
**Authority:** Product Owner
**Approval date:** 13 November 2026

The candidate may challenge a disputed score, explanation or evidence on the approved summary for their own application. The challenge is recorded against the application and assessment version. An authorized reviewer investigates and may uphold the assessment, correct factual information, or request a new assessment. The outcome and explanation are recorded. A changed assessment uses a new assessment version; the previous version remains preserved. The candidate receives an outcome notification and appropriate explanation.

Candidates cannot directly edit completed results. Recruiters cannot silently overwrite them. A challenge does not automatically change application status. Candidate-facing responses must exclude confidential recruiter deliberations, internal security information and investigation signals. The previously approved summary fields/exclusions and independent candidate/recruiter authorization remain unchanged.

**Original technical recommendation:** use a formal challenge record linked to the application and assessment version; record reviewer, outcome and explanation; preserve old result; produce a linked immutable new assessment version when changed; notify the candidate using the approved candidate projection.

**Alternatives considered:** direct candidate edits; silent update of completed assessment; uphold/correct/request new assessment with preserved history. The latter workflow was approved.

**Consequences:** the current schema/API does not fully specify challenge storage, reviewer authorization, correction lineage or notification. Technical source reconciliation is required. This approval does not authorize a challenge table, result-version column, endpoint or implementation.

**Remaining review:** Technical Lead review completed and approved; challenge/result/API representation requires source-specification reconciliation. Security/Privacy review remains pending for candidate-facing disclosure, reviewer access and notification. Specification reconciliation is required before ERD or implementation.

**Related earlier decisions:** DB2-OD-010 Phase 5C controlled assessment summary, correction auditability and no silent overwrite; DB2-OD-025 recruiter notes remain excluded.

## 3. Cross-reference to earlier approvals

The eleven earlier approvals remain unchanged: DB2-OD-030, DB2-OD-031, DB2-OD-017, DB2-OD-019, DB2-OD-020, DB2-OD-025, DB2-OD-027, DB2-OD-002 / DB3-OD-007 (Phase 5C), DB2-OD-009, DB2-OD-010 (Phase 5C summary visibility), and DB2-OD-011. The lifecycle and challenge decisions above refine/reuse DB2-OD-002 / DB3-OD-007 and DB2-OD-010; they do not create new official decision IDs.

## 4. Governance and remaining issues

- Product Owner decisions: five approvals recorded above, all dated 13 November 2026.
- Technical Lead review: completed and approved per the Phase 6A project context. The prior technical review's validated recommendations remain; this recording did not repeat technical review or testing.
- Security/Privacy: separate review remains pending; no security/privacy approval is claimed.
- Specification reconciliation: pending. HF-DB-001/002/003/004, API, architecture and assessment specifications retain stale or conflicting terms.
- ERD approval: not authorized.
- Implementation: not authorized.
- Table inventory: remains 46. No table was added, removed or renamed.

Technical/source issues still requiring resolution include: reconcile approved lifecycle states with current DB/API status sets; represent offer issue/expiry/extensions; determine durable link/audit fields for reconsideration; map the Phase 6B-approved OFFERED withdrawal and cancellation boundaries; design persistent drafts without assuming an enum or table; define challenge persistence and immutable result lineage; and complete required Security/Privacy review for access, disclosure and retention. Product Owner clarifications recorded here were resolved by Phase 6B.

## 5. Documents updated

Updated:

- HF-DB-Phase-4-Approval-and-Decision-Matrix.md — canonical compact approval record; resolved Product Owner questions closed, remaining clarifications and technical gates retained.
- HF-DB-Phase-4-Product-Owner-Decision-Brief.md — current decision summary and link to the detailed Phase 6A record.
- HF-DB-Phase-5A-Remaining-Product-Owner-Decisions.md — subsequent-approval cross-reference; earlier approved outcomes preserved.
- HF-DB-Phase-5C-Product-Owner-Decision-Form.md — historical Phase 5C record points to the later lifecycle/challenge decision record.
- HF-DB-Phase-5C-Decision-Analysis.md — historical Phase 5C analysis points to later approvals and current review status.
- HF-DB-Phase-6-Technical-Validation-Summary.md.
- HF-DB-Phase-6-Database-Integrity-Review.md.
- HF-DB-Phase-6-Application-Lifecycle-Validation.md.
- HF-DB-Phase-6-Authorization-and-RLS-Review.md.
- HF-DB-Phase-6-Assessment-and-API-Review.md.
- HF-DB-Phase-6-Cross-Document-Traceability.md.
- HF-DB-Phase-6-Technical-Open-Decisions.md.
- HF-DB-Phase-6-Implementation-Readiness-Assessment.md.

Created:

- HF-DB-Phase-6A-Product-Owner-Decision-Recording-Report.md — detailed record of the five decisions and remaining governance issues.

## 6. Validation results

- All five decisions are recorded as Product Owner Approved, authority Product Owner, date 13 November 2026.
- Prior eleven approvals remain recorded and unchanged.
- OFFER_EXPIRED is recorded as a distinct terminal status; no duration is invented.
- Reconsideration uses a new linked application and preserves the rejected original.
- Withdrawal remains terminal.
- Vacancy reopening does not reactivate historical applications.
- Challenge outcomes preserve completed results; no silent overwrite is permitted.
- The vacancy-reopening versus authorized-reconsideration condition is explicitly flagged for Product Owner clarification rather than silently harmonized.
- The OFFERED-to-WITHDRAWN, CANCELLED source-state and DRAFT persistence questions are explicitly left open; no unapproved transition is introduced.
- Security/Privacy is not marked approved.
- The 46-table baseline is unchanged.
- No HF-DB-001/002/003/004, API, architecture, ERD, diagram, schema, SQL, migration or application source file was modified.
- Git whitespace validation and repository scope review are recorded in the completion response; no staging, commit or push occurred.

## 7. Recommended next phase

Conduct a controlled source-specification reconciliation after the Product Owner resolves the single identified reconsideration/reopening conflict and Security/Privacy completes its separate review. Then update the approved source specifications under a separate authorization, and only afterward prepare an ERD for approval. Do not proceed directly to implementation.
