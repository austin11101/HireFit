# HireFit — Phase 6B Final Product Owner Decision Recording Report

| Document information | Details |
|---|---|
| Document ID | HF-DB-P6B-001 |
| Version | 1.0 |
| Date | 16 November 2026 |
| Status | Four Product Owner approvals recorded; technical reconciliation pending; no ERD or implementation authorization |
| Approval authority | Product Owner for the four decisions below |
| Review boundary | Technical Lead review completed and approved previously; Security/Privacy remains separate and pending where applicable |
| Scope | Controlled documentation update only |

## 1. Purpose and scope

This report records four Product Owner decisions explicitly approved on 16 November 2026, closes only their corresponding clarification questions, and consolidates the Product Owner decision baseline for later Phase 7 planning. It does not authorize or perform technical specification reconciliation, ERD approval, schema changes or implementation.

## 2. Decisions approved on 16 November 2026

All four decisions have status **Product Owner Approved**, with approval authority Product Owner and approval date 16 November 2026.

### 2.1 Exceptional reconsideration without vacancy reopening

An authorized organization administrator or recruitment manager may approve exceptional reconsideration of a rejected application without formally reopening the vacancy. Reconsideration creates a new linked application with a new application ID. The original rejected application remains terminal and unchanged. Normal vacancy and eligibility checks apply to the new application. Record the reconsideration reason, authorizing person and timestamp. Do not automatically restore recruiter access to the original. This exceptional process is distinct from ordinary reapplication. Existing withdrawal-based reapplication rules are unchanged.

**Related decisions:** DB2-OD-002 / DB3-OD-007; DB2-OD-009. **Technical work:** reconcile the link, authorization/audit representation, and application/API behavior. Security/Privacy review remains pending where access is affected.

### 2.2 Candidate withdrawal after offer

Candidates may withdraw from `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` or `OFFERED`. Withdrawal after an offer is allowed only before acceptance and requires candidate confirmation. It is immediate and terminal. Record withdrawal time and initiating actor, notify the organization, and revoke ordinary recruiter access immediately under DB2-OD-009. The original application cannot be reactivated. After acceptance, subsequent employment or contract withdrawal is outside the application lifecycle.

**Related decisions:** DB2-OD-002 / DB3-OD-007; DB2-OD-009. **Technical work:** reconcile permitted transitions, confirmation/notification, history and read/download/worker revocation. Security/Privacy remains pending where applicable.

### 2.3 Organization-initiated cancellation

Cancellation is permitted only from `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` or `OFFERED`, and only by an authorized organization administrator or recruitment manager for legitimate exceptional administrative circumstances. Examples include system-error duplicates, submission against the wrong vacancy, or an administratively invalidated recruitment process. Fraudulent or invalid submissions may be cancelled only where appropriate under an approved policy. A reason is mandatory; record actor, timestamp and previous status. Notify the candidate where appropriate. Cancellation is not a substitute for rejection.

Cancellation is prohibited from `ACCEPTED`, `DECLINED`, `REJECTED`, `WITHDRAWN` and `OFFER_EXPIRED`. No permission beyond the four approved source states is implied.

**Related decisions:** DB2-OD-002 / DB3-OD-007; DB2-OD-009. **Technical work:** reconcile exact transition, actor and audit representation and associated access consequences. Security/Privacy remains pending where applicable.

### 2.4 Persistent application drafts

Persistent application drafts are included in MVP. Candidates may save incomplete applications and continue later. Drafts are private to the candidate and editable/deletable by their owner. They are not submitted applications, create no recruiter access or assessment records, do not block submission to the same vacancy, and do not consume the one-active-application-per-candidate/vacancy allowance. Explicit submission triggers normal validation and eligibility checks and creates the immutable submission snapshot. Draft inactivity expiry must be configurable; no hardcoded duration is approved.

`DRAFT` is a separate pre-submission concept. This approval does not automatically add it to the submitted application status enum or submitted-application lifecycle, and does not decide whether it requires a separate table. Physical implementation remains a later technical design question.

**Related decisions:** DB2-OD-002 / DB3-OD-007. **Technical work:** reconcile API, privacy/access behavior, expiry handling and physical representation. Security/Privacy review remains pending where applicable.

## 3. Earlier Product Owner approvals preserved

The earlier eleven approved decision IDs remain intact: DB2-OD-030, DB2-OD-031, DB2-OD-017, DB2-OD-019, DB2-OD-020, DB2-OD-025, DB2-OD-027, DB2-OD-002 / DB3-OD-007 (Phase 5C), DB2-OD-009, DB2-OD-010 and DB2-OD-011. The five Phase 6A decisions dated 13 November 2026 also remain approved: explicit lifecycle transitions, linked rejected-application reconsideration, offer deadlines/expiry, vacancy reopening, and candidate assessment challenges/corrections. Phase 6B adds four clarifications and does not downgrade, delete or reinterpret any prior approval.

