# HF-DB-001 to HF-DB-002 Logical–Physical Mapping

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-DB-MAP-001 |
| Version | 2.0 |
| Status | Current Requirements-to-Schema Traceability Register — Working; Technical Lead Review Pending |
| Logical source | HF-DB-001 v2.4; approved requirements from HF-SRS-001 v2.1 and HF-US-001 v2.2 |
| Physical target | HF-DB-002 v1.5, requirements-aligned physical working draft |
| Revised | 17 November 2026 |

> **Phase 9A/PO-PACK-02 correction note — 18 November 2026:** Assessment application existence, non-null application/candidate/vacancy/organisation context, CV/profile and version ownership, and assessment/application CV-pair equality are separate proposed guarantees (HF-DB-002 §§15.1/19.6; HF-DB-003 §7). A constraint trigger is recommended for cross-row equality, subject to Technical Lead validation of concurrency and all write paths. PO-PACK-02 permits application CV pair NULL only while awaiting evidence; every assessment requires the supplied, validated exact CV version. The 46-table inventory and logical requirements are unchanged; implementation remains unauthorized.

## 1. Mapping principles

HF-DB-001 describes logical concepts; HF-DB-002 specifies proposed PostgreSQL tables. Approved SRS v2.0 and User Stories v2.0 control required behavior. Similar names do not establish equivalent columns or constraints. A mapped relationship must be checked for ownership, tenant scope, version identity and provenance. This register traces logical entities, physical tables, attributes and important constraints; it does not claim DDL has been tested or approved.

“Many-to-one” means multiple logical concepts are stored or represented by a single physical table; “conceptual only” means there is no corresponding table in the 46-table inventory. Physical table names are not changed by this mapping.

## 2. Logical entity mapping register

