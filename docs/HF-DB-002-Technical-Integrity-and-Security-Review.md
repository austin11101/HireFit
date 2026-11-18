# HF-DB-002 Technical Integrity and Security Review

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-DB-002-RECON-005 |
| Version | 1.0 |
| Status | Review Artefact — Proposed Reconciliation |
| Baseline | HF-DB-002 v1.1, draft working baseline |
| Prepared | 13 November 2026 |

## 1. Review boundary

This is a documentation review of stated constraints and controls. It does not execute DDL, migrations, policies, triggers or tests, and therefore does not establish that the schema is valid or that a control is implemented. A narrative requirement is not equivalent to an executable PostgreSQL constraint.

## 2. Integrity/security review matrix

| Topic | Evidence in v1.1 | Related evidence | Finding / remaining gap | Classification | Required review/action |
|---|---|---|---|---|---|
| Named primary keys | §19.1 and per-table declarations | HF-DB-003 §3.1 | Naming is described; independently verify every one of 46 PK constraints and Laravel sessions exception. | Confirmed requirement; verification outstanding | Technical Lead: table-by-table PK/column matrix. |
| 63-byte identifier limit | §§4, 19 and constraint names | PostgreSQL naming convention | A convention is stated, but all generated names require byte-length validation, including multibyte characters. | Proposed technical requirement | Technical Lead: validate every constraint/index/trigger/function identifier. |
| Composite unique keys and FKs | §§19.2–19.7 | HF-DB-003 §§3–8; HF-DB-004 §6 | Logical rule inventory exists; report does not prove every FK references an exact matching PK/unique key or that column order/types match. | Confirmed design requirement; implementation mapping pending | Technical Lead: publish composite-key dependency matrix. |
| FK delete behavior | Table definitions and relationship summary | HF-DB-003 integrity principles | Explicit `ON DELETE` action is not clearly demonstrated for every FK in the reviewed narrative. | Incomplete specification | Technical Lead: specify RESTRICT/CASCADE/SET NULL per FK with lifecycle rationale. |
| FK indexes | §20.7 | HF-DB-004 indexes/migration guidance | Coverage is addressed, but requires a complete FK-column inventory; PostgreSQL does not automatically index referencing columns. | Proposed technical requirement | Technical Lead: verify index starts with relevant FK columns and avoid redundant indexes. |
| Canonical email | Identity/invitation definitions and §25 | HF-DB-003 invitation/identity rules; API auth | Canonicalization algorithm, collation/case rules, uniqueness key and normalization ownership need a single explicit rule. | Incomplete specification | Technical Lead + Product Owner: approve normalized representation and migration-safe behavior. |
| Reset token identity/hash | `password_reset_tokens` table definition | v1.0 review item; Laravel-compatible behavior | Need explicit unique identity (email/user), token hash only, expiry, one-time consumption and cleanup behavior. | Incomplete / security review | Technical Lead + Security/Privacy. |
| Exactly-one sharing recipient | §14 and sharing table constraints | HF-DB-003 §8 | The logical requirement is documented; verify a CHECK over nullable recipient columns plus owner/recipient composite FKs and uniqueness. | Confirmed requirement; executable enforcement unverified | Technical Lead + Security/Privacy. |
| Candidate/CV ownership | §§7, 9, 19 | HF-DB-003 §5 | Composite ownership path is a key design requirement; verify every structured record/evidence item can be tied to the correct candidate and version. | Confirmed design requirement | Technical Lead. |
| Application snapshot immutability | §§13, 19.5, 24.3 | HF-DB-003 §6; HF-DB-004 §6 | Snapshot semantics are stated, but exact snapshot columns, FK paths, update protection and legal deletion exceptions need reconciliation. | Confirmed design requirement; enforcement design pending | Technical Lead + Product Owner for lifecycle exceptions. |
| Assessment result immutability/recalculation | §§15, 24.4, 28 | HF-DB-003 §7.6; HF-ME-001 | Completed state/children/results are described as immutable, but correction, rerun and supersession lifecycle needs definition. | Proposed technical solution; lifecycle unresolved | Product Owner + Technical Lead. |
| Allowed lifecycle transitions | §§24–25 | HF-DB-003 §11; API/SRS | Proposed value lists exist; a CHECK validates values but not transitions. Trigger/function enforcement is proposed, not approved/implemented. | Unresolved / incomplete | Product Owner to approve states/transitions; Technical Lead to choose enforcement. |
| RLS table coverage | §21.5; DB2-OD-005 | HF-DB-003 §9.2 and DB3-OD-001–003; HF-DB-004 §9 | v1.1 coverage is proposed; DB-003 recommends staged organisation-first coverage and candidate-specific access. No final approved matrix. | Unresolved decision | Security/Privacy + Technical Lead: approve per-table operations/policies and bypass behavior. |
| RLS expressions and context | §§21.1–21.3; DB2-OD-006 | HF-DB-003 §§9.3–9.4; HF-DB-004 §§9.3–9.4 | Transaction-local context is described, but custom GUC values are not trusted identity; pool reset, transaction boundaries, nested operations and missing-context denial need tested design. | Proposed technical solution; threat model open | Security/Privacy + Technical Lead. |
| Runtime role restrictions | §§21.4, 28 | HF-DB-003 §9.5; HF-DB-004 §§9.1–9.2 | Non-owner/non-superuser/no-BYPASSRLS target is stated; effective inherited grants and table/function ownership need explicit provisioning evidence. | Proposed control, not approved implementation | Technical Lead + Security/Privacy. |
| Trigger/function privileges | §§24.6, 26, 28 | HF-DB-003 trigger principles; HF-DB-004 §8.5 | Controlled function path is proposed; ownership, SECURITY DEFINER/search_path, execution grants, trigger disabling and correction paths need exact design. | Incomplete security specification | Technical Lead + Security/Privacy. |
| Audit append-only/tamper protection | §§18.3, 22, 28 | HF-DB-003 audit sections/DB3-OD-004; HF-DB-004 DB004-OD-005 | Runtime INSERT-only is proposed; privileged owner/administrator can still alter data absent external controls. Retention/export and correction process unresolved. | Requirement confirmed; solution open | Security/Privacy + Technical Lead. |
| Polymorphic references | `retention_records`, `ai_processing_jobs`, `notifications`, `audit_logs` definitions; DB2-OD-018 | HF-DB-001 operational concepts | Conventional FK cannot enforce target existence; orphan prevention, type registry, deletion handling and identifier consistency are not fully specified. | Known integrity limitation | Technical Lead: decide typed relations/trigger/validated transaction; document residual risk. |
| Transaction/concurrency | §23 | HF-DB-004 migration/operations sections; architecture queue flows | Transaction guidance exists but needs explicit atomicity/idempotency/locking cases for version creation, submission snapshots, assessment completion, sharing revocation and retries. | Incomplete specification | Technical Lead. |
| Audit/privacy record retention | §§17, 22, DB2-OD-008 | HF-SEC-001; HF-DB-004 DB004-OD-009 | No periods are approved; deletion must cover derived files, evidence, backups, legal holds and audit obligations. | Unresolved product/legal decision | Product Owner + Security/Privacy. |
| Sessions and token storage | §§6.2–6.4 | HF-API-001 Sanctum; HF-SEC-001 authentication | Ensure token data is hashed/secret-safe and `sessions.id VARCHAR(255)` remains compatible; exact reset/verification lifecycle needs review. | Technical/security review | Technical Lead + Security/Privacy. |
| Salary currency | Vacancy version section | Requirements/API | Verify salary amounts cannot be interpreted without currency where amounts are present; ensure min/max and currency rules match contract. | Incomplete until field constraints confirmed | Product Owner + Technical Lead. |
| MFA field constraints | §6.5–6.6 | HF-SEC-001; v1.0 DB-OD-004 | Method-specific secret/challenge/recovery constraints depend on MFA policy, which is not approved by these tables. | Unresolved product/security decision | Product Owner + Security/Privacy. |
| Current employment dates | §7.3–7.4 | HF-DB-003 §11 and business rules | Ongoing/current employment needs a precise null/end-date constraint; a generic date ordering check may not be sufficient. | Integrity review required | Technical Lead. |
| Invitation email/expiry | §8.6 | HF-DB-003 org onboarding; API | Canonical invite identity, expiry ordering, consumption/revocation and matching membership creation must be explicit. | Integrity review required | Technical Lead + Product Owner. |
| Candidate edit provenance | §§7, 25; DB2-OD-019 | HF-BR-001 provenance; HF-DB-003 §5.4 | Source type/latest edit timestamp do not constitute full history; edited extracted records should retain source evidence. | Confirmed distinction; audit depth unresolved | Product Owner + Security/Privacy. |

