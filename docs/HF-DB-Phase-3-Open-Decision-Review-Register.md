# HireFit — Phase 3 Open Decision Review Register

| Document information | Details |
|---|---|
| Document ID | HF-DB-P3-003 |
| Version | 1.0 |
| Status | Review register — decisions remain open unless explicitly approved in source |
| Date | 13 November 2026 |
| Sources | HF-DB-002 v1.2 §29; HF-DB-003 v1.1; HF-DB-004 v1.1 §§15; Phase 2 open-decision register |

This is a routing and impact review, not an approval record. “ERD” indicates whether a decision changes relationship topology; “implementation” indicates whether production schema/API behavior can be finalized.

## 1. Product Owner decisions

| ID / decision | Current position, conflict and why it matters | Options / recommendation | DB and API effect; approver; gate |
|---|---|---|---|
| DB2-OD-002 duplicate applications | Reapplication and withdrawn-application uniqueness are unspecified. | One lifetime application; one active application; allow repeat after withdrawal. Recommend explicit active/reapply policy before unique constraint. | Partial uniqueness/status API; PO, TL enforcement. ERD nonblocking; implementation blocker. |
| DB2-OD-009 access after withdrawal | Access, revocation and retention are separate; SEC-001 says withdrawal does not itself erase lawful records. | Immediate access revocation; limited review window; purpose-based continued access. Set policy with Security/Privacy. | Authorization/API and retention workflow. ERD nonblocking; implementation blocker. |
| DB2-OD-010 recruiter result visibility | Candidate disclosure of recruiter assessments/explanations unresolved. | Hidden; disclosed summary; full explanation/feedback. Choose disclosure scope. | Result authorization/API projection. ERD nonblocking; implementation blocker. |
| DB2-OD-011 sharing outside applications | Candidate grants exist physically; MVP scope, recipients and purpose unresolved. | Exclude MVP; named organization/user, scoped and expiring grants. Prefer explicit recipient/purpose/expiry if included. | Grant constraints/endpoints and authorization. ERD exists; scope may require relationship changes; implementation blocker. |
| DB2-OD-014 score categories | HF-ME-001 has approved weights (skills 30, experience 25, education 15, responsibilities 20, additional 10); physical result fields still need reconciliation. | Store explicit fixed categories or versioned category definitions. Preserve approved weights; reconcile field semantics. | Assessment results/config version and API explanation. PO/TL. ERD nonblocking; implementation blocker. |
| DB2-OD-019 full project edit history | Current provenance/latest edit timestamp is not a full event history. | No full history; append-only per-edit record. Decide dispute/audit need. | Potential history table and audit API. ERD change only if new entity approved; implementation blocker if required. |
| DB2-OD-020 self-assessment JD ownership | Own versus imported/shared job description access unresolved. | Own only; authorized imported/shared sources. Prefer ownership/source-specific authorization; add composite enforcement if required. | Assessment context FK/API checks. ERD assumption possible; implementation blocker. |
| DB2-OD-023 CV file deduplication | Scope of hash-based reuse unresolved and privacy-sensitive. | None; candidate-scoped; broader dedup with strict isolation. Recommend candidate-scoped pending privacy review. | File uniqueness/storage/API disclosure. ERD usually nonblocking; implementation blocker. |
| DB2-OD-024 MFA policy | Tables support TOTP/WebAuthn but do not require enrollment. | Optional; mandatory by role/risk; mandatory for all. PO + Security/Privacy. | Auth/API enforcement and recovery; ERD nonblocking; implementation blocker. |
| DB2-OD-025 recruiter notes | Logical notes concept vs no physical table; deferred pending scope. | Exclude MVP; add notes with application/author/visibility/audit. Keep excluded unless approved. | New entity/API and access rules. ERD blocker only if included; implementation blocker for feature. |
| DB2-OD-026 account closure/data disposition | `closed` status does not determine deletion, anonymisation, legal hold or backup handling. | Define per-data-class workflow and lawful retention. No blanket cascade. | Lifecycle, anonymization and retention/API. ERD nonblocking; implementation blocker. |
| DB2-OD-027 organisation verification | MVP requirement and verification evidence/workflow unknown. | Out of MVP; manual or provider-backed verification. Decide scope before adding fields/tables. | Potential verification entity/API. ERD conditional; implementation blocker if required. |
| DB2-OD-030 project evidence cardinality | DB1 §9.5 one-to-many; DB2 §7.6 one primary FK. See P3-001. | Prefer relational project/evidence association if multiple is requirement. | Possible 47th table, matching and snapshots. PO/TL, Security consult. Blocks final ERD and schema implementation. |
| DB2-OD-031 project fields | DB1 nullable; DB2 both required. See P3-002. | Recommend nullable plus stage-specific validation. | Column nullability/API completeness. ERD topology nonblocking; schema/API implementation blocker. |
| DB2-OD-021 lifecycle values | v1.2 §25.1 values are proposed; checks do not enforce transitions. | Reconcile each state and transition with API/product lifecycle. | CHECKs, state machine API. ERD nonblocking; implementation blocker. |
| DB2-OD-016 / DB004-OD-006 recovery objectives | Backup frequency, RPO/RTO and recovery responsibility need business choice. | Set service objectives and testable restore policy. | Operations, not core ERD; production implementation/release blocker. |
| DB2-OD-008 / DB004-OD-009 / DB2-OD-028 retention | Periods and audit-log schedule are unapproved; SEC-001 says proposals are not final periods. | Per-data-class schedule, lawful holds and deletion/anonymization process. | Retention workflow and API; relationships largely unchanged. PO + Security/Privacy; implementation blocker. |

