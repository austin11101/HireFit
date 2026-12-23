# R13 inventory reconciliation

HF-DB-002 v1.5 §§6–18 and the 46-table reconciliation are the baseline. R12 is a narrower proposal, not a replacement inventory. Rows below map scope only; unlisted physical details remain governed by the baseline. All changes require review and implementation approval.

| # | Baseline table | Purpose | R12 coverage / disposition |
|---|---|---|---|
| 1 | `users` | Identity; shared account | R12 named structure; compare constraints and lifecycle to HF-DB-002 |
| 2 | `sessions` | Authentication session persistence | file sessions; no table |
| 3 | `password_reset_tokens` | Password reset token persistence | not specified |
| 4 | `email_verification_tokens` | Verification token persistence | not specified |
| 5 | `user_mfa_methods` | MFA enrollment | not specified |
| 6 | `user_recovery_codes` | MFA recovery | not specified |
| 7 | `candidate_profiles` | Candidate-owned profile/capabilities | R12 named structure; compare constraints and lifecycle to HF-DB-002 |
| 8 | `cv_skills` | Skills evidenced by a CV | not specified |
| 9 | `cv_employment_history` | Structured employment | not specified |
| 10 | `cv_education_history` | Structured education | not specified |
| 11 | `candidate_projects` | Structured project experience | project_experiences (partial) |
| 12 | `project_types` | Project taxonomy | not specified |
| 13 | `organisations` | Employer tenant | R12 named structure; compare constraints and lifecycle to HF-DB-002 |
| 14 | `permissions` | Permission catalogue | R12 named structure; compare constraints and lifecycle to HF-DB-002 |
| 15 | `organisation_roles` | Tenant-scoped roles | R12 named structure; compare constraints and lifecycle to HF-DB-002 |
| 16 | `role_permissions` | Role/permission junction | R12 named structure; compare constraints and lifecycle to HF-DB-002 |
| 17 | `organisation_memberships` | User membership and tenant role | R12 named structure; compare constraints and lifecycle to HF-DB-002 |
| 18 | `organisation_invitations` | Organisation onboarding | not specified |
| 19 | `cvs` | Candidate CV identity | candidate_cvs (rename) |
| 20 | `cv_versions` | Immutable CV file/input version | candidate_cv_versions (rename) |
| 21 | `cv_extractions` | Extraction run and provenance | not specified |
| 22 | `cv_evidence` | Source evidence items | project_evidence only; general evidence missing |
| 23 | `technologies` | Technology catalogue | not specified |
| 24 | `candidate_project_technologies` | Project/technology junction | not specified |
| 25 | `saved_job_descriptions` | Candidate-owned saved JD identity | not specified |
| 26 | `job_description_versions` | Immutable JD versions | not specified |
| 27 | `job_description_requirements` | Normalized JD requirements | not specified |
| 28 | `vacancies` | Organisation vacancy identity | R12 named structure; compare constraints and lifecycle to HF-DB-002 |
| 29 | `vacancy_versions` | Immutable vacancy versions | R12 named structure; compare constraints and lifecycle to HF-DB-002 |
| 30 | `vacancy_requirements` | Normalized vacancy requirements | vacancy snapshot only |
| 31 | `applications` | Candidate application and submitted snapshots | R12 named structure; compare constraints and lifecycle to HF-DB-002 |
| 32 | `application_status_history` | Append-only status history | application_events (rename) |
| 33 | `candidate_sharing_grants` | Explicit scoped sharing | not specified |
| 34 | `assessments` | Assessment context and lifecycle | R12 named structure; compare constraints and lifecycle to HF-DB-002 |
| 35 | `assessment_requirements` | Assessment requirement snapshot | not specified |
| 36 | `assessment_evidence` | Requirement-to-evidence links | application_cv_evidence (partial; scoring evidence missing) |
| 37 | `project_evaluations` | Project-level evaluation results | not specified |
| 38 | `assessment_results` | Overall score/explanation/recommendations | assessments.result JSON (partial) |
| 39 | `scoring_configurations` | Scoring configuration identity | not specified |
| 40 | `scoring_configuration_versions` | Versioned scoring parameters | scoring_version string only; version catalogue missing |
| 41 | `privacy_requests` | Data subject request tracking | not specified |
| 42 | `processing_activity_records` | Processing governance records | not specified |
| 43 | `retention_records` | Retention action tracking | not specified |
| 44 | `ai_processing_jobs` | Async processing lifecycle | not specified |
| 45 | `notifications` | User notification persistence | not specified |
| 46 | `audit_logs` | Security and sensitive-action audit | audit_events (rename) |

