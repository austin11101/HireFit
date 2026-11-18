# HireFit — Phase 9A Product Owner Decision Briefs

**Date:** 18 November 2026  
**Status:** PO-PACK-01/02 decided; PO-PACK-03 remains open  
**Requirements authority:** HF-SRS-001 v2.1 and HF-US-001 v2.2, controlled Product Owner-approved revisions dated 18 November 2026

These briefs preserve decision history and open choices. Historical Phase 5C recommendations are not treated as approvals. PO-PACK-01 and PO-PACK-02 are recorded in their respective [decision records](PHASE-9A-PO-PACK-01-DECISION-RECORD.md) and [PO-PACK-02 decision record](PHASE-9A-PO-PACK-02-DECISION-RECORD.md). PO-PACK-03 remains open; its recommendation is advice, not a decision. HF-SRS-001 v2.1 and HF-US-001 v2.2 are the controlled requirements revisions.

## PO-PACK-01 — Recruiter assessment access after final rejection

### Source evidence and issue

- **SRS v2.0 §5.7, application lifecycle and access:** final rejection ends ordinary recruiter review access; assessment access after rejection is left for Product Owner decision. (See also FR-114 and FR-115 for authorized review and status changes.)
- **HF-US-001 v2.0 (superseded) US-050 note and §20 item 11:** US-050 treated the outcome as open and §20 item 11 retained an older comparison. Controlled HF-US-001 v2.1 now reconciles those passages to this approved decision. The historical Phase 5C recommendation is not governing.
- Withdrawal policy is distinct: US-051 acceptance criterion 4 explicitly revokes ordinary recruiter viewing, download, new assessment access and recruitment use after withdrawal. Do not transfer that rule automatically to rejection.

### Options and consequences

| Option | Outcome | Business / technical / privacy consequence |
|---|---|---|
| A | Final rejection ends both ordinary review and recruiter access to the assessment and its supporting evidence. | Least-privilege endpoint; simpler revocation and cache/job handling. Recruiters cannot inspect retained assessment material after rejection except independently authorized audit/legal access. Candidate-facing own-summary policy remains separate. |
| B | Ordinary review ends, but specified recruiter roles retain a restricted assessment view for a stated purpose and duration. | Preserves possible audit/reconsideration use but requires named roles, field-level projection, purpose, duration, download/export limits, audit and revocation rules; Security/Privacy review required. |
| C | Split access by data/action (for example, retain score but revoke CV/evidence/download access). | Most tailored but adds policy and API complexity; requires exact matrix by role, field, action, purpose, duration and audit. |

**Recommendation:** A unless the Product Owner identifies a concrete post-rejection purpose that requires B or C. It preserves rejection as a boundary while keeping retention/deletion policy separate. This does not change candidate-owned summary access policy.

### Decision requested

> For an application in final rejection, shall recruiter access to its assessment be (A) revoked with ordinary review access, (B) retained for the specified roles, fields, purpose and duration below, or (C) split by data/action using the matrix below? State any exceptions and whether download/export is allowed. Do not infer a retention period.

**Product Owner decision:** **Approved — Option A, 17 November 2026.** Ordinary recruiter assessment/evidence view and download end on final rejection. Exceptional audit/legal access requires separate authorization. No retention period is set. Candidate's own permitted summary and withdrawal remain separate.  
**Technical Lead validation:** Pending. **Security/Privacy review:** Pending. **QA acceptance:** Pending. **Implementation authorization:** Not granted.

**Reconciliation:** HF-US-001 v2.1 reconciles §20 and US-050. HF-DB-001/002/003/004 access and lifecycle rules; HF-API-001 assessment endpoints; D09/D10/D11; security/tenant-isolation design and access/audit test scenarios are updated. Technical Lead, Security/Privacy and QA validation remain separate.

## PO-PACK-02 — CV requiredness and no-CV assessment behavior

**Product Owner decision — APPROVED, 18 November 2026:** CV is optional at submission. An application without CV is identifiable as awaiting CV evidence and cannot be assessed. Recruiter application assessment requires a supplied and validated CV; the exact version used is immutable assessment provenance. “Awaiting CV Evidence” is not a new lifecycle status. See the [decision record](PHASE-9A-PO-PACK-02-DECISION-RECORD.md). Technical Lead validation, Security/Privacy review and QA acceptance remain pending; implementation is not authorized.

### Source evidence and issue

- **HF-SRS-001 v2.1 FR-109/128/139:** CV submission is optional; recruiter application assessment requires a supplied and validated CV; exact assessment CV version is retained as provenance.
- **HF-US-001 v2.2 US-049/050:** application without CV awaits evidence and remains ineligible for assessment; that indication is not an application lifecycle status.
- PO-PACK-02 resolves the Product Owner policy. The database keys/check/trigger, validation lifecycle and all write-path enforcement remain technical/QA review items; do not infer a schema mechanism from this approval.

### Options and consequences

| Option | Outcome | Business / technical / privacy/fairness consequence |
|---|---|---|
| A | Require an eligible CV version for every application; assessment requires that version. | Simplifies snapshot and evidence context; excludes applicants without an available CV and adds a mandatory data submission rule not currently stated. |
| B | CV remains optional; assess only when an explicit completeness/evidence eligibility rule is satisfied using authorized evidence. | Closest to conditional wording in FR-109/US-049; requires explicit non-fabricating eligibility, provenance and explanation for no-CV submissions. May permit application submission while assessment is unavailable. |
| C | CV remains optional, but no-CV applications cannot be assessed until the candidate supplies evidence/CV later. | Makes no-CV state explicit; adds a pending-evidence workflow, deadline/notification and whether the original submitted snapshot can be amended. |
| D | Another split policy by vacancy/workflow. | Could fit different product routes but must name the affected scope and avoid inconsistent API/schema nullability. |