| HF-DB-001 logical entity | HF-DB-002 physical mapping | Mapping | Ownership / tenant | Versioning / provenance | Conflict or gap and disposition |
|---|---|---|---|---|---|
| `users` | `users` | 1:1 | Shared account; candidate capability is separate from recruiter membership | Account lifecycle, not CV version | Preserve. Confirm one user can hold both candidate and recruiter capabilities. |
| `user_profiles` | `candidate_profiles` | 1:1 concept | Candidate profile belongs to user | Profile state; must not collapse CV versions | Retain logical candidate profile concept; use physical name in schema references. |
| `organisations` | `organisations` | 1:1 | Tenant owner | Organisation lifecycle | Preserve; organisation verification workflow remains open. |
| `organisation_memberships` | `organisation_memberships` | 1:1 | Organisation + user tenant membership | Membership lifecycle | Preserve; composite same-organisation role relationship required. |
| `organisation_invitations` | `organisation_invitations` | 1:1 | Organisation scoped | Expiry/acceptance lifecycle | Preserve; canonical email and membership conversion require explicit constraints. |
| `cv_documents` | `cvs` | 1:1 concept | Candidate profile owns CV | CV identity has many immutable versions | Align names; preserve profile ownership and historical version references. |
| `cv_versions` | `cv_versions` | 1:1 | Through `cvs` to candidate | Immutable version; exact submitted version retained | Preserve; verify composite ownership FKs and immutability enforcement. |
| `candidate_skills` | `cv_skills` | 1:1 concept | Candidate/CV version scoped | Source and evidence provenance required | Reconcile table columns and whether skill row is tied to exact CV version. |
| `candidate_experience` | `cv_employment_history` | 1:1 concept | Candidate/CV version scoped | Extracted/entered/edited provenance | Preserve concept; current-employment/date and source rules need consistent checks. |
| `candidate_education` | `cv_education_history` | 1:1 concept | Candidate/CV version scoped | Source provenance | Preserve; reconcile edits and source evidence path. |
| `project_types` | `project_types` | 1:1 | Reference taxonomy | Taxonomy version/governance not specified | Preserve; taxonomy governance remains open. |
| `candidate_projects` | `candidate_projects` | 1:1 concept | Candidate and CV version | Project identity, source evidence, recency | Preserve project scoring dimensions and deduplication rules; verify CV version binding. |
| `technologies` | `technologies` | 1:1 | Reference catalogue | Catalogue lifecycle open | Preserve; distinguish from skill catalogue governance. |
| `project_technologies` | `candidate_project_technologies` | 1:1 relationship, renamed physical junction | Inherits project owner | Project and technology references | Use approved physical name; maintain logical many-to-many relation. |
| `project_evidence` | `cv_evidence` plus unresolved project/evidence association | Approved one-to-many logical relationship | Candidate + exact CV version | Extraction and source provenance | Approved DB2-OD-030 requires multiple evidence records per project. The v1.5 physical model does not yet represent this fully; evaluate an evidence-row FK versus an association table. No structure or 47th table selected. |
| `job_descriptions` | `saved_job_descriptions` | 1:1 concept | Candidate/user-owned in v1.1 model | Has many JD versions | Preserve saved JD concept; imported/shared ownership is an open decision. |
| `job_description_versions` | `job_description_versions` | 1:1 | Through saved JD owner | Immutable, version-specific requirements | Preserve. |
| second `organisations` occurrence in DB-001 | Same `organisations` table | Duplicate logical heading | Same tenant | N/A | Remove duplicate definition during DB-001 reconciliation; it is not a second entity. |
| `vacancies` | `vacancies` | 1:1 | Organisation-owned | Has many vacancy versions | Preserve tenant boundary. |
| `vacancy_versions` | `vacancy_versions` | 1:1 | Inherits vacancy organisation | Immutable snapshot | Preserve exact application submission version. |
| `job_requirements` | `job_description_requirements` | 1:1 concept | Through saved JD/version | Version-specific normalized requirements | Rename conceptually in mapping only; verify requirement semantics and owner path. |
| `vacancy_requirements` | `vacancy_requirements` | 1:1 | Through vacancy version/organisation | Version-specific | Preserve and verify version FK. |
| `applications` | `applications` | 1:1 | Candidate + vacancy + organisation | Vacancy version immutable; CV identity/version when supplied | CV optional at submission; a no-CV application awaits evidence and cannot be assessed. Application CV pair may be NULL before supply; TL validates constraints (PO-PACK-02). |
| `application_documents` | No direct table; submitted CV/version references on `applications` | Conceptual absorption | Candidate owns submitted CV; recruiter access through authorized application | Exact snapshot at submission | Keep no extra table without approval; verify current physical columns fully represent snapshot semantics. |
| `candidate_sharing_authorisations` | `candidate_sharing_grants` | 1:1 concept | Candidate owner and one authorized recipient | Grant expiry/revocation | Preserve distinct access mechanism and recipient integrity. |
| `candidate_visibility_settings` | `candidate_profiles` visibility fields, if the v1.1 field has matching semantics | Conceptual-to-column (tentative) | Candidate-owned | Current setting, not history | Verify exact field and product meaning; do not assert full mapping until inspected against requirements. |
| `application_status_history` | `application_status_history` | 1:1 | Inherits application tenant and candidate | Append-only lifecycle history | Preserve; verify actor, transitions and no update/delete runtime privileges. |
| `application_notes` | No physical mapping | Conceptual only / deferred | Recruiter/organisation context if approved | Retention/access rules absent | HF-DB-002 v1.0 says deferred pending requirements; retain as excluded/open, not silently add. |
| `scoring_configurations` | `scoring_configurations` + `scoring_configuration_versions` | 1:many | Configuration owner/admin scope to resolve | Versioned parameters | Preserve configuration version; verify assessment FK references immutable version, not mutable parent. |
| `assessments` | `assessments` | 1:1 | Candidate; self-assessment or authorized recruiter/application | Exact validated CV version, JD/vacancy and scoring config | Every assessment requires a CV/version pair; recruiter assessment must match the application's supplied, validated CV snapshot. TL validates integrity and write paths. |
| `assessment_results` | `assessment_results` | 1:1 | Inherits assessment | Completed result should be immutable/reproducible | Preserve; reconcile permitted correction/recalculation lifecycle. |
| `requirement_matches` | `assessment_requirements` | 1:1 concept | Inherits assessment and source context | Requirement snapshot per assessment | Preserve normalized evaluated requirements and source linkage. |
| `project_match_results` | `project_evaluations` | 1:1 concept | Assessment plus candidate project evidence | Project metrics and rationale | Preserve direct/related distinction, factors and duplicate-count prevention. |
| `requirement_match_evidence` | `assessment_evidence` | 1:1 concept | Assessment requirement + CV evidence | Source CV version must match assessment | Verify composite integrity and duplicate link rule. |
| `recommendations` | `assessment_results` fields/payload, if confirmed; no separate table in v1.5 | Tentative result payload | Candidate/recruiter visibility differs by context | Must retain assessment/version context | Validate payload, versioning and role-specific projection against SRS, User Stories, HF-ME-001 and API. No separate table is selected. |
| `ai_processing_logs` | `ai_processing_jobs` | 1:1 concept with changed purpose | Related record context, possibly polymorphic | Job attempts/status, not full prompt history | Preserve diagnostics while minimizing personal data; define orphan handling and retry identity. |
| `audit_events` | `audit_logs` | 1:1 concept | Actor/organisation/resource context | Append-only audit history | Preserve; define retention, tamper controls and access. |
| `privacy_requests` | `privacy_requests` | 1:1 | Requester may be unverified initially | Request lifecycle | Preserve; reconcile v1.1 fields and request workflow with security specification. |
| Background processing (logical process) | `ai_processing_jobs`, `notifications`; workers are architecture components | Logical process maps to table(s) + component | Candidate/tenant scope by related resource | Async state and notifications | Keep distinction between persistent entities and deployed/logical components. |