## 2. Technical Lead decisions

| ID / decision | Current position / options and recommendation | Effects / gate |
|---|---|---|
| DB2-OD-001 / DB004-OD-001 UUID | App-generated vs PostgreSQL-generated; choose one consistent strategy compatible with import/queue flows. | PK defaults and Laravel model configuration. ERD nonblocking; implementation blocker. |
| DB2-OD-003 technology catalogue | Free-form names currently; governed canonical catalogue/merge policy undecided. | Current normalized junction remains; catalogue workflow/API. ERD nonblocking; implementation blocker if catalogue introduced. |
| DB2-OD-004 project taxonomy | Project type taxonomy and governance open. | `project_types` relationship exists; seed/admin API and retirement behavior. ERD nonblocking; implementation blocker for production taxonomy. |
| DB2-OD-012 candidate experience editing | Workflow and retention of edits open; provenance fields exist. | API edit/confirmation rules; no topology impact unless history selected. |
| DB2-OD-013 skill catalogue | Free text vs shared catalogue. | Possible new reference entity and API normalization. ERD conditional; implementation blocker if selected. |
| DB2-OD-015 semantic search | Full-text baseline vs vector extension/external service. | Index/storage and query API only if selected; ERD nonblocking; implementation decision required. |
| DB2-OD-017 recruiter assignment | Direct membership/permission vs explicit recruiter-vacancy assignment. | Potential association relation and authorization path; ERD conditional; implementation blocker. |
| DB2-OD-018 polymorphic retention references | Current generic target cannot have ordinary FK; alternatives are typed target columns/tables or application registry. | ERD can annotate generic references; integrity/migration implementation blocker until strategy selected. |
| DB2-OD-022 35/11 classification | No evidence found; do not infer from table count. Recover source or formally classify. | No topology effect; documentary approval blocker only. |
| DB2-OD-029 assessment correction/recalculation | Completed results immutable; normal recalculation creates new assessment (§24.4), correction/supersession workflow open. | Assessment status/relation/API; topology conditional; implementation blocker. |
| DB3-OD-001 RLS coverage | Stage policies organisation-first, then assess candidate scope. | Security/Privacy + TL; ERD nonblocking, implementation blocker. |
| DB3-OD-002 RLS threat model | RLS is defense in depth, not protection against compromised application credentials. | Security/Privacy + TL; ERD nonblocking, implementation blocker. |
| DB3-OD-003 candidate access through RLS | Separate candidate/recruiter policies or controlled database functions remain options. | Security/Privacy + TL; ERD nonblocking, implementation blocker. |
| DB3-OD-004 audit tamper resistance | Restrict runtime access; evaluate protected external audit retention. | Security/Privacy + TL; retention also PO; ERD nonblocking, implementation blocker. |
| DB3-OD-005 database partitioning | Defer until volume/query needs justify it. | TL; ERD nonblocking, operational implementation decision. |
| DB3-OD-006 advanced search indexes | Start with PostgreSQL native indexing and measure before adding complexity. | TL; ERD nonblocking, implementation decision. |
| DB3-OD-007 application resubmission | Resolve product rules before adding uniqueness constraints. | PO + TL; ERD nonblocking, implementation blocker. |
| DB004-OD-007 | Reference data/taxonomy ownership and initial seed set open. | Seeders/admin APIs; ERD nonblocking. TL + PO for scope. |
| DB004-OD-008 | Concurrent-index strategy depends on table size, locks and PostgreSQL deployment. | Migration implementation/release planning; ERD nonblocking. |
| DB004-OD-010 | Migration review, approval and release process open. | No ERD effect; production implementation/release blocker. |

