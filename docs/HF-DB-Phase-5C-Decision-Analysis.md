# HireFit — Phase 5C Decision Analysis

| Document information | Details |
|---|---|
| Document ID | HF-DB-P5C-001 |
| Version | 1.2 |
| Status | Phase 5C decision analysis — four Product Owner approvals; later Phase 6A/6B decisions are cross-referenced |
| Date | 16 November 2026 |
| Baseline | HF-DB-001 v2.1; HF-DB-002 v1.2; HF-DB-003 v1.1; HF-DB-004 v1.1; HF-API-001 v2.0; HF-ME-001 v2.0; HF-SEC-001 v2.0 |

## 1. Scope and status boundary

This document analyzes DB2-OD-002/DB3-OD-007, DB2-OD-009, DB2-OD-010 and DB2-OD-011. Their recommendations below were explicitly approved by the Product Owner on 13 November 2026, subject to the stated conditions. The seven prior Product Owner approvals (DB2-OD-030/031/017/019/020/025/027) remain unchanged. Later Phase 6A and Phase 6B decisions refine lifecycle and candidate challenge details; see the Phase 6A and Phase 6B reports and the Phase 4 Approval and Decision Matrix. The four Phase 6B clarification questions are closed; physical/API reconciliation remains pending. Technical Lead review was completed and approved previously; Security/Privacy remains pending where applicable; implementation is not authorized.

## 2. Evidence from current requirements and design

- **Application submission and versions:** HF-API-001 v2.0 §§11.1–11.3 exposes candidate apply/withdraw and organization-scoped recruiter application endpoints. HF-DB-002 v1.2 §§13.1, 19.5 and 24.3 pins candidate, CV identity/version, vacancy/version and organization at submission; these snapshot fields are immutable. §13.2 defines immutable application status history.
- **Duplicate policy:** HF-DB-002 v1.2 §13.1 has no active-application unique index because duplicate policy is not approved. HF-DB-003 v1.1 §6.5 explicitly leaves multiple submissions, withdrawal/resubmission, reopening and duplicate handling open, and prohibits a unique partial index until resolved. DB3-OD-007 repeats the dependency.
- **Access after withdrawal:** HF-DB-002 v1.2 §§21, 24.3, 24.5 and HF-DB-003 v1.1 §§10.2–10.3 require access re-evaluation/revocation, retention-aware handling and no automatic erasure. They do not define recruiter operations allowed after withdrawal. HF-SEC-001 v2.0 §§13.1, 13.4 likewise distinguish withdrawal, access revocation and deletion, leaving access to the approved policy.
- **Recruiter assessment presentation:** HF-API-001 v2.0 §§12.5–12.7 describes result fields, evidence explanations and immutable versioned outcomes. §18.4 requires candidate/recruiter access to respect their respective permissions. It does not settle whether candidates receive a recruiter assessment or which fields are disclosed; API §19 item 14 leaves this open. HF-SEC-001 v2.0 §§10–11 require transparency, correction, evidence and human decision authority, not unrestricted disclosure of internal deliberation.
- **Sharing:** HF-DB-002 v1.2 §§14.1, 19.7, 21.5 and 24.5 defines an explicit, revocable grant with exactly one individual or organization recipient, purpose, access scope, one CV/version, expiry/revocation and read-time authorization. Application access does not create a general sharing grant (§14.1). HF-SEC-001 v2.0 §§15.1–15.4 requires private-by-default, no unrestricted recruiter search, and recipient, purpose, information, authorization and expiry/revocation where supported. MVP outside-sharing scope remains open (HF-API-001 v2.0 §19 item 11).
- **MVP access boundary:** HF-SEC-001 v2.0 §8.4 limits recruiter access to application purpose or explicitly supported sharing, with active membership and permission checks. DB2-OD-017 is approved: organization-level membership/permissions for MVP and no per-vacancy assignment. Membership alone does not grant every candidate document.