## 3. Relationship and ownership checks required

1. **Candidate/CV:** `users` → `candidate_profiles` → `cvs` → `cv_versions`; all extracted structured data and evidence must retain candidate and source-version ownership.
2. **Project evidence:** extraction and evidence links need to lead to the exact candidate project and CV version without treating missing evidence as absence of experience.
3. **JD/vacancy:** requirements must belong to exact source versions. Assessment requirements must snapshot that source context.
4. **Application:** candidate, organisation, vacancy and vacancy version must be mutually consistent and preserved after later edits. CV is optional at submission; a no-CV application awaits evidence and is not assessment-eligible. Bind the supplied CV identity/version when provided (PO-PACK-02).
5. **Assessment:** recruiter assessment uses authorized application context only after a CV is supplied and validated; every assessment pins its exact CV version. Self-assessment requires an owned or explicitly authorized JD (DB2-OD-020); physical authorization, nullable application CV key and cross-row enforcement require Technical Lead validation.
6. **Sharing:** owner and exactly one recipient must be enforced; grant authorization must not imply access to all candidate CVs.
7. **Scoring:** assessment must reference a specific scoring configuration version so results remain reproducible.

## 4. Logical concepts without a confirmed physical representation

`application_notes` is explicitly absent/deferred. `candidate_visibility_settings` may be a candidate profile attribute but requires semantic confirmation. `recommendations` may be result JSON in v1.1 but needs explicit schema/API agreement. The architecture’s recommendation service is a software responsibility, not evidence of a standalone database table. No table should be added to force one-to-one correspondence.

## 5. Current disposition

HF-DB-001 v2.4 remains the logical design; HF-DB-002 v1.5 is its physical working counterpart. Preserve approved logical concepts and distinguish them from physical structures. The duplicate `organisations` heading is not a second entity. Keep the physical inventory at 46 pending justified technical review and explicit inventory approval.

## 6. Requirements-to-attribute traceability

The column list for each physical table is the table definition in the cited HF-DB-002 subsection. The FR/US references below establish the behavior supported by that table; all descriptive, state, version, provenance, visibility, ownership and audit columns must be justified against that behavior. Generic identifiers/timestamps support identity, ordering, lifecycle and audit needs and remain technical choices. A column whose purpose cannot be traced to the requirement set or a necessary integrity/security control is a gap for Technical Lead review, not silently approved by its presence in the draft. Nullability is governed by the explicit row notes and HF-DB-002 v1.5 §34.2.

