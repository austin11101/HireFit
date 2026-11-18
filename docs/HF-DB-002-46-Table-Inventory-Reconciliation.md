# HF-DB-002 46-Table Inventory Reconciliation

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-DB-002-RECON-002 |
| Version | 1.0 |
| Status | Review Artefact — Proposed Reconciliation |
| Sources | HF-DB-002 v1.1 §5 and table sections; HF-DB-001 v2.0; HF-DC-001; related specifications |
| Prepared | 13 November 2026 |

## 1. Method and conclusion

The v1.1 §5 inventory and its individual table-definition sections contain **46 distinct physical tables**. The count matches the user-approved inventory supplied for this documentation programme. This is inventory verification only; it is not DDL validation or approval of every table definition.

The repository does **not** contain evidence that independently assigns exactly 35 tables to a “canonical” set and 11 to an “addition” set. HF-DB-002 v1.1 §5 states that this split is pending verification, while §29 DB2-OD-022 asks for the reconciliation. HF-DC-001 §6 documents project-matching entities as logical concepts, not an approved canonical/addition classification. Accordingly, no table is labeled canonical or addition here without a source-of-truth classification record.

Origin below records only observable documentary evidence: whether the concept/table appears in HF-DB-001, the approved change set, or v1.0’s physical definitions. “Conceptual match” is not evidence that the exact physical table name or its full schema was approved.

## 2. Table-by-table register