## 4. Closed Product Owner clarification items

1. Exceptional reconsideration may proceed without formal vacancy reopening under the authorized and auditable conditions in §2.1.
2. Candidate withdrawal is permitted from `OFFERED` before acceptance, with confirmation and terminal withdrawal behavior.
3. Organization cancellation is limited to the four active source states in §2.3; terminal states are prohibited.
4. Persistent candidate drafts are included in MVP as a distinct pre-submission concept under §2.4.

These are closed as Product Owner questions only. Technical model and API questions remain open.

## 5. Documents updated and created

- Created `HF-DB-Phase-6B-Final-Product-Owner-Decision-Recording-Report.md`.
- Updated `HF-DB-Phase-4-Product-Owner-Decision-Brief.md` and `HF-DB-Phase-4-Approval-and-Decision-Matrix.md` as the central decision baseline.
- Updated `HF-DB-Phase-5A-Remaining-Product-Owner-Decisions.md`, `HF-DB-Phase-5C-Decision-Analysis.md` and `HF-DB-Phase-5C-Product-Owner-Decision-Form.md` with status/cross-references while preserving their historical decisions.
- Updated `HF-DB-Phase-6A-Product-Owner-Decision-Recording-Report.md`, `HF-DB-Phase-6-Technical-Open-Decisions.md`, `HF-DB-Phase-6-Application-Lifecycle-Validation.md`, `HF-DB-Phase-6-Cross-Document-Traceability.md`, `HF-DB-Phase-6-Assessment-and-API-Review.md`, `HF-DB-Phase-6-Authorization-and-RLS-Review.md`, `HF-DB-Phase-6-Database-Integrity-Review.md`, `HF-DB-Phase-6-Implementation-Readiness-Assessment.md` and `HF-DB-Phase-6-Technical-Validation-Summary.md` to close only resolved Product Owner questions and preserve technical/security gates.

## 6. Remaining reviews and specification reconciliation

- **Product Owner:** the four Phase 6B clarification items are closed. No new Product Owner approval is inferred for any technical representation.
- **Technical Lead:** the Phase 6 review was completed and approved previously. Mapping the newly approved lifecycle edges, cancellation audit, linked reconsideration and persistent drafts into source specifications remains a separate reconciliation task; no new technical validation or testing was performed here.
- **Security/Privacy:** remains pending where applicable, including private draft access, post-withdrawal access revocation, notifications, audit and retention. No Security/Privacy approval is claimed.
- **Specification reconciliation:** pending across HF-DB-001/002/003/004 and related API/architecture/security documents. Preserve the distinction between draft pre-submission data and submitted applications; do not silently add `DRAFT` to the submitted status enum.
- **ERD approval:** not authorized.
- **Implementation:** not authorized.
- **Physical inventory:** remains at the 46-table baseline. No table, column, constraint, index or relationship was added or approved by this record.

## 7. Validation results

- All four decisions are recorded as Product Owner Approved with the date 16 November 2026.
- Earlier eleven decisions and five Phase 6A approvals remain recorded as approved.
- Withdrawal remains terminal; `OFFERED` withdrawal before acceptance is expressly included.
- Cancellation is restricted to the four approved active states and prohibited from the listed terminal states.
- Reconsideration creates a new linked application and never reactivates or rewrites the rejected original.
- Persistent drafts are separate from submitted applications, do not consume active uniqueness and do not imply a new table or status enum value.
- `OFFER_EXPIRED` remains a distinct terminal state from `DECLINED`.
- Security/Privacy is not marked approved; technical reconciliation, ERD approval and implementation remain pending/unauthorized.
- No authoritative technical specifications, diagrams, ERDs, schemas, migrations, SQL, seeders or application code were changed. The 46-table baseline is unchanged.
- Git status and the updated decision records were inspected; `git diff --check` and the edited-document whitespace scan passed. Existing tracked and untracked work was preserved. No files were staged; no commit or push occurred.

## 8. Recommended next phase

Proceed to a separately authorized, controlled technical specification reconciliation that maps the approved decisions to logical, physical, API, architecture and security documents. Preserve prior Technical Lead approval as a review record without claiming new tests. Complete the separate Security/Privacy review where applicable. Only after reconciliation and required reviews should an authoritative ERD be prepared for approval. Obtain explicit implementation authorization separately; Phase 6B grants none.