| Physical table | Attribute definition | Requirement/story trace | Required invariant / unresolved point |
|---|---|---|---|
| `users` | DB2 §6.1 | FR-001–008, FR-059–063; US-001–004, US-072 | Account identity and status; auth/token storage and closure/security policy gates. |
| `sessions` | §6.2 | FR-003–007; US-002 | Session belongs to authenticated account; session engine/expiry is technical. |
| `password_reset_tokens` | §6.3 | FR-005; US-003 | Secret must be protected, single-use/expiring; exact token storage/identity key requires TL/Security review. |
| `email_verification_tokens` | §6.4 | FR-002; US-001 | User ownership and expiry/replay; no raw token exposure. |
| `user_mfa_methods` | §6.5 | SRS security/authentication NFRs; PO-PACK-14 | Conditional support only; MFA scope and required methods are unresolved. |
| `user_recovery_codes` | §6.6 | SRS security/authentication NFRs; PO-PACK-14 | Conditional support only; hashing, one-use and reset rules require approval. |
| `candidate_profiles` | §7.1 | FR-006, FR-064, FR-072; US-004, US-032 | User ownership; visibility consent recorded and enforced; exact discovery fields remain open (PO-PACK-09). |
| `cv_skills` | §7.2 | FR-016–018, FR-066, FR-074; US-006–008, US-031 | Candidate/CV-version provenance and correction origin; global skills catalogue not implied. |
| `cv_employment_history` | §7.3 | FR-014, FR-018, FR-065, FR-074; US-006–008, US-029 | Candidate/CV-version ownership and source/edit provenance; date rules validated technically. |
| `cv_education_history` | §7.4 | FR-015, FR-018, FR-067, FR-074; US-006–008, US-031 | Candidate/CV-version ownership and source provenance. |
| `project_types` | §7.5 | FR-079, FR-130–133; US-033, US-042 | Taxonomy governance and cross-reference validity remain open. |
| `candidate_projects` | §7.6 | FR-068–071, FR-075; US-030, US-033 | `project_name`/`project_description` nullable; explicit completeness rules; source evidence cannot remain a sole one-to-one relationship. |
| `organisations` | §8.1 | FR-082, FR-084–087, FR-091; US-035–039 | FR-082 vs US-035 internal conflict on creation; verification deferred (DB2-OD-027); ownership/initial role unresolved (PO-PACK-07). |
| `permissions` | §8.2 | FR-060–063, FR-088–091; US-038 | Permission names/capabilities require PO/TL definition; no individual role is approved by this table. |
| `organisation_roles` | §8.3 | FR-060–063, FR-088–091; US-038 | Same-organisation scope; exact role set/capabilities and initial role are open (PO-PACK-07/08). |
| `role_permissions` | §8.4 | FR-060–063, FR-088–091; US-038 | Unique role/permission mapping and tenant safety; permission policy requires approval. |
| `organisation_memberships` | §8.5 | FR-062, FR-088–090; US-037–038 | Unique user/organisation membership and same-organisation role FK; membership does not grant unrestricted candidate access; no vacancy assignment (DB2-OD-017). |
| `organisation_invitations` | §8.6 | FR-083, FR-088; US-037–038 | Invitation authority, acceptance and initial membership are unresolved (PO-PACK-06–08); no acceptance flow is approved by the structure alone. |
| `cvs` | §9.1 | FR-009–011, FR-019, FR-073–075; US-005, US-008 | Candidate ownership; default CV is zero-or-one; file deduplication policy remains open. |
| `cv_versions` | §9.2 | FR-009–020, FR-073–076; US-005–008 | Immutable file/version identity and private storage; exact version is bound when used. |
| `cv_extractions` | §9.3 | FR-012–018, FR-020, FR-074–075; US-006–008 | Exact source CV version; reprocessing/retry policy and extraction retention remain technical/privacy gates. |
| `cv_evidence` | §9.4 | FR-074–075, FR-130–135, FR-142, FR-145; US-030, US-033–034, US-057 | Exact candidate/CV-version provenance; requires unresolved project association for many evidence rows per project (DB2-OD-030). |
| `technologies` | §10.1 | FR-070, FR-133; US-030–031 | Project technology catalog only; governance and deduplication remain open. |
| `candidate_project_technologies` | §10.2 | FR-070, FR-133; US-030 | Unique project/technology relationship; retain candidate-project ownership and technology source. |
| `saved_job_descriptions` | §11.1 | FR-021–023, FR-031–032, FR-077; US-009, US-012–013 | Owner and explicit shared access; do not assume candidate-owned-only or CV-grant authorization. |
| `job_description_versions` | §11.2 | FR-077–080; US-009–012 | Immutable versions and exact source references. |
| `job_description_requirements` | §11.3 | FR-024–030, FR-079–081; US-010–012 | Requirement type/version/owner must match exact JD version; taxonomy remains governed separately. |
| `vacancies` | §12.1 | FR-092–098, FR-103–107; US-040, US-043–047 | Organisation ownership and authorized access; vacancy assignment deferred (DB2-OD-017). |
| `vacancy_versions` | §12.2 | FR-093–107; US-041–045 | Immutable source version; lifecycle/publication and requirement links must match. |
| `vacancy_requirements` | §12.3 | FR-099–102; US-042–043 | Requirements belong to exact vacancy version. |
| `applications` | §13.1 | FR-108–115, FR-117; US-049–051, US-060 | One active per profile/vacancy; immutable candidate/org/vacancy context; CV optional at submission and pair nullable only while awaiting evidence (PO-PACK-02). |
| `application_status_history` | §13.2 | FR-111–117; US-050–051, US-060 | Append-only actor/time/reason; transitions and audit must match Phase 6 approvals. |
| `candidate_sharing_grants` | §14.1 | FR-118–126; US-032, US-052–053 | Outside-application sharing deferred from MVP (DB2-OD-011); grant is not application access and requires exactly one recipient. |
| `assessments` | §15.1 | FR-032–044, FR-127–139; US-013–018, US-033–034, US-048, US-054 | Separate application-existence FK; non-null assessment/application candidate-vacancy-organisation context; required CV/version ownership FKs; equality to the supplied, validated application CV snapshot. Trigger/alternative cross-row enforcement requires TL validation; shared-JD authority requires explicit authorization. |
| `assessment_requirements` | §15.2 | FR-024–030, FR-038–043, FR-080, FR-131–137; US-011, US-016–018, US-033 | Frozen requirement and same-source-version context; no cross-assessment references. |
| `assessment_evidence` | §15.3 | FR-041, FR-130–145; US-017, US-033–034, US-057 | Evidence must match assessment/CV-version context; duplicate evidence links prevented. |
| `project_evaluations` | §15.4 | FR-068–075, FR-130–137; US-030, US-033–034, US-057 | Preserve direct/related distinction, component explanations and no duplicate project counting. |
| `assessment_results` | §15.5 | FR-042–058, FR-140–150; US-014–021, US-034, US-055, US-062–064 | Immutable result/version and authorized candidate projection; comparison conflict PO-PACK-03 and challenge storage remain open. |
| `scoring_configurations` | §16.1 | FR-044, FR-129, FR-139, FR-168; US-013–021, US-054–055 | Owner/admin scope and lifecycle require validation; no active configuration mutated in place. |
| `scoring_configuration_versions` | §16.2 | FR-044, FR-129, FR-139, FR-168; US-013–021, US-054–055 | Immutable exact version and assessment FK; score-category taxonomy and future policy remain open. |
| `privacy_requests` | §17.1 | FR-008, applicable privacy NFRs; US-025, US-071 | Requester verification, closure/deletion, legal hold and retention rules remain open. |
| `processing_activity_records` | §17.2 | Applicable privacy, security and audit NFRs; US-026, US-028 | Does not itself prove lawful basis; scope, owner and required retention need Security/Privacy review. |
| `retention_records` | §17.3 | FR-008 and applicable privacy/audit NFRs; US-025, US-071 | Retention schedule/disposition unresolved; polymorphic target lacks FK enforcement. |
| `ai_processing_jobs` | §18.1 | FR-012–018, FR-168; US-006, US-010, US-028 | Job ownership, retries, idempotency and orphan handling; no unrestricted prompt/log persistence. |
| `notifications` | §18.2 | FR-158–162; US-068–070 | User notification records; FR-162 preference persistence is not represented by a confirmed table and must be assessed before approval. |
| `audit_logs` | §18.3 | FR-090, FR-116–117, FR-125, FR-166; US-025, US-038, US-050–051, US-071–072 | Actor/resource context, append-only access, retention and tamper protection require TL/Security/Privacy validation. |

