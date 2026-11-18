# HireFit — Phase 7A Assessment and Offer Reconciliation

## 1. Assessment visibility and versioning

DB2-OD-010 and Phase 6A approve a controlled candidate-facing summary for the candidate's own application and assessment version, while retaining separate recruiter authorization. The allowed summary covers approved score/category information, coverage, evidence explanations and missing/uncertain evidence; it excludes confidential deliberations, recruiter notes, internal security/investigation signals and other candidates' information. A candidate may challenge a score, explanation or evidence; an authorized reviewer may uphold, correct facts or request a new assessment. Outcome/explanation and candidate notification are required. Changed assessments use a new version and preserve the prior; no candidate editing, silent overwrite or automatic application-status change is permitted. Human recruiters retain final decision authority.

### Current specification gaps

- DB1 §§12, 19.5–19.7 and DB2 §§15, 24 model assessments/results and immutable completed snapshots but do not model a challenge case, challenge state/outcomes, reviewer action, notification or explicit prior-version lineage.
- DB2 `assessment_results` is one result per assessment; an additional assessment could preserve results, but the prior/new relationship and challenge provenance are not defined. DB2 §24.4 still describes a separately authorized administrative correction path rather than the approved candidate challenge process.
- DB3 covers provenance and completed-result immutability but not challenge authorization, outcomes or candidate-safe projection.
- API §12.5 uses generic `/assessments/{id}/results`; §12.7 says correction creates an auditable new result or assessment revision but does not establish linkage, challenge endpoint, review outcomes or approved visibility allowlist. The candidate assessment list is not a clear candidate-owned application-result resource. Recruiter applicant-list responses expose overall score/score band (§15.2) without the full approved projection boundary.
- ARCH §11.6 supports human oversight and §12 recruiter workflow persists results to the recruiter workspace; it does not model candidate challenge/correction or notification lifecycle.
- DB4 has general assessment migration batches, not version/challenge backfill or notification ordering.

### Reconciliation requirements

Document an application-owned challenge submission against exact assessment version; ownership and reviewer permission; challenge status and the three approved outcomes; factual correction versus new assessment; immutable version linkage; preserved old result; no application-state mutation; candidate outcome notice; and safe failure/retry behavior. Define candidate/recruiter serializers independently. A separate challenge table is not yet approved or assumed; options include structured challenge storage or a sufficiently expressive existing audit/domain structure only if it can support queryable lifecycle, ownership and immutable linkage. Security/Privacy remains pending for field exposure, internal notes, investigation signals and notifications.

## 2. Offer lifecycle and expiry

Phase 6A approves recruiter-set explicit response deadlines, issue/expiry instants, candidate accept/decline before expiry, authorized pre-expiry extensions with reason, a distinct terminal `OFFER_EXPIRED`, no automatic rejection, explicit authorization for a new offer, and a configurable default with no approved duration.

### Current specification gaps

HF-DB-001/002 store only application status and timestamps such as `submitted_at`/`withdrawn_at`; no offer issue, deadline, extension or expiry representation is specified. `OFFER_EXPIRED` is absent from DB2 §25.1 and appears only in approved governance. DB3 offers generic status and transaction controls. DB4 has no offer migration/job sequence. API §11 has no issue/accept/decline/extend/expiry operations or deadline contract. ARCH's recruitment queue and notifications are generic and do not specify expiration processing or race handling.

### Reconciliation requirements

The later technical design must specify time-zone-aware issue/deadline/extension timestamps, deadline validity, extension before expiry only with reason, candidate actions before expiry, system expiry after deadline, one-winner concurrency between response and expiry, idempotent delayed jobs, notification policy, active-uniqueness release after committed terminal transition, and recovery for overdue jobs. All instants should align with existing UTC/TIMESTAMPTZ and RFC 3339 conventions. No offer duration/default number is invented here. Security/Privacy review applies to notifications, audit and retention.

## 3. Related state and policy boundaries

`OFFERED` remains active while awaiting candidate response. Candidate withdrawal from OFFERED is permitted before acceptance and is terminal; accepted employment/contract withdrawal is outside this lifecycle. `DECLINED` and `OFFER_EXPIRED` are distinct terminal outcomes. Organization cancellation is permitted only from the four approved active states; it is not a substitute for rejection. Reconsideration after rejection creates a new linked application, not an assessment or application rewrite. These rules must be reconciled together so offer expiry, cancellation, withdrawal and rejection do not acquire overlapping or ambiguous outcomes.
