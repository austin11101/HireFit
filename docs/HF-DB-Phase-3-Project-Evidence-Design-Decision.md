# HireFit — Project Evidence Design Decision

| Document information | Details |
|---|---|
| Document ID | HF-DB-P3-001 |
| Version | 1.0 |
| Status | Decision review — pending Product Owner and Technical Lead review |
| Date | 13 November 2026 |
| Baseline | HF-DB-001 v2.1; HF-DB-002 v1.2; HF-DB-003 v1.1; HF-DB-004 v1.1 |

## 1. Decision required

HF-DB-001 §9.5 models `project_evidence` as multiple source records for one candidate project. HF-DB-002 v1.2 §7.6 stores one optional `candidate_projects.source_evidence_id`, described as an intentional primary-evidence limit. This is DB2-OD-030. HF-DC-001 §6, HF-BR-001 §8.2 and HF-ME-001 §8 require evidence traceability and do not approve this cardinality limit.

## 2. Impact analysis

1. **Ownership:** each linked source must remain within the candidate's authorized data and the project’s exact `cv_version_id`; recruiter access remains application/share scoped.
2. **Provenance:** `cv_evidence` records are tied to extraction and a CV version. A project link must preserve that chain; a bare text/JSON pointer cannot provide equivalent FK integrity.
3. **Multiple sources:** one primary FK cannot represent two independent evidence spans/documents without duplicate project rows or an unstructured side channel.
4. **Confidence/verification:** project-level confidence does not explain which of several sources supports which claim. A link-level confidence/role could, but adding such attributes needs product definition.
5. **Matching:** direct and related project matches need separately traceable supporting evidence; missing a link is not proof the candidate lacks experience. Preserve no-double-counting by project identity.
6. **Assessment snapshot:** `assessment_evidence` already snapshots requirement-to-evidence links; it does not by itself represent the project-to-source association. `project_evaluations` should continue to identify the project and prevent duplicate contribution per requirement.
7. **Reuse:** source evidence may be referenced by multiple authorized assessments. Each assessment must remain pinned to its CV version and access context.
8. **Deletion/retention:** source records and completed assessment evidence need retention-aware handling; cascading deletion could erase auditability. Final retention and delete actions remain open under DB2-OD-008 and FK-action review.
9. **Relationships/indexes:** a junction needs composite same-version FKs, uniqueness and indexes in both lookup directions; each FK needs explicit delete behavior.
10. **Access boundary:** project links must inherit candidate ownership and never create an independent recruiter authorization path.

## 3. Viable alternatives

### A. Retain one primary source reference (current v1.2)

**Logical model:** one primary evidence item per project. **Physical model:** existing nullable `source_evidence_id` plus `(source_evidence_id, cv_version_id)` FK to `cv_evidence(id, cv_version_id)`.

Advantages: no inventory growth; straightforward same-version integrity; supports a primary provenance pointer and current 46-table plan. Disadvantages: cannot express the logical one-to-many requirement or independently cite several evidence segments; duplicate project rows can distort inventory and scoring; aggregate text/arrays weaken referential integrity. Assessment workflow remains possible for one cited source but has reduced evidence coverage. Migration is minimal. Security remains simple, subject to current owner/access checks.

### B. Restore a relational project-to-evidence association

**Logical model:** one project has zero-to-many evidence links. **Physical model:** add a table such as `candidate_project_evidence` (or formally map the existing logical `project_evidence`) with `candidate_project_id`, `cv_version_id`, `cv_evidence_id`, and only approved association metadata. Enforce `(candidate_project_id, cv_version_id)` to the project composite key, `(cv_evidence_id, cv_version_id)` to evidence, `UNIQUE(candidate_project_id, cv_evidence_id)`, and indexes for project and evidence lookup. A required primary/role distinction should be specified before adding such a field.

Advantages: implements approved logical multiplicity; supports source-level verification/confidence and assessment traceability without duplicating projects. Disadvantages: increases physical inventory from 46 to 47 unless a documented table mapping/restructure is approved; requires ORM/API, matching, migration and retention changes. Migration can seed at most one link from each existing `source_evidence_id`; missing or ambiguous links must not be fabricated. Security policies must verify project owner, CV version and authorized recipient. This same-version design does **not** combine evidence across different CV versions; cross-version real-world project identity is a separate decision.

### C. Store evidence identifiers in an array or JSON field

Rejected as a full alternative: it can encode multiple values without a junction, but cannot enforce each evidence FK/version or reliably index and revoke individual links. It does not meet the integrity intent of HF-DB-001 and creates harder migration and access review.

## 4. Recommendation for review

Prefer Alternative B if HF-DB-001 §9.5 and the evidence-first rules are the accepted product requirement. The existing single FK is an intentional but material loss of that capability. A relational association is the smallest integrity-preserving model that represents multiple sources; approve its inventory impact explicitly before physical revision. If MVP intentionally limits each project to one source, retain Alternative A only after Product Owner approval and revise the logical baseline to state the same limit. Do not imply that one source is sufficient merely because it is already in v1.2.

## 5. Approvals and blocking

Product Owner: decide whether one or multiple sources are required for MVP. Technical Lead: confirm composite keys, metadata, migration and query/index design. Security/Privacy: confirm ownership, recipient authorization and retention behavior. This decision blocks a complete accurate ERD of project evidence and blocks implementation of the final relationship. A draft ERD could show either alternative only with a conspicuous unresolved assumption.

