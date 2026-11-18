# HireFit — Phase 4 ERD Prerequisite Checklist

| Document information | Details |
|---|---|
| Document ID | HF-DB-P4-004 |
| Version | 1.0 |
| Status | ERD preparation checklist — no diagram generated |
| Date | 13 November 2026 |
| Baseline | HF-DB-002 v1.2; HF-DB-003 v1.1; Phase 3 ERD Readiness Assessment |

## 1. Authoritative ERD gate

- [ ] Resolve DB2-OD-030: one primary source FK versus one-to-many project-evidence relationship. If multiple links are approved, explicitly approve its physical table/inventory effect before diagramming the authoritative model.
- [ ] Technical Lead validates an exhaustive FK matrix against all 46 table definitions: PK and referenced unique keys, composite columns/order, nullability, cardinality, optionality, delete action and index coverage.
- [ ] Confirm whether approved Product Owner choices add entities/relationships: recruiter assignment (DB2-OD-017), full edit history (019), recruiter notes (025), organization verification (027), skill catalogue (013), typed retention references (018). If none are approved, do not invent them.
- [ ] Resolve only relationship-level ownership choices needed for exact edges: self-assessment JD ownership (020), candidate sharing recipient relation (011), application reapplication uniqueness (002).

## 2. Relationship ownership by reviewer

### Product Owner decisions

- [ ] Project-to-evidence multiplicity (DB2-OD-030); determines edge topology/table count.
- [ ] Recruiter-vacancy assignment, if required (DB2-OD-017).
- [ ] Project edit-history entity (DB2-OD-019), notes (025), organization verification (027), skill catalogue (013), typed retention entity (018) only if approved.
- [ ] Sharing recipient and self-assessment source ownership (DB2-OD-011/020), with Security/Privacy and TL validation.

### Technical Lead confirmation

- [ ] Confirm each composite FK matches a declared unique key and represents the intended same-candidate, same-organization, same-CV-version or same-assessment context.
- [ ] Confirm junction uniqueness and cardinalities (`role_permissions`, project technologies, assessment evidence, and any approved project evidence junction).
- [ ] Confirm optional versus mandatory relationship ends from nullable FK columns; do not infer from prose alone.
- [ ] Confirm application submitted CV identity/version and assessment evidence/project evaluation provenance relationships per HF-DB-003 v1.1.

### Security/Privacy confirmation

- [ ] Confirm ownership paths for candidate CVs/evidence, organization resources, application-scoped recruiter access and sharing grants.
- [ ] Confirm RLS policy decisions do not imply unmodeled relationships; display security boundaries as notes if they are not FK relations.

## 3. Relationships supportable from established requirements

- User to candidate profile; profile to CV; CV to immutable CV versions; versions to extraction/evidence and structured experience.
- Organization to memberships, organization-scoped roles, vacancies and applications; role permissions through junction.
- Saved JD/vacancy to immutable versions and version-specific requirements.
- Application to exact submitted CV identity/version and vacancy version.
- Assessment to its exclusive candidate or recruiter/application context, exact source versions and scoring-configuration version.
- Assessment to requirement snapshots, evidence links, project evaluations and result; project counting uniqueness remains explicit.
- Project to technologies through the normalized technology junction; project type classification relation.

These established edges still require FK-by-FK technical verification before authoritative publication.

## 4. Assumptions allowed only on a labelled draft

- Project name/description optionality (DB2-OD-031) affects attribute nullability, not topology; display as unresolved attribute constraint.
- Unverified 35/11 classification (DB2-OD-022) does not change the 46 named tables.
- UUID generation, lifecycle values, RLS, runtime roles, retention periods, audit policy, index strategy and delete actions may remain open if the drawing does not claim to encode them.
- Polymorphic retention/notification/job/audit target references are not ordinary FK edges. Show only actual FKs and annotate the polymorphic identifier; do not draw fictitious relations.
- If a draft depicts one `source_evidence_id`, label it “current v1.2 assumption; DB2-OD-030 open.”

## 5. ERD status criteria

**Draft ERD permitted:** current 46 tables with unresolved assumptions clearly marked, after source relationship inventory is cross-checked. **Authoritative complete ERD permitted:** all relationship-changing decisions are resolved and the exhaustive FK/cardinality/optionality review is complete. This phase creates no diagram.

