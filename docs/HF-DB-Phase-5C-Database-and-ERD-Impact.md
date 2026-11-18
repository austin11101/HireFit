# HireFit — Phase 5C Database and ERD Impact

| Document information | Details |
|---|---|
| Document ID | HF-DB-P5C-003 |
| Version | 1.0 |
| Status | Product Owner policy decisions recorded — physical validation pending; no schema changes authorized |
| Date | 13 November 2026 |
| Baseline | HF-DB-002 v1.2 §§13–15, 19–24, 29; HF-DB-003 v1.1 §§6, 10, 14; HF-DB-004 v1.1 §§5, 9 |

## 1. Impact summary

The Product Owner approved all four policies on 13 November 2026. None inherently requires a new entity, and the existing 46-table inventory remains unchanged. Policies affect application status rules, active uniqueness, authorization joins, access projections, audit and retention. These approvals do not approve a schema change, new entity, index, constraint or ERD modification.

## 2. DB2-OD-002 / DB3-OD-007 — Application withdrawal and reapplication

**Existing model:** applications stores candidate profile, organization, vacancy, submitted CV identity/version, vacancy version, status and timestamps (HF-DB-002 §13.1). Composite FKs enforce candidate/CV/version/vacancy/organization context; submitted snapshot fields are immutable. application_status_history stores immutable status changes with actor/reason/time (§13.2). Transactions and concurrency for submission/status transitions are specified in DB2 §23 and HF-DB-003 §14.

**Recommended logical model:** preserve each submission as a separate application record and exact snapshot. At most one active application per candidate-vacancy; withdrawal ends active uniqueness; reapplication to an open vacancy creates a new application ID, not reactivation. Prior status history and assessments remain attached to the prior record.

**Physical implications:** decide exact active states first. Then TL determines a partial unique index or transaction/locking strategy across candidate-vacancy, considering existing organization context and composite ownership. Prevent races by checking vacancy acceptance state and active application atomically. An idempotency key may distinguish transport retry from intentional reapplication; select its storage without adding an entity absent need. Do not add uniqueness before approval (HF-DB-003 §6.5 expressly prohibits it while open).

**No new table indicated.** Status history records changes but does not replace uniqueness/retry/concurrency enforcement. If reopening a withdrawn application is selected, status-transition effects need review; recommendation is a new row.

**Product Owner status:** Approved 13 November 2026. **TL validation pending:** active-state mapping, transition compatibility, transaction/concurrency and retry idempotency. No final partial index/constraint mechanism has been approved. **ERD gate:** relationship topology unchanged; authoritative FK/cardinality validation remains required. **Implementation:** not authorized.

## 3. DB2-OD-009 — Recruiter access after withdrawal

**Existing model:** applications and immutable status history; application-scoped assessments and snapshots; candidate sharing grants are independent. DB2 §§21, 24.3–24.5, 28 and DB3 §§10.2–10.3 require authorization re-evaluation, revocation and retention-aware behavior. DB4 §9 sequences RLS after policy/context approval.

**Recommended logical rule:** withdrawal affects authorization, not immutable application/snapshot. Normal recruiter review access is revoked immediately; separately approved retention/compliance access may read retained history but may not create a new assessment or reuse it for another recruitment purpose. Existing assessments remain pinned to the old application and versions.

**Physical implications:** likely no new relation if access derives from application status, organization membership/permission and approved policy. If restricted access requires explicit purpose, actor, expiry or grant history, assess whether existing audit_logs and retention_records suffice; do not add a relation by default. The retention target is polymorphic and not an FK (DB2 §17.3); a stronger typed model is separate DB2-OD-018.

**Indexes/RLS:** access paths should use application/tenant predicates as actual query patterns warrant; no new index is approved. applications and application_status_history are proposed for candidate and organization scopes (DB2 §21.5). RLS must not equate organization membership with access to every candidate record. Service authorization validates application and state. Downloads and background jobs must revalidate rather than rely on stale URLs or queue payloads.

**Product Owner status:** Approved 13 November 2026. **TL validation pending:** authorization at read/download/assessment/job boundaries. **Security/Privacy review pending:** restricted retained-record purpose/roles and retention interaction. Rejection ends ordinary review; vacancy closure alone does not revoke access to active-review applications. No retention duration/legal conclusion is approved. **ERD gate:** no new relation approved. **Implementation:** not authorized.

## 4. DB2-OD-010 — Candidate visibility of recruiter assessments