### 6.1 Cross-cutting requirement/constraint trace

| Constraint or rule | Requirement trace | Tables/fields | Status |
|---|---|---|---|
| Candidate/CV/evidence ownership | FR-061, FR-074–075, FR-145; US-005–008, US-030, US-034 | candidate_profiles, cvs, cv_versions, structured CV tables, cv_extractions, cv_evidence, assessment_evidence | Required business invariant; composite FK design pending TL review. |
| Multiple project evidence with provenance | FR-075; US-030/033; DB2-OD-030 | candidate_projects, cv_evidence, candidate project/CV version relationship | Approved cardinality; physical association unresolved. |
| Nullable project name and description; no fabricated facts | FR-075; US-030/033; DB2-OD-031 | candidate_projects.project_name/project_description/source fields | Approved; columns nullable, application completeness rule must be explicit. |
| JD/vacancy version integrity | FR-032, FR-077–081, FR-092–107, FR-139; US-009–012, US-040–048 | saved_job_descriptions, JD versions/requirements, vacancies, vacancy versions/requirements, assessments | Requirement; composite ownership/version constraints proposed, TL validates. |
| Optional application CV and assessment gate | FR-109, FR-128, FR-139; US-049/050; PO-PACK-02 | Applications submitted_cv_id/submitted_cv_version_id; assessments cv_id/cv_version_id | PO policy approved: application pair may be NULL while awaiting evidence; recruiter assessment requires a supplied, validated CV; exact version pinned. Technical enforcement pending. |
| Assessment application and CV integrity | SRS FR-128/139; US-049, US-054; PO-PACK-02 | assessments.application_id; non-null application/candidate/vacancy/organisation context; required CV identity/version pair | Application existence and context must not depend on nullable CV fields. `MATCH SIMPLE` skips any composite reference containing NULL. Proposed separate FKs plus cross-row validation are documented in HF-DB-002 §15.1/§19.6; TL must validate trigger concurrency/write paths. PO policy blocks assessment until a supplied, validated CV is linked. |
| At most one active application and allowed lifecycle | FR-108–117; US-049–051, US-060; approved Phase 6A/6B decisions | applications, application_status_history | Business policy approved; index/transaction/history enforcement pending TL validation. |
| Organisation-level access, no vacancy assignment | FR-061–063, FR-088–101; US-037–045; DB2-OD-017 | organisations, memberships, roles, permissions, vacancies | Membership model approved; role/initial owner policy partly open; authorization and RLS unapproved. |
| Candidate visibility/discovery consent | FR-072, FR-118–126; US-032, US-052–053 | candidate_profiles and visibility fields; discovery projection | Opt-in/out required; exact fields and access after workflow events open (PO-PACK-09). |
| Candidate JD self-assessment authorization | FR-032; US-013; DB2-OD-020 | saved_job_descriptions and existing owner/authorization path | Owned or explicitly authorized shared JD approved; physical grant path must be inspected, not inferred. |
| Assessment explanations, evidence and challenge | FR-041–058, FR-140–150; US-014–021, US-034, US-055, US-062–064 | assessment requirements/evidence/evaluations/results, audit_logs | Functional outputs approved; challenge/projection persistence and access review pending. |
| Candidate comparison/ranking | FR-138/NFR-019 conflict with US-056/US-063; PO-PACK-03 | assessments/results and possible comparison read model | Open source conflict; no role/ranking/persistence solution selected. |
| Rejection access | SRS §5.7; HF-US-001 v2.1 US-050; PO-PACK-01 decision record | Application status plus authorization/audit controls | Final rejection ends ordinary recruiter assessment/evidence view/download; exceptional audit/legal access requires separate authorization. No schema flag alone resolves enforcement; TL/Security/Privacy/QA validation pending. Retention is separate. |
| Retention, account closure and notifications | FR-008, FR-158–169; US-025–028, US-068–072 | privacy_requests, retention_records, notifications, audit_logs | Retention, closure, notification-preference schema and operational controls need owner/reviewer decisions. |

### 6.2 Gaps and approval boundary

- The approved requirements do not currently map to a confirmed representation for notification preferences (FR-162), persistent drafts (Phase 6B decision), offer deadlines/extensions, reconsideration links, or assessment challenge/projection. Existing tables may be adequate; each requires a field/relationship analysis before proposing additional inventory.
- The project-to-evidence association is a confirmed logical gap in the current physical representation. A 47th association table is one conditional alternative, not approved. Do not treat `source_evidence_id` as satisfying one-to-many cardinality.
- The logical design's future/conceptual entities—application notes, separate recommendations, generic application documents and candidate sharing—are not automatically physical MVP tables. Notes are excluded; general-purpose sharing is deferred; each other concept must map to a requirement and approved context.
- HF-SRS-001 v2.1 and HF-US-001 v2.2 are the current approved requirements baselines, with PO-PACK-01/02 recorded. Remaining source conflicts include PO-PACK-03 and PO-PACK-07. Technical key/index/constraint design remains TL-owned; tenant/RLS, retention and disclosure remain Security/Privacy review items; requirement-to-test acceptance remains QA work. No implementation is authorized.
- This traceability register does not authorize DDL, migrations, application code, an authoritative ERD or schema implementation. Physical schema approval remains pending.
