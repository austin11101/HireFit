# HireFit — Phase 5C Product Owner Decision Form

| Document information | Details |
|---|---|
| Document ID | HF-DB-P5C-005 |
| Version | 1.2 |
| Status | Phase 5C decision record — four Product Owner approvals; later Phase 6A/6B decisions are cross-referenced |
| Date | 16 November 2026 |
| References | HF-DB-002 v1.2 §§13–15, 21, 24, 29; HF-DB-003 v1.1 §§6, 10; HF-API-001 v2.0 §§11–12, 18–19; HF-SEC-001 v2.0 §§8, 13, 15; Phase 5C Decision Analysis |

This form records the Product Owner's explicit approval of all four recommendations and their stated conditions on 13 November 2026. It remains the historical Phase 5C record. **Subsequent decision record:** On 13 November 2026 the Product Owner approved explicit lifecycle transitions, rejected-application reconsideration, offer expiry, vacancy reopening and a formal assessment challenge workflow. These refine DB2-OD-002/DB3-OD-007 and DB2-OD-010; see HF-DB-Phase-6A-Product-Owner-Decision-Recording-Report.md and the Phase 4 Approval and Decision Matrix. Do not use the earlier pending-review snapshots below as current status. The Technical Lead review is completed and approved per project context; Security/Privacy remains separate and pending where applicable. Specification reconciliation and implementation authorization remain outstanding.

## Decision 1 — DB2-OD-002 / DB3-OD-007: Application withdrawal and reapplication

**Business question:** May a candidate submit again after withdrawing, and how should each application be preserved?

**Current approved requirements:** Submitted candidate/CV/version/vacancy context is immutable (HF-DB-002 §§13.1, 19.5, 24.3). Status history is immutable (§13.2). Prior to this PO decision, duplicate/withdrawal/reapplication rules and active uniqueness were open (HF-DB-003 §6.5; DB2 §13.1).

**Recommended outcome:** At most one active application per candidate/vacancy. Withdrawal ends that active application. If the vacancy remains open and accepting applications, a later submission creates a new application record/snapshot; prior history and assessments stay with the prior record. Reject a new submission if vacancy is not accepting applications. Do not reactivate or overwrite the withdrawn row.

**Alternatives:** (A) one lifetime application/no reapply; (B) one active application and new row after withdrawal; (C) reactivate prior record; (D) allow concurrent duplicates.

**Consequences:** Affects active uniqueness, concurrency/idempotency, API duplicate responses, vacancy-state checks and history. No new entity is presently required. ERD topology generally unaffected; implementation blocked pending decision and TL review.

**Decision status:** Product Owner Approved
**Decision authority:** Product Owner
**Approval date:** 13 November 2026
**Approved outcome:** At most one active application per candidate profile and vacancy. Withdrawal ends that active application. A later permitted submission creates a new application record.
**Approved active states:** `submitted`, `under_review`, `shortlisted`, and `offered` while awaiting the candidate's response.
**Approved inactive states:** `withdrawn`, `rejected`, `accepted`, `declined`, and `cancelled`, subject to final lifecycle transition validation. A pending offer remains active and blocks another application to that vacancy.
**Additional approved conditions:** Withdrawal is terminal for that application; do not reactivate it. Reapplication is allowed only while the vacancy accepts applications and creates a new application ID, immutable snapshot, status history and assessment history. Reject reapplication to the same vacancy after rejection unless the organization formally reopens the vacancy or authorizes reconsideration. Concurrent submissions must be prevented transactionally with an appropriate uniqueness strategy, subject to Technical Lead validation. Network retries must be idempotent. A new application does not restore recruiter access to the withdrawn application.
**Technical Lead validation:** Pending, including active-state mapping, lifecycle compatibility, transactional enforcement, uniqueness strategy, concurrency and idempotency.
**Security/Privacy review:** Pending where applicable.
**Implementation authorization:** Not granted.

## Decision 2 — DB2-OD-009: Recruiter access after withdrawal

**Business question:** What recruiter access remains after a candidate withdraws?

**Current approved requirements:** Withdrawal, access revocation and deletion are distinct; retained versions remain traceable where retention is lawful (HF-SEC-001 §§13.1, 13.4). Access is application/purpose/membership/permission scoped, with revocation (HF-DB-003 §§10.2–10.3; HF-API-001 §18.3).

**Recommended outcome:** Immediately revoke ordinary recruiter review/download and new assessment access. Retain snapshots/history only under approved retention rules; restricted access for a lawful purpose must use approved roles and be audited. No invented retention periods or automatic deletion.

**Alternatives:** (A) immediate ordinary-access revocation with restricted retention access; (B) limited recruiter read-only window; (C) normal recruiter access continues; (D) immediate deletion of all records.

**Consequences:** Defines API authorization, tokens/cache/background jobs, retained access roles and audit. No new entity is necessarily required. ERD generally unaffected; implementation blocked. Security/Privacy review required; no legal determination is implied.