## 3. DB2-OD-002 / DB3-OD-007 — Withdrawal and reapplication

### Original recommendation — approved by Product Owner

Allow at most one active application per candidate profile and vacancy. Withdrawal ends that active application. If the vacancy remains open and accepting applications, a subsequent submission creates a **new application row** with a new immutable snapshot and status history; it does not reactivate or overwrite the withdrawn record. If the vacancy is closed, paused, filled, expired or otherwise not accepting applications, reject a new submission. The exact vacancy states permitting submission must align with the API lifecycle before implementation.

### Alternatives

1. **One lifetime application per candidate/vacancy:** simplest uniqueness, but withdrawal permanently prevents resubmission.
2. **One active application; new record after withdrawal (recommended):** preserves audit history and permits another submission while the vacancy is open; requires a definition of active states.
3. **Reactivate the prior row:** preserves one row but mutates withdrawn history and risks changing historical context; not recommended.
4. **Allow multiple simultaneous applications:** supports distinct attempts but creates duplicate-review and scoring ambiguity; not recommended absent a specific need.

### Operational details to settle

- Define active states for uniqueness, including whether rejected/offered states block another submission.
- Treat network retries with an idempotency key or equivalent deduplication; a genuine new attempt after withdrawal must use a new record.
- Check concurrent submissions for the same candidate/vacancy and vacancy acceptance state transactionally; a unique partial index is possible only after status semantics are approved.
- Withdrawal is an authorized transition recorded in application status history; decide reversibility. Recommendation: do not reverse in place; a new submission is a new record.
- Check vacancy acceptance atomically during submission. Existing submitted applications retain their exact vacancy version.
- No additional entity is required by the recommended rule. Status history alone does not enforce uniqueness or concurrency.

**Consequences:** Business: clear retry/reapplication behavior and preserved history. Database: active-state uniqueness, indexes and concurrency-safe constraints remain to be designed. API: define idempotent submit, duplicate response, withdraw, reapply and closed-vacancy errors. ERD: ordinarily nonblocking because edges do not change; implementation is blocked until policy and enforcement are resolved.

## 4. DB2-OD-009 — Recruiter access after withdrawal

### Original recommendation — approved by Product Owner

Immediately end ordinary recruiter review access when an application is withdrawn. Retain application snapshots, status history, completed assessments and audit records only according to an approved retention basis. Permit access to retained records only through a separately approved restricted purpose, role and workflow; retained access must not authorize new assessments or renewed recruitment use. This is not a legal conclusion or retention-period proposal.

### Alternatives

1. **Immediate ordinary-access revocation with restricted retention access (recommended):** candidate information leaves active review while retained records are available only to narrowly authorized roles where approved.
2. **Recruiter read-only access for a defined window:** preserves dispute context but needs PO-defined duration and Security/Privacy basis.
3. **Normal recruiter access continues:** simpler operationally but may conflict with expectations and purpose limitation; not recommended without explicit basis.
4. **Delete all records immediately:** not recommended; conflicts with immutable history and may disregard lawful retention obligations.

Classify access separately for active, withdrawn, rejected, offered and vacancy-closed applications. Rejection or vacancy closure does not automatically equal withdrawal; decide whether ordinary review access ends at each terminal state. Candidate access to their submission/history may continue while recruiter review is restricted. Assessment visibility is separately decided under DB2-OD-010.

Recalculate service authorization on every read, download, assessment creation and background-job execution. Revocation should invalidate links/tokens where possible, limit cache lifetime, stop queued work lacking purpose, and audit denied/retained access. RLS is defense in depth, not the sole policy engine. Account closure/retention decisions DB2-OD-026/008/028 and approved organization-role scope DB2-OD-017 are dependencies.

Database: likely existing application state/timestamps and access joins; no new table is established as necessary. Explicit restricted-access grants/events require demonstrated need. ERD: nonblocking unless the model introduces a new relation; implementation is blocked until access and retention policy are approved.

