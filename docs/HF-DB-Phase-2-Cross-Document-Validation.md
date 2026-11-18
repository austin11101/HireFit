# HireFit Database Documentation — Phase 2 Cross-Document Validation

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-DB-RECON-009 |
| Version | 1.0 |
| Status | Documentation Validation Report — Review Pending |
| Prepared | 13 November 2026 |
| Baseline | HF-DB-001 v2.1, HF-DB-002 v1.2, HF-DB-003 v1.1, HF-DB-004 v1.1 |

## 1. Validation scope

This review checks consistency across database documents and relevant matching, security, API, product and requirements specifications. It is a documentation check only. No DDL was produced or executed; no database, migrations or tests were run. It therefore does not validate PostgreSQL execution or claim that controls are implemented.

## 2. Validation summary

| Area | Result | Evidence and remaining work |
|---|---|---|
| Physical inventory | Consistent at 46 table names | HF-DB-002 v1.2 §5 retains all names; HF-DB-004 v1.1 §5 batches account for all 46. The 35/11 split remains unverified. |
| Logical/physical naming | Mapped, with stated exceptions | HF-DB-001 v2.1 §27 maps the logical concepts to v1.2 names. Logical entities remain distinct from physical table names. |
| Application snapshots | Consistent in intent | HF-DB-002 §§13.1, 19.5 and 24.3 preserve exact CV/vacancy context; HF-DB-003 §§6.1–6.4 and HF-DB-004 §§5–6 agree. Technical validation of composite constraints remains pending. |
| Assessment context/evidence | Consistent in intent; detailed integrity review pending | HF-DB-002 §§15, 19.6; HF-DB-003 §7; HF-ME-001 assessment-context design. Verify every relationship against unique keys and exact source versions. |
| Candidate provenance | Mostly aligned; two material differences remain | HF-DB-002 §§7, 9, 19.4; HF-DB-001 §§8–9. One-evidence-per-project limitation and nullable-vs-required project fields are unresolved DB2-OD-030/031. |
| Scoring | Versioning represented | HF-DB-002 §16 and assessment references; HF-BR-001/HF-ME-001 scoring model. Confirm fields/categories and source version before approval; DB2-OD-014 open. |
| Tenant isolation | Responsibility is consistent | Laravel ownership/membership authorization remains primary; RLS is defense in depth in HF-DB-002 §21, HF-DB-003 §9 and HF-DB-004 §9. Exact coverage/policies are unresolved and not approved. |
| Runtime roles and audit | Requirements align; implementation remains proposed | HF-DB-002 §§22, 28; HF-DB-003 §9.5 and audit controls; HF-DB-004 §9. Exact grants, functions and tamper resistance need review. |
| Lifecycle/status values | Explicitly not finalized | HF-DB-002 §25.1 labels values proposed; HF-DB-003 and API/SRS lifecycle contracts must be checked value-by-value. CHECK membership does not enforce transitions. |
| Retention/privacy | Consistent that policy is unresolved | HF-DB-002 §17/DB2-OD-008; HF-DB-003; HF-DB-004 DB004-OD-009; HF-SEC-001. No retention periods are approved. |
| Migration scope | Responsibilities separated | HF-DB-002 §27 defines compatibility requirements; HF-DB-004 §5 defines proposed execution order. HF-DB-004 remains draft and no migrations were created. |
| Approval states | Preserved accurately | HF-DB-003 remains Product Owner approved (Austin Baloyi, 12 November 2026), with Technical Lead and Security/Privacy reviews pending. HF-DB-004 remains Draft — Pending Approval. HF-DB-001/002 remain drafts. |

## 3. Remaining cross-document issues

### 3.1 Project evidence cardinality

HF-DB-001 §9.5 models `project_evidence` as multiple evidence records for a candidate project. HF-DB-002 v1.2 `candidate_projects.source_evidence_id` permits at most one primary source evidence item. HF-DC-001 §6 requires project evidence provenance but does not settle multiplicity. The v1.2 limitation must remain a proposed physical choice until the Product Owner and Technical Lead decide whether it preserves the approved evidence requirements. No table was added.

### 3.2 Candidate project required fields

HF-DB-001 §9.2 marks `project_name` and `project_description` nullable and retains incomplete/uncertain projects. HF-DB-002 v1.2 currently requires both. Reconcile with the approved missing-evidence and uncertainty rules in HF-BR-001 and HF-DC-001 before treating the NOT NULL rules as final.

### 3.3 Notes, visibility and recommendations

HF-DB-001 includes `application_notes` and `candidate_visibility_settings`; the 46-table physical schema has no notes table and represents visibility as candidate-profile data only if the semantics match. HF-DB-002 v1.0 deferred recruiter notes; an existing frontend PNG shows internal notes. Recommendations are a logical HF-DB-001 concept, while v1.2 appears to store result payloads. Product/API decisions remain required; do not treat diagram nodes or logical labels as physical approval.

### 3.4 Required physical verification

HF-DB-002 v1.2 now calls for explicit FK delete behavior and FK index coverage, but no FK-by-FK matrix has been generated. Named constraints, identifier byte lengths, composite referenced keys, grants, trigger functions and every RLS policy expression still require Technical Lead/Security review. A narrative requirement is not executable enforcement evidence.

## 4. Review evidence and source document states

- HF-DB-001 v2.1 — Revised Logical Design Draft — Pending Reconciliation Review.
- HF-DB-002 v1.2 — Revised Authoritative Working Draft — Pending Product Owner, Technical Lead, and Security/Privacy Review.
- HF-DB-003 v1.1 — Product Owner approved; Technical Lead and Security/Privacy review pending. Existing approval name/date retained.
- HF-DB-004 v1.1 — Draft — Pending Approval.
- HF-BR-001, HF-ME-001, HF-SEC-001, HF-API-001, HF-SRS-001 and HF-US-001 remain in their existing draft/status states; this phase did not change them.

## 5. Final conclusion

The documentation is more traceable after the revision, and the physical inventory is consistently accounted for. The database baseline is **not yet fully resolved or implementation-ready**. Project-evidence multiplicity, project-field requiredness, the 35/11 classification, product decisions, lifecycle values, FK-by-FK actions/indexes and RLS/role implementation remain open. Required Product Owner, Technical Lead and Security/Privacy review must occur before approval. No ERD, migration, DDL or application code was created or changed.
