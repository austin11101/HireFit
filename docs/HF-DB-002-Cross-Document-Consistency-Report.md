# HF-DB-002 Cross-Document Consistency Report

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-DB-002-RECON-004 |
| Version | 1.0 |
| Status | Review Artefact — Proposed Reconciliation |
| Baseline | HF-DB-002 v1.1 authoritative working draft (not approved) |
| Prepared | 13 November 2026 |

## 1. Scope

This report compares HF-DB-002 v1.1 to the related database, product, matching, security, API, requirements and architecture documents present in `docs/`. References below cite document sections or named decisions. Findings are documentation conflicts or unresolved alignments, not a declaration that one draft silently overrides another.

## 2. Conflicts and reconciliation actions

| ID | Area | HF-DB-002 position | Other document position | Assessment | Recommended reconciliation / approver |
|---|---|---|---|---|---|
| CD-01 | Logical names and structure | v1.1 has 46 physical names including `candidate_profiles`, `cvs`, `cv_skills`, `candidate_project_technologies`, `assessment_requirements` | HF-DB-001 v2.0 §§6–13 uses `user_profiles`, `cv_documents`, `candidate_skills`, `project_technologies`, `requirement_matches` and other logical names | Logical/physical distinction is not documented as a full map; `organisations` is repeated in DB-001 | Use logical-to-physical mapping report; preserve valid concepts; remove duplicate logical heading. Technical Lead review. |
| CD-02 | 35/11 classification | v1.1 §5 says 35 canonical + 11 additions is pending verification; DB2-OD-022 remains open | HF-DB-001 has 38 entity headings with duplicate organisations and does not document 35 physical tables; HF-DC-001 §6 lists logical concepts only | Classification has no supporting evidence located | Do not infer categories. Locate prior reconciliation or seek Product Owner/Technical Lead classification. |
| CD-03 | Project evidence model | v1.1 uses `candidate_projects`, `cv_extractions`, `cv_evidence`, `project_evaluations` | HF-DB-001 §§9.2–9.5 uses `candidate_projects`, `project_evidence`, project tech links; HF-DC-001 §6 includes project_responsibilities and project_evidence as logical concepts | Concepts align, structures differ; contribution and source relationships need mapping | Define complete provenance path and whether responsibilities are fields/records; do not add tables absent approval. Product Owner + Technical Lead. |
| CD-04 | Candidate skills | v1.1 has `cv_skills`, `technologies` separately | HF-DB-001 §8.3 `candidate_skills`; §9.3 technologies; HF-BR-001 includes skill normalization | Catalogue and ownership scope are not identical by name | Decide if shared skill taxonomy is needed; keep skills distinct from project technologies until confirmed. Product Owner. |
| CD-05 | CV provenance and edits | v1.1 §§7, 9 and 25 require source type/evidence/latest edit timestamp | HF-DB-003 §§5.2–5.4 requires ownership/provenance; HF-BR-001 and HF-ME-001 expect traceable evidence; v1.1 DB2-OD-019 states latest timestamp is not full edit history | Strongly aligned requirement; full edit history and source model remain unresolved | Keep origin/source integrity; decide whether append-only edit audit is required. Product Owner, Technical Lead, Security/Privacy. |
| CD-06 | Application snapshots | v1.1 §§13, 19.5 and 24.3 define submitted CV/vacancy snapshots and immutability | HF-DB-003 §§6.1–6.4; HF-DB-004 §6 expects submitted CV ownership refinement; HF-DB-001 §11.1 and HF-SRS application workflow | Intent aligns, but application table fields/composite FKs must be checked against all docs | Publish exact FK/unique-key matrix and explicit update/delete rules. Technical Lead. |
| CD-07 | Assessment context/evidence | v1.1 §§15,19.6; evidence links and project evaluations | HF-DB-003 §§7.1–7.6 names context, app consistency, requirement and evidence constraints; HF-ME-001 distinguishes candidate self and recruiter applicant contexts | Aligned intent; exact submitted CV and source version integrity needs direct validation | Reconcile all composite keys and source refs. Technical Lead. |
| CD-08 | Recommendations | v1.0 section 11.5 includes recommendations in result detail; v1.1 `assessment_results` includes explanation/recommendation fields per table definition | HF-DB-001 §12.7 has separate logical `recommendations`; HF-ME-001 §3 includes RecommendationService; API and SRS define recommendation behavior | Physical representation changed/ambiguous, not a product conflict | Confirm result payload vs separate rows, visibility by assessment context and version binding. Product Owner + Technical Lead. |
| CD-09 | Recruiter notes | HF-DB-002 v1.0 DB-OD-006 says notes are excluded pending requirements; v1.1 has no notes table | HF-DB-001 §11.6 defines `application_notes`; Frontend Component Architecture.png displays “Internal Recruitment Notes” | Conflicting scope signals; no corresponding 46-table physical entity | Treat as unapproved/deferred until Product Owner decision; remove or label diagram element in a future authorized edit. |
| CD-10 | Sharing and visibility | v1.1 has candidate grants; DB2-OD-011 keeps sharing outside applications open | HF-DB-001 §§11.3–11.4 has authorisations and visibility settings; HF-DB-003 §8 and HF-SEC-001 govern scoped access | Grant entity exists but policy is unresolved; visibility table absent | Preserve grants, enforce recipient/owner path; decide outside-application sharing and visibility semantics. Product Owner + Security/Privacy. |
| CD-11 | RLS coverage | v1.1 §21 includes proposed coverage; DB2-OD-005/006 open | HF-DB-003 §9 starts with organisation-owned data and separate candidate policies; DB3-OD-001–003 open; HF-DB-004 §§9.3–9.4 gates enablement on tested context | Proposed matrices must not be represented as approved policy or executable control | Reconcile a table-by-table policy matrix, context lifecycle and threat model; enablement remains gated. Security/Privacy + Technical Lead. |
| CD-12 | Runtime roles / audit | v1.1 §§22,28 describes strong runtime restrictions and append-only audit | HF-DB-003 §§9.5 and 20; HF-DB-004 §§9,15 separately define role/RLS sequencing and open operational decisions | Intent aligns; concrete grants, ownership, function execution and privileged correction are not settled | Treat as target requirements until role matrix is reviewed and privileges tested. Technical Lead + Security/Privacy. |
| CD-13 | Retention | v1.1 `retention_records` and DB2-OD-008/018 leave periods/reference design open | HF-DB-001 §26.5, HF-DB-003, HF-DB-004 DB004-OD-009, HF-SEC-001 all require policy-defined retention | Consistent that no periods are fixed, but implementation specifics are incomplete | Define record classes, deletion effects, backups/legal holds and audit retention with privacy/legal review. |
| CD-14 | Migrations | v1.1 §27 states migration compatibility requirements | HF-DB-004 v1.0 is detailed strategy with ordering, RLS sequencing, safety and recovery requirements; status Draft — Pending Approval | DB-004 is the migration authority; avoid duplicate prescriptive sequencing in DB-002 | Keep DB-002 focused on physical requirements and cross-reference DB-004 for execution; reconcile exact inventory once DB-002 reviewed. |
| CD-15 | Physical table inventory | v1.1 §5 and individual definitions give 46 tables | HF-DB-001 has logical concepts not all represented physically; HF-DC-001 says final structure to be defined | Inventory count approved, but concept mapping and table origin split not established by these docs | Keep 46 names; document exceptions and obtain evidence for 35/11 split. |
| CD-16 | Lifecycle values | v1.1 §25.1 marks values proposed and DB2-OD-021 requires approval | HF-DB-003 §11 has approved-value rules without necessarily matching every v1.1 list; API/SRS define lifecycle behavior | Need value-by-value comparison; do not implement proposed CHECK values as approved | Create a single lifecycle matrix, identify transition rules, route changes to Product Owner/Technical Lead. |
| CD-17 | Search / semantic matching | v1.1 DB2-OD-015 leaves full-text/vector choice open | HF-DB-001 §22 and HF-ME-001 describe semantic/hybrid matching; architecture has future extensibility and search references | Product intent may exceed physical search decision; no vector extension is approved by the database doc | Keep provider/index choice open; document current MVP contract vs future extension. Product Owner + Technical Lead. |
| CD-18 | Notifications / operational entities | v1.1 includes notifications, processing activities, retention, jobs | DB-001 does not define all as entity headings; SRS/API/security describe capabilities | Table-level representation is new/expanded relative to logical design | Add mapping and rationale, confirm data minimization and polymorphic references. Technical Lead + Security/Privacy. |