## Additional proposed objects

operator_authorities, platform_permission_catalogue, grant_requests, grant_approvals, platform_grants, recovery_cases, recovery_approvals, organisation_ownership_events, operation_receipts, application_drafts, application_cv_evidence, assessment_challenges and project_evidence require explicit mapping and scope approval. Some may replace baseline concepts; do not count them as approved additions. R12 does not specify all 46 baseline objects. No defensible final physical count is established. Preserve the baseline and resolve omitted capabilities, renames, duplicate concepts and conditional structures before approval.

## Per-table baseline constraint references

Each row links to the corresponding HF-DB-002 v1.5 section by name. The source sections contain column types, nullability, keys, checks and indexes; sections 19–21 and 24 cover shared ownership, security and immutability controls. All reviewer statuses remain proposed / pending. Audit and sensitive-data controls follow the source and require separate verification. Migration dependencies derive from the listed FKs; cyclic dependencies need deferred constraint installation.

| Table | Source section | Declared PK and FK/check/index evidence |
| --- | --- | --- |
| `users` | §6.1 users | Purpose: Central account identity for candidates and organisation users · Primary key `pk_users` on `id`. · Unique index on normalised email. · Check constraint requires `email = lower(btrim(email))`. |
| `sessions` | §6.2 sessions | Purpose: Store authenticated session records · Primary key `pk_sessions` on `id`. · Foreign key `user_id` references `users(id)`. · Index on `user_id`. · Index on `last_activity`. |
| `password_reset_tokens` | §6.3 password_reset_tokens | Purpose: Password reset verification · Check constraint `ck_password_reset_tokens_email_canonical`: `CHECK (email = lower(btrim(email)))`. |
| `email_verification_tokens` | §6.4 email_verification_tokens | Purpose: Verify account email ownership · Primary key `pk_email_verification_tokens` on `id`. · Foreign key to `users(id)`. · Unique token hash. |
| `user_mfa_methods` | §6.5 user_mfa_methods | Purpose: Registered multi-factor authentication methods · Foreign key to `users(id)`. · Partial unique index on `credential_id` where it is not NULL prevents reuse of a WebAuthn credential. |
| `user_recovery_codes` | §6.6 user_recovery_codes | Purpose: Store one-time recovery codes · Foreign key to `users(id)`. · Unique code hash. |
| `candidate_profiles` | §7.1 candidate_profiles | Purpose: Candidate-specific profile information · Primary key `pk_candidate_profiles` on `id`. · Unique `user_id`. · Foreign key to `users(id)`. |
| `cv_skills` | §7.2 cv_skills | Purpose: Structured skills associated with an exact CV version · Foreign key to `cv_versions(id)`. · Composite foreign key `(source_evidence_id, cv_version_id)` to `cv_evidence(id, cv_version_id)`. · `source_type` is `NOT NULL` and a CHECK constraint restricts it to `extracted`, `candidate_entered` or `candidate_edited`. · CHECK constraint requires `source_evidence_id` for `extracted` records and requires it to be NULL for `candidate_entered` records. For `candidate_edited`, retain the source evidence when editing an extracted record; it remains NULL when editing a candidate-entered record. · CHECK constraint requires `candidate_edited_at` if and only if `source_type = 'candidate_edited'`. · Index on `(cv_version_id, skill_name)`. |
| `cv_employment_history` | §7.3 cv_employment_history | Purpose: Structured employment history linked to a specific CV version · Foreign key to `cv_versions(id)`. · Composite foreign key `(source_evidence_id, cv_version_id)` to `cv_evidence(id, cv_version_id)`. · `source_type` is `NOT NULL` and a CHECK constraint restricts it to `extracted`, `candidate_entered` or `candidate_edited`. · CHECK constraint requires `source_evidence_id` for `extracted` records and requires it to be NULL for `candidate_entered` records. For `candidate_edited`, retain the source evidence when editing an extracted record; it remains NULL when editing a candidate-entered record. · CHECK constraint requires `candidate_edited_at` if and only if `source_type = 'candidate_edited'`. |
| `cv_education_history` | §7.4 cv_education_history | Purpose: Structured education and qualification records · Foreign key to `cv_versions(id)`. · Composite foreign key `(source_evidence_id, cv_version_id)` to `cv_evidence(id, cv_version_id)`. · `source_type` is `NOT NULL` and a CHECK constraint restricts it to `extracted`, `candidate_entered` or `candidate_edited`. · CHECK constraint requires `source_evidence_id` for `extracted` records and requires it to be NULL for `candidate_entered` records. For `candidate_edited`, retain the source evidence when editing an extracted record; it remains NULL when editing a candidate-entered record. · CHECK constraint requires `candidate_edited_at` if and only if `source_type = 'candidate_edited'`. |
| `candidate_projects` | §7.6 candidate_projects | Purpose: Structured candidate project experience · Foreign key to `cv_versions(id)`. · Composite foreign key `(source_evidence_id, cv_version_id)` to `cv_evidence(id, cv_version_id)`. · `source_type` is `NOT NULL` and a CHECK constraint restricts it to `extracted`, `candidate_entered` or `candidate_edited`. · CHECK constraint requires `source_evidence_id` for `extracted` records and requires it to be NULL for `candidate_entered` records. For `candidate_edited`, retain the source evidence when editing an extracted record; it remains NULL when editing a candidate-entered record. · CHECK constraint requires `candidate_edited_at` if and only if `source_type = 'candidate_edited'`. · Foreign key to `project_types(id)`. · Unique `(id, cv_version_id)` for composite assessment provenance. · Index on `(cv_version_id, project_type_id)`. |
| `project_types` | §7.5 project_types | Purpose: Controlled classification of candidate project experience and required project types · Unique slug. · Optional self-referencing foreign key to `project_types(id)`. |
| `organisations` | §8.1 organisations | Purpose: Organisation workspaces · Primary key `pk_organisations` on `id`. · Registration-number uniqueness policy remains subject to jurisdiction and organisation-type requirements. |
| `permissions` | §5.3 Organisation and permissions | See source · See source constraints |
| `organisation_roles` | §8.3 organisation_roles | Purpose: Organisation-specific roles · Primary key `pk_organisation_roles` on `id`. · Foreign key to `organisations(id)`. · Unique `(organisation_id, id)`. · Unique `(organisation_id, slug)`. |
| `role_permissions` | §8.4 role_permissions | Purpose: Assign permissions to organisation roles · Foreign key to `organisation_roles(id)`. · Foreign key to `permissions(id)`. · Unique `(role_id, permission_id)`. |
| `organisation_memberships` | §8.5 organisation_memberships | Purpose: Link users to organisation workspaces and roles · Foreign key to `organisations(id)`. · Foreign key to `users(id)`. · Composite foreign key `(organisation_id, role_id)` referencing `organisation_roles(organisation_id, id)`. · Unique `(organisation_id, user_id)`. |
| `organisation_invitations` | §8.6 organisation_invitations | Purpose: Organisation membership invitations · Foreign key to organisation. · Composite foreign key `(organisation_id, role_id)` to organisation roles. · Foreign key to inviting user. · Unique token hash. · Check constraint `ck_organisation_invitations_expiry`: `CHECK (expires_at > created_at)`. · Check constraint `ck_organisation_invitations_email_canonical`: `CHECK (email = lower(btrim(email)))`; application input is canonicalised before lookup or insertion. |
| `cvs` | §9.1 cvs | Purpose: Candidate-owned logical CV records · Foreign key to `candidate_profiles(id)`. · Unique `(id, candidate_profile_id)`. · Named partial unique index `uq_cvs_one_default_per_candidate` on `(candidate_profile_id)` where `is_default = TRUE`; candidates may have zero or one default CV. |
| `cv_versions` | §9.2 cv_versions | Purpose: Immutable uploaded CV versions · Foreign key to `cvs(id)`. · Unique `(cv_id, version_number)`. · Unique `(id, cv_id)`. |
| `cv_extractions` | §9.3 cv_extractions | Purpose: Extraction results for a particular CV version · Foreign key to `cv_versions(id)`. · Unique `(id, cv_version_id)`. |
| `cv_evidence` | §9.4 cv_evidence | Purpose: Evidence segments derived from CV extraction · Foreign key `(cv_extraction_id, cv_version_id)` references `cv_extractions(id, cv_version_id)`. · Unique `(id, cv_version_id)` to support version-safe evidence references. · Index on `(cv_version_id, evidence_type)`. |
| `technologies` | §10.1 technologies | Purpose: Controlled technology catalogue · Unique slug. |
| `candidate_project_technologies` | §10.2 candidate_project_technologies | Purpose: Canonical approved many-to-many relationship between candidate projects and technologies · Foreign key to `candidate_projects(id)`. · Foreign key to `technologies(id)`. · Unique `(candidate_project_id, technology_id)`. |
| `saved_job_descriptions` | §11.1 saved_job_descriptions | Purpose: User-owned saved job descriptions · Foreign key to `users(id)`. · Index on `(user_id, created_at)`. |
| `job_description_versions` | §11.2 job_description_versions | Purpose: Immutable versions of saved job descriptions · Foreign key to `saved_job_descriptions(id)`. · Unique `(saved_job_description_id, version_number)`. |
| `job_description_requirements` | §11.3 job_description_requirements | Purpose: Normalised requirements associated with a specific JD version · Foreign key to `job_description_versions(id)`. · Unique `(id, job_description_version_id)` for assessment source-provenance foreign keys. · Optional foreign key to `project_types(id)`. |
| `vacancies` | §12.1 vacancies | Purpose: Organisation-owned vacancy records · Foreign key to `organisations(id)`. · Foreign key to `users(id)`. · Unique `(id, organisation_id)`. · Index on `(organisation_id, vacancy_status)`. |
| `vacancy_versions` | §12.2 vacancy_versions | Purpose: Immutable vacancy content versions · Foreign key to `vacancies(id)`. · Unique `(vacancy_id, version_number)`. · Unique `(id, vacancy_id)`. |
| `vacancy_requirements` | §12.3 vacancy_requirements | Purpose: Normalised requirements for a specific vacancy version · Foreign key to `vacancy_versions(id)`. · Unique `(id, vacancy_version_id)` for assessment source-provenance foreign keys. · Optional foreign key to `project_types(id)`. |
| `applications` | §13.1 applications | Purpose: Candidate submissions to organisation vacancies · Foreign key to `candidate_profiles(id)`. · Foreign key to `organisations(id)`. · Foreign key `(vacancy_id, organisation_id)` references `vacancies(id, organisation_id)`. · Foreign key `(submitted_cv_id, candidate_profile_id)` references `cvs(id, candidate_profile_id)`. · Foreign key `(submitted_cv_version_id, submitted_cv_id)` references `cv_versions(id, cv_id)`. · Foreign key `(submitted_vacancy_version_id, vacancy_id)` references `vacancy_versions(id, vacancy_id)`. · Unique composite context key: |
| `application_status_history` | §13.2 application_status_history | Purpose: Immutable application status history · Foreign key to `applications(id)`. · Foreign key to `users(id)`. · Index on `(application_id, changed_at)`. |
| `candidate_sharing_grants` | §14.1 candidate_sharing_grants | Purpose: Explicit and revocable candidate-data access grants · Composite foreign key `(cv_id, candidate_profile_id)` to `cvs(id, candidate_profile_id)`. · Composite foreign key `(cv_version_id, cv_id)` to `cv_versions(id, cv_id)`. · Foreign key `recipient_organisation_id` to `organisations(id)`. · Foreign key `recipient_user_id` to `users(id)`. · Named CHECK constraint `ck_candidate_sharing_grants_exactly_one_recipient`: |
| `assessments` | §15.1 assessments | Purpose: Shared assessment records for candidate self-assessment and recruiter application assessment · Foreign key to candidate profile. · Foreign key to `job_description_versions(id)` when `job_description_version_id` is populated. · Foreign key to `vacancy_versions(id)` when `vacancy_version_id` is populated. · Composite foreign key `(cv_id, candidate_profile_id)` to `cvs(id, candidate_profile_id)`. · Composite foreign key `(cv_version_id, cv_id)` to `cv_versions(id, cv_id)`. · Independent foreign key `application_id` to `applications(id)` for recruiter assessments. This check must remain effective whether assessment CV fields are populated or NULL. · Foreign key to scoring configuration version. · Unique `(id, cv_version_id)`. · Unique `(id, job_description_version_id)` and `(id, vacancy_version_id)` to support source-version foreign keys. · For candidate self-assessments, the composite CV foreign keys prove the selected CV belongs to `candidate_profile_id` and that the selected CV version belongs to that CV. |
| `assessment_requirements` | §15.2 assessment_requirements | Purpose: Frozen requirement snapshots for a specific assessment · Foreign key to `assessments(id)`. · Composite foreign key `(job_description_requirement_id, source_job_description_version_id)` to `job_description_requirements(id, job_description_version_id)`. · Composite foreign key `(vacancy_requirement_id, source_vacancy_version_id)` to `vacancy_requirements(id, vacancy_version_id)`. · Composite foreign key `(assessment_id, source_job_description_version_id)` to `assessments(id, job_description_version_id)`. · Composite foreign key `(assessment_id, source_vacancy_version_id)` to `assessments(id, vacancy_version_id)`. · CHECK constraint: · Source-version foreign keys ensure a JD requirement belongs to the JD version assessed, or a vacancy requirement belongs to the vacancy version assessed. A source from the other assessment context cannot be attached. · Unique `(id, assessment_id)`. · Unique `(id, project_type_id)` to support project-evaluation type integrity; evaluation references require a non-NULL project type. |
| `assessment_evidence` | §15.3 assessment_evidence | Purpose: Link evidence to assessment requirements · Unique `(assessment_requirement_id, cv_evidence_id)`. |
| `project_evaluations` | §15.4 project_evaluations | Purpose: Store project-level matching and relevance evaluations · Unique `(assessment_id, assessment_requirement_id, candidate_project_id)`. |
| `assessment_results` | §15.5 assessment_results | Purpose: Persist final assessment scores and explanations · Foreign key to `assessments(id)`. · Unique `assessment_id`. |
| `scoring_configurations` | §16.1 scoring_configurations | Purpose: Identify independently managed scoring configurations · See source constraints |
| `scoring_configuration_versions` | §16.2 scoring_configuration_versions | Purpose: Immutable versions of scoring rules and weights · Foreign key to `scoring_configurations(id)`. · Unique `(scoring_configuration_id, version_number)`. · CHECK constraint restricts `status` to `draft`, `active` or `retired`. |
| `privacy_requests` | §17.1 privacy_requests | Purpose: Track personal-data requests · Foreign key to `users(id)`. · Index on `(user_id, request_status)`. |
| `processing_activity_records` | §17.2 processing_activity_records | Purpose: Maintain records of personal-data processing activities · See source constraints |
| `retention_records` | §17.3 retention_records | Purpose: Record retention and disposal actions · See source constraints |
| `ai_processing_jobs` | §18.1 ai_processing_jobs | Purpose: Track asynchronous AI and document-processing jobs · Index on `(processing_status, created_at)`. · `(subject_type, subject_id)` is a polymorphic reference, not a PostgreSQL foreign key. Laravel must validate supported entity types and existence at enqueue time; retention/deletion workflows must cancel or terminally mark dependent jobs before subject disposal, and a reconciliation job must identify orphaned references. |
| `notifications` | §18.2 notifications | Purpose: User notifications · Foreign key to `users(id)`. · Index on `(user_id, read_at, created_at)`. |
| `audit_logs` | §18.3 audit_logs | Purpose: Security and business audit records · Index on `(actor_user_id, occurred_at)`. · Index on `(organisation_id, occurred_at)`. · Index on `(subject_type, subject_id)`. |

## Constraint review status

The [R12 physical design](HF-MVP-023-R12-PHYSICAL-SCHEMA-DESIGN.md) specifies keys for its proposed subset. For omitted objects, use the baseline definitions as proposed inputs, not as approved migrations. Database Architect and Technical Lead review each table's complete columns, keys, indexes, data classification, ownership, lifecycle, audit and dependencies before final scope approval. Historical approval and security status remain unchanged.