| # | Physical table | Domain / purpose | Logical correspondence | Documentary origin / approval evidence | 35/11 class | Principal FK relationships (v1.1) | Open question / proposed disposition |
|---:|---|---|---|---|---|---|---|
| 1 | `users` | Identity; shared account | `users` | HF-DB-001 §6.1; HF-DB-002 v1.0 §4.1 | Unverified | Parent for candidate profiles, auth, invitations, memberships, notifications, audit | Preserve; reconcile user capability and canonical-email rules. |
| 2 | `sessions` | Authentication session persistence | Authentication infrastructure | HF-DB-002 v1.0 §4.3 discusses support tables; Laravel architecture/API use Sanctum | Unverified | `user_id` → users (nullable per schema definition) | Confirm Laravel-compatible `id VARCHAR(255)` and exact index/expiry conventions. |
| 3 | `password_reset_tokens` | Password reset token persistence | Authentication infrastructure | HF-DB-001 §6.3 conceptual; Laravel auth requirements | Unverified | Canonical email/user relationship as specified | Confirm token hash vs raw token, identity key and single-use/expiry enforcement. |
| 4 | `email_verification_tokens` | Verification token persistence | Authentication infrastructure | HF-DB-001 §6.3 conceptual; SRS/API account verification | Unverified | `user_id` → users | Confirm token storage/expiry/replay rules. |
| 5 | `user_mfa_methods` | MFA enrollment | Authentication infrastructure | No explicit table in DB-001; v1.0 DB-OD-004 says supporting tables proposed | Unverified | `user_id` → users | MFA policy remains open; table presence alone does not approve MFA requirements. |
| 6 | `user_recovery_codes` | MFA recovery | Authentication infrastructure | No explicit table in DB-001; v1.0 DB-OD-004 | Unverified | `user_id` → users | Confirm code hashing, one-use handling and lifecycle after MFA reset. |
| 7 | `candidate_profiles` | Candidate-owned profile/capabilities | `user_profiles` | HF-DB-001 §6.2, renamed physically; HF-DB-002 v1.0 §4.2 | Unverified | `user_id` → users | Preserve logical profile concepts; align visibility and optional profile cardinality. |
| 8 | `cv_skills` | Skills evidenced by a CV | `candidate_skills` | HF-DB-001 §8.3; HF-DB-002 v1.0 lacks dedicated section | Unverified | Candidate/CV version owner per definition | Verify that candidate edits retain source evidence and version ownership. |
| 9 | `cv_employment_history` | Structured employment | `candidate_experience` | HF-DB-001 §8.4; v1.0 lacks dedicated table | Unverified | `cv_version_id` / candidate scope | Verify provenance, current-employment date rules and ownership composites. |
| 10 | `cv_education_history` | Structured education | `candidate_education` | HF-DB-001 §8.5; v1.0 lacks dedicated table | Unverified | `cv_version_id` / candidate scope | Verify provenance and version ownership. |
| 11 | `candidate_projects` | Structured project experience | `candidate_projects` | HF-DB-001 §9.2; HF-DC-001 §6; v1.0 does not define table | Unverified | Profile/CV version and `project_type_id` | Preserve approved project evaluation factors; establish source model and duplicate prevention. |
| 12 | `project_types` | Project taxonomy | `project_types` | HF-DB-001 §9.1; HF-DC-001 §6 | Unverified | Parent of candidate projects | Taxonomy governance is open; retain taxonomy concept. |
| 13 | `organisations` | Employer tenant | `organisations` | HF-DB-001 §7.1; v1.0 §5.1 | Unverified | Parent of roles, memberships, vacancies, invitations | Organisation verification is unresolved in v1.0; keep explicit. |
| 14 | `permissions` | Permission catalogue | Organisation permission model | HF-DB-001 §7.4; HF-DB-004 §10.2 | Unverified | Junction to roles through role_permissions | Confirm system-level vs tenant-level catalogue administration. |
| 15 | `organisation_roles` | Tenant-scoped roles | Organisation permission model | HF-DB-001 §7.4; v1.0 §5.2 | Unverified | `organisation_id`; memberships; role_permissions | Verify same-organisation composite FK to membership. |
| 16 | `role_permissions` | Role/permission junction | Organisation permission model | HF-DB-001 §7.4; v1.0 §5.5 | Unverified | `role_id`, `permission_id` | Verify composite/unique key and delete behavior. |
| 17 | `organisation_memberships` | User membership and tenant role | `organisation_memberships` | HF-DB-001 §7.2; v1.0 §5.3 | Unverified | Organisation, user, role | Active membership must gate recruiter access; verify composite role ownership. |
| 18 | `organisation_invitations` | Organisation onboarding | `organisation_invitations` | HF-DB-001 §7.3; v1.0 §5.6 | Unverified | Organisation and inviter user | Canonical email, expiry and accepted-member consistency need review. |
| 19 | `cvs` | Candidate CV identity | `cv_documents` | HF-DB-001 §8.1; v1.0 §6.1 | Unverified | Candidate profile | Verify default CV is zero-or-one and candidate ownership. |
| 20 | `cv_versions` | Immutable CV file/input version | `cv_versions` | HF-DB-001 §8.2; v1.0 §6.2 | Unverified | `cv_id`; child extraction/evidence/application | Preserve exact submitted version and immutable file identity. |
| 21 | `cv_extractions` | Extraction run and provenance | Extraction process | HF-DB-001 §8 and §13 conceptual; v1.0 §6.3 | Unverified | `cv_version_id` | Verify retry/reprocessing identity and result immutability. |
| 22 | `cv_evidence` | Source evidence items | `project_evidence` / evidence provenance | HF-DB-001 §9.5; HF-DC-001 §6; v1.0 §6.4 | Unverified | Extraction, source version, assessment_evidence/project_evaluations | Generalized evidence model needs complete logical mapping; preserve source provenance. |
| 23 | `technologies` | Technology catalogue | `technologies` | HF-DB-001 §9.3; v1.0 does not define catalog | Unverified | Junction to projects | Separate technology governance from skill taxonomy decision. |
| 24 | `candidate_project_technologies` | Project/technology junction | `project_technologies` | HF-DB-001 §9.4; approved physical name required by project brief | Unverified | Candidate project and technology | Preserve exact physical name; verify uniqueness and FK coverage. |
| 25 | `saved_job_descriptions` | Candidate-owned saved JD identity | `job_descriptions` | HF-DB-001 §10.1; v1.0 §7.1 | Unverified | Candidate profile/user and versions | Confirm imported/shared ownership use cases; do not assume solely candidate-owned without decision. |
| 26 | `job_description_versions` | Immutable JD versions | `job_description_versions` | HF-DB-001 §10.2; v1.0 §7.2 | Unverified | Saved JD; requirements; assessments | Preserve version-specific inputs and immutability. |
| 27 | `job_description_requirements` | Normalized JD requirements | `job_requirements` | HF-DB-001 §10.6; v1.0 no table definition | Unverified | JD version; assessment requirements | Confirm required fields/normalization against matching design. |
| 28 | `vacancies` | Organisation vacancy identity | `vacancies` | HF-DB-001 §10.4; v1.0 §8.1 | Unverified | Organisation; vacancy versions; applications | Verify tenant and vacancy ownership composites. |
| 29 | `vacancy_versions` | Immutable vacancy versions | `vacancy_versions` | HF-DB-001 §10.5; v1.0 §8.2 | Unverified | Vacancy; requirements; application snapshot | Verify requirements bind to exact version. |
| 30 | `vacancy_requirements` | Normalized vacancy requirements | `vacancy_requirements` | HF-DB-001 §10.7; v1.0 no table definition | Unverified | Vacancy version | Validate requirement version ownership and status. |
| 31 | `applications` | Candidate application and submitted snapshots | `applications` | HF-DB-001 §11.1; v1.0 §9.1 | Unverified | Candidate, organisation, vacancy/version, submitted CV version | Verify exact CV/vacancy snapshot keys and duplicate/reapplication policy. |
| 32 | `application_status_history` | Append-only status history | `application_status_history` | HF-DB-001 §11.5; v1.0 §9.2 | Unverified | Application and actor | Verify append-only enforcement, allowed transitions and deletion behavior. |
| 33 | `candidate_sharing_grants` | Explicit scoped sharing | `candidate_sharing_authorisations` | HF-DB-001 §11.3; v1.0 §10.1 | Unverified | Candidate/CV version and recipient | Verify exactly-one-recipient, purpose, expiry/revocation and CV ownership. |
| 34 | `assessments` | Assessment context and lifecycle | `assessments` | HF-DB-001 §12.2; v1.0 §11.1 | Unverified | Candidate; application or JD/vacancy source; scoring version | Enforce mutually exclusive valid contexts and exact source snapshot. |
| 35 | `assessment_requirements` | Assessment requirement snapshot | `requirement_matches` | HF-DB-001 §12.4; HF-DB-003 §7.3 | Unverified | Assessment; source requirement | Verify exact source requirement and assessment ownership composite. |
| 36 | `assessment_evidence` | Requirement-to-evidence links | `requirement_match_evidence` | HF-DB-001 §12.6; v1.0 §11.3 | Unverified | Assessment requirement and CV evidence | Enforce same-assessment CV-version provenance and duplicate-link prevention. |
| 37 | `project_evaluations` | Project-level evaluation results | `project_match_results` | HF-DB-001 §12.5; HF-DC-001 §6; v1.0 §11.4 | Unverified | Assessment and project evidence | Verify candidate project identity and no double-counting per requirement. |
| 38 | `assessment_results` | Overall score/explanation/recommendations | `assessment_results` plus `recommendations` concept | HF-DB-001 §§12.3, 12.7; v1.0 §11.5 | Unverified | One assessment | Verify category fields and recommendations representation against HF-ME-001. |
| 39 | `scoring_configurations` | Scoring configuration identity | `scoring_configurations` | HF-DB-001 §12.1; v1.0 scoring section | Unverified | Parent of configuration versions | Define ownership and administration. |
| 40 | `scoring_configuration_versions` | Versioned scoring parameters | Scoring configuration versioning concept | HF-DB-001 §12.1, HF-DC-001 §6 | Unverified | Configuration; assessments | Verify immutable version reference and no mutable config alias in assessment. |
| 41 | `privacy_requests` | Data subject request tracking | `privacy_requests` | HF-DB-001 §13.3; v1.0 §12.1 | Unverified | Requester user (nullable per physical definition) | Align requester identity, workflow and retention. |
| 42 | `processing_activity_records` | Processing governance records | Processing activity / privacy governance | HF-DB-002 v1.1 §17.2; no direct DB-001 table heading | Unverified | Reference relationships may be textual | Confirm scope and ownership with HF-SEC-001; avoid implying this record proves lawful basis. |
| 43 | `retention_records` | Retention action tracking | Retention/deletion workflow | HF-DB-002 v1.1 §17.3; v1.0 conceptual only | Unverified | Polymorphic target, not FK-enforceable as currently described | Decide typed references/orphan handling; retention schedule remains open. |
| 44 | `ai_processing_jobs` | Async processing lifecycle | `ai_processing_logs` | HF-DB-001 §13.1; v1.0 §13.1 | Unverified | Polymorphic related record | Decide retry/idempotency and polymorphic orphan controls. |
| 45 | `notifications` | User notification persistence | Notification capability | HF-SRS-001, HF-API-001; no direct DB-001 table heading | Unverified | `user_id`; optional polymorphic related record | Align notification payload and confidentiality with security spec. |
| 46 | `audit_logs` | Security and sensitive-action audit | `audit_events` | HF-DB-001 §13.2; v1.0 §13.3 | Unverified | Actor, organisation, polymorphic resource | Confirm append-only controls, retention and resource-reference orphan strategy. |

## 3. 35/11 classification finding

The 35/11 split is **not presently auditable** from the reviewed documents. HF-DB-001 has 38 entity headings with `organisations` repeated, and includes conceptual entities absent from the physical inventory; it is not a 35-table baseline. HF-DC-001 §6 lists project-matching concepts but explicitly says final physical structure will be defined later. HF-DB-002 v1.0 also does not define a 35-table inventory. The division must therefore not be inferred from heading counts or names.

Recommended resolution: retain the 46 approved physical names; request the prior reconciliation/source record that defines the canonical 35 and added 11. If none exists, present a proposed per-table classification to the Product Owner and Technical Lead for explicit approval. Until then, keep DB2-OD-022 open and classify every row as “Unverified.”