**Decision status:** Product Owner Approved
**Decision authority:** Product Owner
**Approval date:** 13 November 2026
**Approved outcome:** Immediately revoke ordinary recruiter access after withdrawal; permit restricted retention access only for an approved purpose.
**Approved conditions:** Withdrawal ends ordinary viewing, downloading, new assessment access and ordinary recruitment use. Application snapshots, assessment records and status history are not automatically deleted. Retained records are accessible only to specifically authorized roles for approved purposes; access must be auditable and retained data must not be reused for another recruitment assessment. Final rejection ends ordinary recruiter assessment and review access. Vacancy closure alone does not revoke ordinary access to existing applications still under active review. Withdrawal, access revocation and deletion remain distinct. Do not infer a retention duration or legal retention conclusion. Evaluate authorization at each read, download, assessment and background-job boundary.
**Technical Lead validation:** Pending for service/database enforcement and lifecycle integration.
**Security/Privacy review:** Pending for restricted retained access, purposes and retention policy.
**Implementation authorization:** Not granted.

## Decision 3 — DB2-OD-010: Candidate visibility of recruiter assessments

**Business question:** Which recruiter-generated assessment information can a candidate see?

**Current approved requirements:** Assessments are evidence-based, versioned, immutable after completion; corrections preserve prior results (HF-API-001 §§12.6–12.7). Candidate/recruiter access must respect respective permissions (§18.4). Recruiter notes remain excluded from MVP by approved DB2-OD-025.

**Recommended outcome:** Provide a controlled candidate summary for the candidate’s own application assessment (approved score/coverage/evidence/uncertainty fields and correction route); exclude recruiter deliberations, confidential organization information and security/moderation/fraud information.

**Alternatives:** (A) no candidate visibility; (B) controlled summary; (C) full permitted result.

**Consequences:** Requires candidate-specific API projection, field-level access, post-withdrawal access policy and correction workflow. No new entity is necessarily required. ERD generally unaffected; implementation blocked. Does not authorize recruiter notes.

**Decision status:** Product Owner Approved
**Decision authority:** Product Owner
**Approval date:** 13 November 2026
**Approved outcome:** Provide a controlled candidate-facing summary of the assessment belonging to the candidate's own application.
**Candidate-visible:** Assessment completion date; approved overall match score and category scores; evidence coverage; relevant evidence-based explanations; missing or uncertain evidence; assessment version and source context.
**Excluded:** Internal recruiter deliberations; confidential organization information; other candidates' information; fraud/security investigation signals; moderation/abuse-detection information; internal security metadata; recruiter notes (excluded from MVP under DB2-OD-025).
**Approved conditions:** Authorize candidate access only to their own application and assessment; authorize candidate and recruiter independently. Candidate access to their own approved assessment summary may continue after withdrawal, subject to retention and account-access policies. Corrections/challenges create an auditable correction or new assessment version; do not silently overwrite a completed assessment. A match score is not a hiring decision. Missing evidence is not proof the candidate lacks a skill or experience.
**Technical Lead validation:** Pending for response projection, access checks, correction/versioning and source-context behavior.
**Security/Privacy review:** Pending for disclosure boundary and post-withdrawal access.
**Implementation authorization:** Not granted.

## Decision 4 — DB2-OD-011: Candidate sharing outside application workflows

**Business question:** Is general-purpose sharing outside an application required for MVP?

**Current approved requirements:** Candidate data is private by default; application access is purpose-scoped; explicit sharing, where supported, records recipient, purpose and scope with expiry/revocation (HF-SEC-001 §§15.1–15.4). Application access does not imply a general grant (HF-DB-002 §14.1).

**Recommended outcome:** Defer general-purpose outside-application sharing in MVP. If introduced later, use the existing grant model with explicit consent, named individual or organization recipient, purpose, exact CV/version and scope, expiry, revocation and read-time authorization. Add no table without demonstrated need.

**Alternatives:** (A) defer sharing; (B) named individual grants; (C) named organization grants; (D) both as separate grants with independent authorization.

**Consequences:** Deferral keeps application submission as recruiter access path. Enabling sharing uses existing candidate_sharing_grants unless a validated requirement proves its shape inadequate; separately assess downloads, assessment/report scope, audit, revocation and closure. ERD may show existing table; physical change is conditional. Implementation blocked pending PO and Security/Privacy/TL review.

**Decision status:** Product Owner Approved
**Decision authority:** Product Owner
**Approval date:** 13 November 2026
**Approved outcome:** Defer general-purpose candidate sharing outside application workflows from MVP.
**Approved conditions:** Existing `candidate_sharing_grants` remains documented as a future capability; it is not removed from the physical design. Application-based access and sharing-grant access are independent authorization mechanisms. Application submission never automatically creates a sharing grant. Any future enablement requires explicit Product Owner approval and Security/Privacy review, and a proposal must assess recipient, purpose, data scope, CV/version restrictions, expiry, revocation, audit and read-time authorization. No additional database table is approved by this decision.
**Technical Lead validation:** Pending for future grant model/API only if the capability is proposed.
**Security/Privacy review:** Pending before any future sharing enablement.
**Implementation authorization:** Not granted.

## Approval boundary

All four Product Owner decisions are recorded as approved on 13 November 2026. Technical Lead validation and Security/Privacy review remain pending where applicable. These approvals do not authorize schema, ERD, API or application-code changes or implementation.

# Phase 6B cross-reference — 16 November 2026

Four additional Product Owner lifecycle clarifications were approved on 16 November 2026 and are recorded in HF-DB-Phase-6B-Final-Product-Owner-Decision-Recording-Report.md and the Phase 4 Approval and Decision Matrix. This historical Phase 5C form is not replaced; the Phase 6B approvals do not modify technical specifications or authorize implementation.

