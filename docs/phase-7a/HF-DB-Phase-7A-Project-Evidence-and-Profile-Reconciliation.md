# HireFit — Phase 7A Project Evidence and Profile Reconciliation

## 1. Approved design decisions

- **DB2-OD-030:** A project may have multiple evidence records. Use a relational association; retain the relevant candidate and CV version. Validate composite referential integrity, ownership, uniqueness and indexes. The 46-table count does not change silently; if a new physical table is required, explicitly approve and record 46→47.
- **DB2-OD-031:** Project name and description may be NULL in storage. Application validation depends on workflow. Incomplete extracted projects may be retained but are not automatically assessment-eligible. Eligibility follows explicit completeness/evidence rules; never fabricate names/descriptions or infer absent experience from missing data.
- **DB2-OD-019:** Preserve current project state and provenance. Do not add immutable edit-history storage unless dispute reconstruction becomes a defined requirement.

## 2. Logical/physical comparison

| Topic | HF-DB-001 v2.1 | HF-DB-002 v1.2 | Assessment |
|---|---|---|---|
| Project identity | `candidate_projects` belongs to a CV version (§9.2), fields include nullable `project_name` and `project_description` | `candidate_projects` belongs to `cv_version_id`, but `project_name` and `project_description` are `NOT NULL` (§7.6) | Direct DB2-OD-031 contradiction |
| Project provenance | Logical `project_evidence` has both `candidate_project_id` and `cv_version_id` (§9.5); one project may have many evidence records (§14) | Physical project stores one nullable `source_evidence_id`; §7.6 calls this an intentional one-primary-source limit. `cv_evidence` carries CV-version provenance (§9.4) | Direct DB2-OD-030 cardinality conflict; evidence/version/ownership relation must be designed with composite FK proof |
| Evidence naming | `project_evidence` | `cv_evidence` + `candidate_projects.source_evidence_id` | Naming/mapping is unresolved; do not treat as additional logical/physical tables without explicit mapping |
| Project technology | `project_technologies` many-to-many | `candidate_project_technologies` many-to-many | Plausible physical rename/mapping; verify uniqueness and candidate/CV version integrity, retain as mapping item |
| CV/project naming | `cv_documents`, `cv_versions`, projects scoped to version | `cvs`, `cv_versions`, projects scoped to version | Mapping artefact exists but targets DB1 v2.0/DB2 v1.1, so refresh against v2.1/v1.2 |
| Assessment eligibility | Uncertain/insufficient project information should be retained (§9.2); no explicit completeness decision rule | Required project name/description imply incomplete records cannot be stored; no eligibility flag/rule | Storage and assessment eligibility must be separated. Explicit criteria are missing in all six specs |
| Edit history | Current evidence/provenance and correction requirements, no approved independent edit log | `source_type`, original evidence reference and `candidate_edited_at`; no project edit-history table | Consistent with DB2-OD-019; preserve provenance and current state, do not add history table absent approved dispute need |

## 3. Relationship alternatives for later design

The approved rule requires a relational relationship and multiple evidence records; it does not select one physical shape. Options to evaluate:

1. Add `candidate_project_id` to each `cv_evidence` record and enforce that project and evidence belong to the same CV version/profile through composite keys. This may support one evidence record belonging to one project without a new table, but changes evidence ownership semantics and may be inappropriate if evidence is reusable across structured items.
2. Add a dedicated project/evidence association relation. This explicitly represents many-to-many or association attributes and supports uniqueness at the relationship level; if a new table is needed it would make the proposed physical inventory 47 and requires separate approval.
3. Retain a single `source_evidence_id` and duplicate/concatenate evidence elsewhere. This does not satisfy approved multiple-evidence cardinality and is not a compliant option unless separately changed by the Product Owner.

Do not choose between the first two without testing composite candidate/profile/CV-version ownership, evidence reuse, direct/related meaning, duplicate prevention, delete behavior and query/index needs. The Phase 6 Technical Lead review recommends a version-aware relational association and explicit inventory revision only if an added table is actually selected.

## 4. Eligibility and data quality

Logical evidence retention and nullable storage do not by themselves establish assessment eligibility. The reconciled baseline should specify workflow-level completeness and evidence requirements (for extraction, candidate editing, candidate self-assessment and recruiter assessment), how uncertain/missing fields are represented, and what appears in explanations. A missing project name, description or evidence segment must not be fabricated or treated as proof that experience is absent. A persisted completeness flag/status is an implementation alternative, not approved; a deterministic derived rule may be sufficient if it can be audited and queried.

## 5. Inventory and controls

The working physical inventory remains 46 during Phase 7A. The evidence association could fit within 46 if an existing evidence row is given a validated project relationship; a join relation would conditionally require 47. No table, column, constraint, index or relationship is approved or added by this analysis. Any inventory change requires separate explicit authorization and an updated inventory record. Ensure candidate ownership, CV ownership and matching version are proved by composite foreign keys or an equally validated relational invariant; add uniqueness and supporting indexes after query/access-path review. No unapproved immutable project-history table is introduced.