## 3. Named specifications reviewed

- HF-DB-001 v2.0, revised logical design draft.
- HF-DB-003 v1.0, Product Owner approved; Technical Lead and Security/Privacy review pending.
- HF-DB-004 v1.0, draft pending approval.
- HF-BR-001 v2.0 and HF-ME-001 v2.0, revised drafts.
- HF-SEC-001 v2.0, revised draft.
- HF-API-001 v2.0, revised draft.
- HF-SRS-001 v2.0, initial two-sided MVP draft; HF-US-001 user stories.
- HF-ARCH-001 v2.0, revised architecture draft; MVP scope and change-set documents.

## 4. Reconciliation order

1. Lock the approved physical names and source inventory; resolve 35/11 classification evidence.
2. Approve a logical-to-physical mapping and open-decision carry-forward.
3. Reconcile composite integrity and assessment/application snapshots with DB-003.
4. Reconcile lifecycle, retention, RLS and database privilege requirements with DB-003/004 and SEC-001.
5. Reconcile scoring and recommendation storage/visibility with BR-001, ME-001, API-001 and SRS.
6. Only then produce the ERD from the reviewed physical schema.

## 5. Approval boundaries

This report records recommendations only. Product decisions remain with the Product Owner; physical constraint, FK, migration and PostgreSQL feasibility decisions require Technical Lead review; RLS, privacy, retention and audit controls require Security/Privacy review. HF-DB-003’s existing partial approval status must remain unchanged unless new evidence is supplied.