## 5. DB2-OD-010 — Candidate visibility of recruiter assessments

### Original recommendation — approved by Product Owner

Offer candidates a controlled summary for recruiter assessments associated with their own application, with disclosure of overall/category results, coverage, relevant evidence and uncertainty only if approved. Do not expose internal recruiter deliberations, confidential organization information, security/moderation/fraud signals or another candidate’s information. Preserve immutable source/result snapshots. A correction/challenge route must create an auditable correction or new result rather than overwrite a completed assessment.

### Information boundary

1. **Candidate-visible (recommended summary):** status/completion date; approved overall/category results; coverage and mandatory gaps; evidence-backed explanation including uncertainty and relevant source/version; decision-support notice; correction/challenge route. Exact fields remain a PO decision.
2. **Recruiter-only:** organization-specific review context and internal deliberation, if in scope. Recruiter notes remain excluded from MVP under approved DB2-OD-025.
3. **Security/moderation/fraud restricted:** access-control decisions, security events, fraud indicators and investigations; visible only to authorized roles.

### Alternatives and consequences

- **No candidate visibility:** lowest disclosure but weakens transparency/correction; needs another correction process.
- **Controlled summary (recommended):** supports understanding and correction while withholding confidential material; requires response projection and field-level authorization.
- **Full recruiter result:** more transparent but risks disclosing internal or third-party information; not recommended as default.

On withdrawal/closure, candidate access to their own assessment must be decided independently from recruiter access and retention. Completed assessments remain immutable and version-pinned (HF-DB-002 §24.4; HF-API-001 §12.7). ERD is generally nonblocking; implementation is blocked until visibility fields, access policy and correction workflow are decided.

## 6. DB2-OD-011 — Sharing outside applications

### Original recommendation — approved by Product Owner

Defer general-purpose sharing outside applications for MVP. Application-based access is the defined recruiter path and is sufficient unless a specific user story requires independent sharing. If later introduced, use the existing candidate sharing grant model first: explicit consent, one named authorized recipient (individual or organization), purpose, specific CV/version and scope, expiry, revocation, active-membership/permission checks and authorization on each access. Do not share recruiter assessment results unless separately scoped and approved. Do not add a table without a demonstrated requirement.

### Alternatives

1. **Defer outside-application sharing (recommended):** retain application submission as the recruiter access path; no new relation.
2. **Enable named-user grants:** current individual recipient path; deny if account is inactive.
3. **Enable named-organization grants:** current organization recipient path; every read requires active recipient membership and permission.
4. **Enable both recipient types in one grant:** incompatible with v1.2 exactly-one-recipient constraint; separate grants may be considered if explicitly approved.

Grant access is not application access and must not be created automatically by submission. Current grant targets one CV version; whether profile fields, evidence, reports or assessments are shareable is unresolved. Downloads/copies cannot reliably be recalled; platform revocation can block future access. Account closure, retention and audit remain governed by DB2-OD-026/008/028. Privacy review must approve consent text, lawful basis and disclosure; no legal compliance claim is made here.

Database: existing table supports either recipient, JSONB scope, dates and CV-version ownership; TL must assess scope semantics. ERD: no new table recommended; existing grant may be drawn as a proposed capability. If sharing is deferred, it remains a physical relation in the ERD but not an enabled product capability. Implementation is blocked until MVP scope and recipient/access contract are reviewed.

## 7. Cross-decision consistency and recommendation dependencies

- Reapplication after withdrawal must not restore access to the old application; a new submission has a new ID/snapshot and independent access state.
- Withdrawal access policy controls authorization; retention controls storage duration. Neither implies deletion.
- Candidate visibility of recruiter assessment is independent of recruiter access after withdrawal; candidate and recruiter permissions can diverge.
- Reapplication creates new assessment history; completed prior assessments remain tied to the old application/version.
- Application access is organization-scoped and purpose-bound; organization membership/permissions do not alone grant every candidate record.
- Sharing grants are independent from applications; revoking one grant must not revoke access justified by an active application, and withdrawal must not automatically revoke an independently valid grant unless terms require it.
- RLS policies must reflect service authorization; neither application status nor grant status alone is a complete authorization check.