## 3. Reviewer classification

### Confirmed design requirements

- Laravel authentication/authorization remains primary; RLS is defence in depth.
- Organisation membership, role and resource scope must be validated.
- Application submission retains exact CV and vacancy versions.
- Assessment evidence must trace to source CV evidence and exact context.
- Sharing is explicit and scoped; it does not imply unrestricted CV-library access.
- Candidate-entered, extracted and candidate-edited provenance must remain distinguishable.
- Audit and historical records require protection from ordinary runtime mutation.

### Proposed technical solutions, not approvals

- Specific RLS coverage/policies, transaction-local context pattern, `FORCE ROW LEVEL SECURITY` choices.
- Trigger/function implementation for lifecycle and immutability enforcement.
- Exact PostgreSQL role grants and controlled-function execution model.
- Particular polymorphic-reference mitigation.

### Decisions requiring product or privacy approval

- MFA policy, duplicate application/reapplication, recruiter notes, organisation verification, sharing outside applications, result visibility, account closure, retention periods and audit retention, candidate self-assessment source ownership, full project edit history, and approved lifecycle values.

## 4. Review conclusion

HF-DB-002 v1.1 is a detailed working draft with substantially stronger integrity/security coverage than v1.0. It is not a validated schema or approved security baseline. A technical constraint/FK/privilege matrix and a Product Owner decision register are prerequisites to declaring it implementation-ready. No tests, DDL or migrations were run or generated in this review phase.