**Existing model:** assessments, requirements, evidence, project evaluations, results and exact application/CV/version context (DB2 §§15, 19.6, 24.4). Completion freezes results and evidence; corrections require separately authorized/audited handling (§24.4). API defines result endpoints but not recruiter-assessment visibility to candidates (HF-API-001 §§12.5–12.7, §19 item 14).

**Recommended logical rule:** separate candidate-facing projection from organization-internal information. A controlled summary may expose approved score/coverage/evidence explanation; confidential deliberation and security/moderation information remain restricted. Approved DB2-OD-025 excludes recruiter notes from MVP.

**Physical implications:** likely same assessment/result entities and FKs; no new table if disclosure derives from existing result fields. Persisted disclosure or challenge records require an approved requirement. Preserve exact assessment IDs, source versions and results; candidate-facing serialization must not mutate the canonical result.

**Product Owner status:** Approved 13 November 2026. Approved visible fields: completion date, approved overall/category scores, coverage, evidence explanations, missing/uncertain evidence, assessment version and source context. Excluded: internal recruiter deliberations, confidential organization data, other candidates, fraud/security investigation signals, moderation/abuse signals, internal security metadata and recruiter notes (DB2-OD-025). Candidate and recruiter access are independent; candidate summary may remain available after withdrawal subject to retention/account policy. Corrections create an auditable correction/new version; never overwrite completed assessments. **TL validation and Security/Privacy review pending.** **ERD gate:** no new relation approved. **Implementation:** not authorized.

## 5. DB2-OD-011 — Candidate sharing outside application

**Existing model:** candidate_sharing_grants has candidate, CV, CV version, exactly one recipient (individual or organization), purpose, JSONB scope, grant/expiry/revocation timestamps and ownership composites (DB2 §§14.1, 19.7). Application access does not create a general grant.

**Recommended logical rule:** defer outside-application sharing in MVP; application-based recruiter access is sufficient under current scope. If later introduced, use this grant entity first and require explicit consent, named authorized recipient, purpose, specific data/version, expiry, revocation and read-time check. A grant must not silently include assessments or unrelated CV versions.

**Physical implications:** no new entity justified by current recommendation. Existing individual/organization recipient alternative is already represented by nullable FKs and exactly-one check. JSONB access-scope semantics, supported resources and query/index needs require TL/Security review. Audit grant creation/revocation uses existing audit model. Platform revocation cannot guarantee recall of downloaded copies.

**Product Owner status:** Approved 13 November 2026: general-purpose sharing outside applications is deferred from MVP. Existing candidate_sharing_grants remains a future capability; application and grant authorization stay independent; submission creates no grant. Future enablement requires explicit PO approval and Security/Privacy review of scope, consent, recipient, expiry, revocation, audit and read-time checks. No new table approved. **ERD gate:** existing relation remains in physical inventory; no relationship change authorized. **Implementation:** outside-application sharing is not authorized for MVP.

## 6. Cross-cutting table and constraint map

| Concern | Existing structures | Design/validation required |
|---|---|---|
| Application snapshot | candidate_profiles, cvs, cv_versions, vacancies, vacancy_versions, applications | Preserve composite snapshot FKs and immutable submitted columns. |
| Withdrawal history | applications, application_status_history, audit_logs | Authorized transition, atomic history insert, audit event and concurrency control. |
| Assessment history | assessments and child/result tables | Exact application context, immutable completed result; disclosure remains policy. |
| Sharing | candidate_sharing_grants, cvs, cv_versions, organisations, users | Exactly one recipient; same-owner/version composites; scope/expiry/revocation and active membership recheck. |
| Retention | retention_records, privacy_requests, audit_logs | Retention periods and FK delete actions remain open; no cascade assumption. |
| Tenant context | Ownership FKs and proposed RLS | Laravel authorization primary, RLS defense in depth; policies and transaction context pending. |

## 7. ERD disposition

The four Product Owner decisions do not authorize physical changes: no table, index, constraint, relationship or ERD modification is approved here. The 46-table inventory remains unchanged. Application uniqueness/concurrency strategy requires TL validation before implementation; access and disclosure policies require TL and Security/Privacy review. Existing grant table remains in the physical model even though the outside-application feature is deferred. An authoritative ERD still requires exhaustive FK/composite/cardinality/optionality validation and separate treatment of approved DB2-OD-030 multi-evidence design; a 47th table is only conditional on final physical design and explicit inventory revision. No diagram is created here.