## 8. Product Owner decision status

## 8. Product Owner approval and conditions

All four decisions below are **Product Owner Approved**, authority Product Owner, approval date **13 November 2026**. These decisions are policy approvals only.

### DB2-OD-002 / DB3-OD-007 — Approved conditions

- Active states are `submitted`, `under_review`, `shortlisted`, and `offered` while awaiting the candidate's response. `withdrawn`, `rejected`, `accepted`, `declined`, and `cancelled` are not active, subject to final lifecycle transition validation.
- A pending offer stays active and blocks another application to that vacancy.
- Withdrawal is terminal; do not reactivate the application. Reapplication while a vacancy accepts applications creates a new ID, immutable snapshot, status history and assessment history.
- Reapplication after rejection is prohibited unless the organization formally reopens the vacancy or authorizes reconsideration. A new application does not restore recruiter access to the withdrawn one.
- Concurrent submissions require transactional prevention and an appropriate uniqueness strategy, subject to Technical Lead validation. Network retries must be idempotent.
- Technical Lead validation remains pending for state mapping, lifecycle compatibility, uniqueness/concurrency and idempotency. Implementation is not authorized.

### DB2-OD-009 — Approved conditions

- Withdrawal immediately ends ordinary recruiter viewing, downloads, new assessments and ordinary recruitment use. Application snapshots, assessment records and status history are not automatically deleted.
- Retained records are limited to specifically authorized roles and approved purposes; restricted access is auditable and retained records cannot be reused for another recruitment assessment.
- Final rejection ends ordinary recruiter assessment/review access. Vacancy closure alone does not revoke ordinary access to existing applications still under active review.
- Withdrawal, access revocation and deletion remain distinct. No retention duration or legal retention conclusion is approved.
- Authorization is evaluated at reads, downloads, assessments and background jobs. Security/Privacy review remains pending for restricted access and retention; TL validation remains pending. Implementation is not authorized.

### DB2-OD-010 — Approved conditions

- The candidate sees only a controlled summary for their own application's assessment: completion date, approved overall/category scores, evidence coverage, relevant evidence-based explanations, missing/uncertain evidence, assessment version and source context.
- Exclude internal recruiter deliberations, confidential organization information, other candidates' information, fraud/security investigation signals, moderation/abuse-detection information, internal security metadata and recruiter notes (excluded from MVP under DB2-OD-025).
- Candidate and recruiter access are authorized independently. The candidate's own approved summary may remain accessible after withdrawal subject to retention/account-access policies.
- Corrections/challenges create an auditable correction or new assessment version; never silently overwrite a completed assessment. A score is not a hiring decision; missing evidence is not proof of lack of experience.
- TL validation remains pending for response projection/access/versioning; Security/Privacy review remains pending for disclosure and post-withdrawal access. Implementation is not authorized.

### DB2-OD-011 — Approved conditions

- General-purpose outside-application sharing is deferred from MVP. The existing `candidate_sharing_grants` remains documented as a future capability; no table is removed.
- Application access and grant access remain independent; submission does not create a grant.
- Future enablement requires explicit Product Owner approval and Security/Privacy review, including recipient, purpose, data scope, CV/version restrictions, expiry, revocation, audit and read-time authorization.
- No additional table is approved. TL validation remains pending if a future capability is proposed; Security/Privacy review is required before future enablement. Implementation is not authorized.

See the [Product Owner Decision Form](HF-DB-Phase-5C-Product-Owner-Decision-Form.md) for the auditable historical decision record. Where its wording is outdated or conflicts with approved HF-SRS-001 v2.0 and HF-US-001 v2.0, those current requirements documents provide guidance. This analysis is not a technical/security sign-off or implementation authorization.

