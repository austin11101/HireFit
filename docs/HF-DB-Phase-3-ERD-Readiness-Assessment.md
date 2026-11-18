# HireFit — ERD Readiness Assessment

| Document information | Details |
|---|---|
| Document ID | HF-DB-P3-004 |
| Version | 1.0 |
| Status | Review assessment — no ERD generated |
| Date | 13 November 2026 |
| Baseline | HF-DB-002 v1.2; HF-DB-003 v1.1; HF-DB-004 v1.1 |

## 1. Conclusion

HF-DB-002 v1.2 defines 46 table sections with PKs, columns, FKs and constraints, and HF-DB-004 v1.1 accounts for all 46 in proposed migration batches. This is enough to start a **draft** ERD, but not enough to claim a complete, accurate and approved ERD. DB2-OD-030 leaves the project-evidence relationship unresolved and could require a 47th junction. The source documents also state that FK actions/index coverage and every relationship still require technical validation.

## 2. Coverage review

| Area | Assessment | Classification |
|---|---|---|
| Table inventory | 46 tables enumerated; 35/11 classification unverified (DB2-OD-022) | Non-blocking documentation issue for ERD; blocks inventory provenance approval. |
| Primary keys | Each table subsection declares a PK, with documented Laravel exceptions for `sessions` and `password_reset_tokens` | Sufficient for draft; verify actual uniqueness and referenced keys during technical review. |
| Foreign keys/composites | Core ownership/version/context composites are described and HF-DB-003 refinements are carried forward; full FK-by-FK audit remains pending | Generation possible with explicit assumptions; implementation approval blocked pending validation. |
| Unique constraints | Named or described for important identities, junctions and snapshots; no consolidated all-constraint matrix | Generation possible; complete constraint validation is not established. |
| Cardinalities/optionality | Relationship summary §31 is selective rather than exhaustive; optionality must be inferred from nullability and FK direction | Possible with explicit assumptions; verify every FK before release. |
| Junctions | `role_permissions`, `candidate_project_technologies` and assessment association structures are represented | Draftable; check composite tenant scope and uniqueness. |
| Tenant/candidate ownership | Candidate, organisation, application and sharing scopes are modeled; Laravel authorization is primary and RLS is proposed defense in depth | Diagram can show FK ownership; policy implementation is not an ERD prerequisite. |
| Version/snapshot relationships | CV/JD/vacancy versions, application submission and assessment contexts are represented | Draftable; verify composite references against HF-DB-003. |
| Evidence provenance | CV extraction/evidence links and one project source FK exist | **ERD blocking** for the final accurate project-evidence model until DB2-OD-030 resolves. |
| Assessment | Assessment requirements, evidence, project evaluations and results are enumerated | Draftable; confirm all same-assessment/version composites. |
| Operational/audit | `ai_processing_jobs`, `notifications`, `retention_records`, `audit_logs` are included; polymorphic targets cannot be conventional FKs | Diagram actual FKs and annotate polymorphic references; non-blocking with a note. |

## 3. Issues by ERD impact

### ERD blocking

- **DB2-OD-030:** one source FK versus logical one-to-many project evidence. A final relationship layout and table set cannot be accurate until decided.
- **Full FK/relationship verification:** DB2 §§19 and 31 plus HF-DB-003 describe requirements but do not provide a validated exhaustive edge/optionality matrix. Before calling the ERD complete, reconcile every FK, composite key, cardinality and optional endpoint against the table definitions.

### ERD possible with explicit unresolved assumption

- DB2-OD-031: nullable versus required project name/description affects attribute optionality, not relationship topology.
- DB2-OD-022: unverified 35/11 classification does not change the extant 46 names.
- Self-assessment ownership (DB2-OD-020), lifecycle values (021), recruiter assignment (017), and polymorphic retention references (018): show currently defined relationships and label absent/conditional relationships rather than inventing edges.
- RLS, runtime roles, retention periods, delete actions and indexes are not generally relationship geometry; annotate separately where useful.

### Non-blocking for ERD generation

- UUID generation, MFA policy, deduplication scope, recovery objectives, audit retention/tamper controls, vector search, notes scope, and 35/11 documentary classification. These remain important approval or implementation issues but do not prevent a relationship diagram of the current proposed model.
- Polymorphic references from retention/operational/audit records cannot be shown as ordinary FK edges; document them as typed application references and avoid drawing false FKs.

## 4. Readiness gate

After the Product Owner and Technical Lead resolve DB2-OD-030, generate the draft from v1.2 and an exhaustive FK matrix; mark remaining assumptions visibly. Security/Privacy and technical reviews must still approve their relevant ownership and access relationships. This assessment does not generate or authorize the ERD.