## 3. Security/Privacy decisions

| ID / decision | Current position / recommendation | Effects / gate |
|---|---|---|
| DB2-OD-005 / DB3-OD-001 / DB004-OD-002 RLS coverage | Laravel authorization primary; RLS defense in depth, proposed only. Approve table-by-table ownership/policy matrix. | Policy/role deployment; ERD nonblocking; security implementation blocker. |
| DB2-OD-006 / DB3-OD-007 / DB004-OD-003 tenant context | Transaction-local context is proposed; custom GUC is not cryptographically trusted. Validate pooling, reset, missing/stale context. | Middleware/transaction handling and tests; ERD nonblocking; implementation blocker. |
| DB2-OD-007 / DB2-OD-028 / DB004-OD-005 audit protection | Runtime update/delete denied in proposal; tamper-resistant export and retention unresolved. | Grants, append-only operation and monitoring; ERD nonblocking; implementation blocker. |
| DB2-OD-008 retention / account closure / withdrawal | Retention and access consequences require privacy/legal basis by data class. | API access/deletion and storage lifecycle; ERD generally nonblocking; implementation blocker. |
| DB2-OD-011 sharing | Recipient, purpose, expiry, revocation and consent authorization need review. | Sharing endpoint and policy, possible relationship changes; implementation blocker. |
| DB2-OD-023 deduplication | Cross-candidate file equality may expose possession; default to no global dedup absent privacy approval. | Storage behavior/API side channels; implementation blocker. |
| DB2-OD-024 MFA | Methods exist but policy/reset/recovery are unresolved. | Authentication controls, secret lifecycle; implementation blocker. |
| DB2-OD-026 account closure | Define lawful retention, erasure/anonymization and backup expiry. | Data lifecycle; implementation blocker. |
| DB2-OD-009/010 access and disclosure | Set access after withdrawal and candidate result visibility; minimize disclosure. | Authorization/API; implementation blocker. |
| DB3-OD-002 audit, DB3-OD-003 partition/search, DB3-OD-004 candidate access, DB3-OD-005 resubmission, DB3-OD-006 audit controls | Detailed wording is in HF-DB-003 v1.1 §10; coordinate each with PO/TL as applicable. No status implies approval. | Security design and implementation gates; ERD topology only if approved design adds relationships. |

## 4. Joint decisions and approvals

- **DB2-OD-002:** PO policy, TL uniqueness/state enforcement.
- **DB2-OD-014:** PO category meaning and weights; TL versioned persistence/API.
- **DB2-OD-016 / DB004-OD-006:** PO service objectives; TL backup/restore design.
- **DB2-OD-018:** TL integrity approach; Security/Privacy retention access review.
- **DB2-OD-021:** PO lifecycle semantics; TL constraint/API transitions.
- **DB2-OD-023/024/026/028:** PO scope plus Security/Privacy review; TL implements approved rules.
- **DB2-OD-030/031:** PO chooses product semantics; TL validates model and API. DB2-OD-030 has Security/Privacy ownership and retention implications.
- **DB004-OD-002/003/004/005/009:** TL and Security/Privacy; PO for policy periods/scope.

## 5. Decisions supported by existing approved documentation (not new approvals)

HF-DB-003 v1.1 is Product Owner approved (Austin Baloyi, 12 November 2026), while Technical Lead and Security/Privacy review remain pending. Its approved refinements include application submitted-CV ownership, evidence/extraction version provenance, assessment context and organization association, evidence ownership, project provenance, sharing ownership and transaction-local tenant context as a proposed mechanism. Do not treat pending reviews as complete. Existing approved rules also require missing evidence not to mean no experience, direct and related matches to remain distinguishable, projects not to be double-counted, and completed assessment inputs/results to be traceable. The approved scoring weights listed under DB2-OD-014 should be preserved while reconciling fields.

## 6. Decision count and boundary

All DB2-OD-001 through DB2-OD-031, DB3-OD-001 through DB3-OD-007, and DB004-OD-001 through DB004-OD-010 are represented above; duplicate concerns are cross-referenced rather than treated as separate policy decisions. No decision is marked approved by this register. Relationship-changing options must be settled before the final ERD; security, lifecycle, retention, role, index and migration questions can often remain open during a clearly-labelled draft ERD but block implementation or approval.