**Historical recommendation:** B was proposed before the Product Owner decision. It is superseded by the explicit outcome above and is retained only as decision history.

### Decision requested

> Historical decision question (resolved): CV optional at application submission; no-CV applications await evidence and cannot be assessed; recruiter application assessment requires a supplied, validated CV; later uploads do not change an existing assessment's pinned CV version.

**Product Owner decision:** Approved — optional application CV; mandatory supplied/validated CV before assessment. Authority: Product Owner. Date: 18 November 2026.  
**Technical Lead validation:** Pending. **Security/Privacy review:** Pending. **QA acceptance:** Pending. **Implementation authorization:** Not granted.

**Reconciliation:** HF-SRS-001 v2.1 FR-109/128/139; HF-US-001 v2.2 US-049/050; BR submission/assessment eligibility; HF-DB-001/002/003/004; HF-API-001; D05/D06/D07/D09/D10 and mapping. Technical Lead validates keys, validation and snapshot consistency; QA tests both branches; Security/Privacy reviews evidence handling.

## PO-PACK-03 — Candidate comparison, ranking and recruiter permissions

### Source evidence and issue

- **SRS v2.0 FR-138:** candidate comparison for a specific vacancy using consistent assessment criteria is **Must**.
- **SRS v2.0 NFR-019:** comparison operations use consistent matching configurations (**Must**); SRS §11 item 9 asks whether comparison/ranking is available to all recruiters or role-limited.
- **User Stories v2.1 US-056:** comparison priority is pending; comparison and ranking policy are unresolved; its listed criteria are expressly draft/history only and not approved MVP acceptance criteria. US-063 similarly leaves score ordering pending.
- Thus comparison capability priority and story acceptance criteria are not aligned. Ranking/order and permission are separate questions and must not be inferred from “comparison.”

### Options and consequences

| Option | Outcome | Business / technical / fairness consequence |
|---|---|---|
| A | Keep same-vacancy comparison as Must per FR-138; explicitly exclude rank/order unless separately approved; define a neutral side-by-side comparison and permissions. | Preserves the SRS requirement while narrowing the unresolved aspect; needs explicit criteria, eligible candidate set, access, same vacancy/version/configuration and missing-evidence presentation. Human decision safeguards remain. |
| B | Defer comparison from MVP; amend FR-138 priority/scope and align US-056/US-063. | Avoids unapproved feature scope; requires controlled change to approved SRS and User Stories, not a technical interpretation. |
| C | Keep comparison Must and permit score ranking for all authorized recruiters. | Adds ordering and broader access; increases fairness, disclosure and misuse risks; requires authorization, explainability, data completeness and Security/Privacy review. |
| D | Keep comparison Must but restrict ranking/ordering to specified roles or exclude ranking. | Separates comparison from ranking; requires exact permission rule and auditable access. |

**Recommendation:** A or D. Retain the SRS Must comparison requirement and decide ranking separately. A comparison need not order candidates. Do not present a ranking mechanism, score ordering or unrestricted role access as approved.

### Decision requested

> Confirm whether FR-138 same-vacancy comparison remains Must for the release or is explicitly deferred (requiring an approved SRS change). If comparison remains, state the minimum approved comparison output/criteria and eligible recruiter roles. Separately choose: score ranking allowed (all authorized recruiters / specified roles) or ranking excluded. Confirm that comparison does not make an automated employment decision and state how missing/insufficient evidence is presented.

**Product Owner decision:** Open — ______  
**Approved scope/criteria/roles/ranking:** ______  
**Approval authority/date:** ______

**Reconcile after decision:** HF-SRS-001 FR-138, NFR-019, §11 item 9; HF-US-001 US-056, US-063 and §20 item 9; business rules; HF-DB-001/002/003/004 only if persistence/access is needed; HF-API-001 comparison/search; D09/D11 and mapping. Security/Privacy and QA review follow any product outcome.

## Separate open matter — organisation creation and initial permissions

This is not PO-PACK-01/02/03. **PO-PACK-07** remains open because SRS v2.0 FR-082 allows an eligible recruiter to create an organisation, while HF-US-001 v2.1 US-035 acceptance criterion 1 permits creation but its MVP-status text leaves independent creation unresolved and criterion 5 says the creator must receive owner or administrator permissions. **PO-PACK-06** covers recruiter invitation/registration path; **PO-PACK-08** covers initial organisation roles/capabilities. DB2-OD-017 remains Product Owner approved for organisation-level membership/permissions and deferring vacancy assignment. DB2-OD-027 remains approved to defer organisation verification; verification is not a substitute for creator/owner policy.

The Product Owner must separately decide (1) who can create an organisation and through which registration/invitation path, (2) whether the creator automatically receives an initial role and which one, and (3) what initial permissions that role grants. Do not infer automatic owner/admin assignment from the current working schema. Reconcile US-035 and the relevant SRS/decision records after an explicit choice; Technical Lead and Security/Privacy reviews remain independent.
