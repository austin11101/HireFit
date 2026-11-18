# HireFit — Physical PostgreSQL Database Schema

| Document Information | Details |
|---|---|
| Document ID | HF-DB-002 |
| Version | 1.0 |
| Status | Initial Draft — Pending Review and Approval |
| Product | HireFit — AI-Powered CV & Job Matching Platform |
| Database | PostgreSQL 18 |
| Related Documents | HF-DB-001, HF-ARCH-001, HF-SEC-001, HF-ME-001, HF-API-001 |
| Scope | Dual-sided MVP — Job Seekers and Recruiters |

---

## 1. Purpose

This document defines the physical PostgreSQL database structure for HireFit.

It translates the approved logical entity relationship model into a database implementation specification covering:

- Physical tables and columns.
- PostgreSQL data types.
- Primary and foreign keys.
- Unique, check and referential integrity constraints.
- Indexing strategy.
- Tenant data isolation.
- Version-controlled CVs, vacancies and job descriptions.
- Application and assessment traceability.
- Security, privacy, auditing and retention support.
- Database migration and deployment order.

The schema is designed to support both job seekers and recruiters without treating these capabilities as mutually exclusive account types.

## 2. Database Design Principles

### 2.1 General conventions

| Convention | Standard |
|---|---|
| Database engine | PostgreSQL 18 |
| Primary keys | UUID |
| Public identifiers | UUID |
| Timestamp storage | `TIMESTAMPTZ` in UTC |
| Date-only values | `DATE` |
| Monetary values | `NUMERIC(12,2)` where required |
| Percentage and score values | `NUMERIC` with explicit precision |
| Flexible structured metadata | `JSONB`, only where appropriate |
| Boolean values | `BOOLEAN NOT NULL` where mandatory |
| Text encoding | UTF-8 |
| Naming | Lowercase `snake_case` |
| Soft deletion | Explicit `deleted_at` only where justified |
| Referential integrity | Database-enforced foreign keys |
| Tenant ownership | Explicit `organisation_id` on tenant-owned records |

Use `gen_random_uuid()` for UUID generation. PostgreSQL 18 provides this function through its built-in UUID support.

### 2.2 Standard audit columns

Business tables should use the following columns where applicable:

| Column | Type | Purpose |
|---|---|---|
| `created_at` | `TIMESTAMPTZ NOT NULL` | Record creation |
| `updated_at` | `TIMESTAMPTZ NOT NULL` | Last modification |
| `created_by` | `UUID NULL` | User responsible for creation |
| `updated_by` | `UUID NULL` | User responsible for modification |

These fields are not mandatory for immutable event and audit tables.

### 2.3 Data integrity

The database must enforce important business rules wherever they can be expressed through:

- `NOT NULL`.
- `CHECK`.
- `UNIQUE`.
- Primary keys.
- Foreign keys.
- Composite foreign keys.
- Partial unique indexes.

Application-level validation remains necessary, but it must not replace database integrity controls.

## 3. Physical Database Structure

The database is organised into the following functional domains.

| Domain | Responsibility |
|---|---|
| Identity and Authentication | Users, verification, sessions and authentication |
| Candidate Management | Candidate profiles and CV records |
| Organisation Management | Organisations, memberships, roles and permissions |
| CV Processing | CV versions, extraction results and evidence |
| Job Description Management | Saved job descriptions and versions |
| Vacancy Management | Recruiter vacancies and published versions |
| Application Management | Applications and status history |
| Access and Sharing | Explicit sharing grants and organisation-scoped access |
| Matching and Assessment | Requirements, evidence mapping, scoring and explanations |
| Privacy and Compliance | Privacy requests, processing records and retention |
| Platform Operations | AI processing jobs, audit events and notifications |

## 4. Identity and Authentication Tables

### 4.1 `users`

Stores the common account identity. A user can have both candidate and recruiter capabilities.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `email` | VARCHAR(255) | NOT NULL |
| `email_normalized` | VARCHAR(255) | NOT NULL, UNIQUE |
| `password_hash` | VARCHAR(255) | NOT NULL |
| `email_verified_at` | TIMESTAMPTZ | NULL until verified |
| `account_status` | VARCHAR(30) | NOT NULL; pending, active, suspended, closed |
| `last_login_at` | TIMESTAMPTZ | NULL |
| `password_changed_at` | TIMESTAMPTZ | NOT NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |
| `updated_at` | TIMESTAMPTZ | NOT NULL |

Rules:

- Store only secure password hashes, never plaintext passwords.
- Normalise email addresses before uniqueness checks.
- Account status must be validated against an allowed-value constraint.
- Closing an account must follow the approved retention and deletion policy.
- A user must not be assigned a single mutually exclusive candidate or recruiter account type.

### 4.2 `candidate_profiles`

Stores candidate-specific profile information.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | FK → `users.id`, NOT NULL, UNIQUE |
| `display_name` | VARCHAR(200) | NOT NULL |
| `professional_headline` | VARCHAR(250) | NULL |
| `professional_summary` | TEXT | NULL |
| `location_text` | VARCHAR(255) | NULL |
| `profile_visibility` | VARCHAR(30) | NOT NULL, default `private` |
| `created_at` | TIMESTAMPTZ | NOT NULL |
| `updated_at` | TIMESTAMPTZ | NOT NULL |

Rules:

- One user may have at most one candidate profile.
- Candidate profiles are private by default.
- Do not collect sensitive personal information unless a documented purpose and lawful basis require it.
- Profile visibility must not independently grant recruiter access to private CVs.

### 4.3 Authentication support tables

| Table | Important columns | Purpose |
|---|---|---|
| `sessions` | `id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity` | Laravel database-backed sessions |
| `password_reset_tokens` | `email`, `token`, `created_at` | Password reset workflow |
| `email_verification_tokens` | `id`, `user_id`, `token_hash`, `expires_at`, `used_at`, `created_at` | Email verification |
| `user_mfa_methods` | `id`, `user_id`, `method_type`, `secret_ciphertext`, `verified_at`, `created_at`, `updated_at` | MFA enrolment and methods, if enabled |
| `user_recovery_codes` | `id`, `user_id`, `code_hash`, `used_at`, `created_at` | Recovery codes, if MFA is enabled |

Authentication rules:

- Session identifiers must not be stored as reusable plaintext secrets where the framework supports hashed or protected storage.
- MFA secrets must be encrypted at rest.
- Recovery codes must be stored as hashes.
- Password reset and verification tokens must expire and be single-use.
- The final MFA policy remains subject to the security requirements and approval process.

## 5. Organisation and Authorisation Tables

### 5.1 `organisations`

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `name` | VARCHAR(200) | NOT NULL |
| `registered_name` | VARCHAR(255) | NULL |
| `registration_number` | VARCHAR(100) | NULL |
| `organisation_status` | VARCHAR(30) | NOT NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |
| `updated_at` | TIMESTAMPTZ | NOT NULL |

Organisation registration information should only be collected where justified by the product's verification and business requirements.

### 5.2 `organisation_roles`

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `organisation_id` | UUID | FK → `organisations.id`, NOT NULL |
| `name` | VARCHAR(80) | NOT NULL |
| `description` | TEXT | NULL |
| `is_system_role` | BOOLEAN | NOT NULL, default false |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Constraints:

- `UNIQUE (organisation_id, name)`.
- Roles are organisation-scoped.
- Initial roles: owner, admin, recruiter and reviewer.

### 5.3 `organisation_memberships`

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `organisation_id` | UUID | FK → `organisations.id`, NOT NULL |
| `user_id` | UUID | FK → `users.id`, NOT NULL |
| `role_id` | UUID | NOT NULL |
| `membership_status` | VARCHAR(30) | NOT NULL |
| `joined_at` | TIMESTAMPTZ | NULL |
| `revoked_at` | TIMESTAMPTZ | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |
| `updated_at` | TIMESTAMPTZ | NOT NULL |

Constraints:

- `UNIQUE (organisation_id, user_id)`.
- Composite FK `(organisation_id, role_id)` → `organisation_roles(organisation_id, id)`.
- Allowed statuses: invited, active, suspended, revoked.
- Only active memberships grant normal organisation access.

### 5.4 `permissions`

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `permission_key` | VARCHAR(120) | NOT NULL, UNIQUE |
| `description` | TEXT | NOT NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

### 5.5 `role_permissions`

| Column | Type | Constraints / Notes |
|---|---|---|
| `role_id` | UUID | PK component |
| `permission_id` | UUID | PK component, FK → `permissions.id` |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Constraints:

- Composite PK `(role_id, permission_id)`.
- FK `(role_id)` → `organisation_roles.id`.
- Role permissions must be checked in the context of the organisation membership.

### 5.6 `organisation_invitations`

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `organisation_id` | UUID | FK → `organisations.id`, NOT NULL |
| `email_normalized` | VARCHAR(255) | NOT NULL |
| `role_id` | UUID | NOT NULL |
| `invited_by` | UUID | FK → `users.id`, NOT NULL |
| `token_hash` | VARCHAR(255) | NOT NULL |
| `expires_at` | TIMESTAMPTZ | NOT NULL |
| `accepted_at` | TIMESTAMPTZ | NULL |
| `revoked_at` | TIMESTAMPTZ | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

An invitation must not grant access before acceptance and creation or activation of the relevant membership.

## 6. CV Management and Extraction Tables

### 6.1 `cvs`

Represents a logical CV owned by a candidate.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `candidate_profile_id` | UUID | FK → `candidate_profiles.id`, NOT NULL |
| `title` | VARCHAR(200) | NOT NULL |
| `is_default` | BOOLEAN | NOT NULL, default false |
| `cv_status` | VARCHAR(30) | NOT NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |
| `updated_at` | TIMESTAMPTZ | NOT NULL |

### 6.2 `cv_versions`

Stores immutable uploaded CV versions.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `cv_id` | UUID | FK → `cvs.id`, NOT NULL |
| `version_number` | INTEGER | NOT NULL |
| `original_filename` | VARCHAR(255) | NOT NULL |
| `mime_type` | VARCHAR(100) | NOT NULL |
| `file_size_bytes` | BIGINT | NOT NULL |
| `storage_key` | VARCHAR(500) | NOT NULL |
| `file_sha256` | CHAR(64) | NOT NULL |
| `upload_status` | VARCHAR(30) | NOT NULL |
| `uploaded_at` | TIMESTAMPTZ | NOT NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Constraints:

- `UNIQUE (cv_id, version_number)`.
- `UNIQUE (id, cv_id)`.
- `CHECK (version_number > 0)`.
- `CHECK (file_size_bytes > 0)`.
- `CHECK (upload_status IN ('pending_scan', 'clean', 'rejected', 'processing', 'failed'))`.

The stored file must remain in private object storage. `storage_key` must not be a publicly accessible URL.

### 6.3 `cv_extractions`

Stores structured extraction output for a particular CV version.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `cv_version_id` | UUID | FK → `cv_versions.id`, NOT NULL |
| `extraction_version` | VARCHAR(50) | NOT NULL |
| `parser_name` | VARCHAR(100) | NOT NULL |
| `parser_version` | VARCHAR(80) | NULL |
| `processing_status` | VARCHAR(30) | NOT NULL |
| `extracted_content` | JSONB | NOT NULL |
| `confidence_score` | NUMERIC(5,4) | NULL |
| `started_at` | TIMESTAMPTZ | NULL |
| `completed_at` | TIMESTAMPTZ | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Constraints:

- Confidence, where present, must be between 0 and 1.
- Multiple extraction attempts may be retained for traceability.
- Only a successfully completed and approved extraction may be used in an assessment.

### 6.4 `cv_evidence`

Stores individual evidence items extracted from a CV.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `cv_extraction_id` | UUID | FK → `cv_extractions.id`, NOT NULL |
| `evidence_type` | VARCHAR(50) | NOT NULL |
| `title` | VARCHAR(255) | NULL |
| `normalized_content` | TEXT | NOT NULL |
| `source_text` | TEXT | NULL, subject to data minimisation |
| `source_page` | INTEGER | NULL |
| `source_section` | VARCHAR(150) | NULL |
| `source_start_offset` | INTEGER | NULL |
| `source_end_offset` | INTEGER | NULL |
| `confidence_score` | NUMERIC(5,4) | NULL |
| `metadata` | JSONB | NOT NULL, default `{}` |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Evidence types may include skills, employment, education, certifications, responsibilities and projects.

Evidence must retain provenance to the exact extraction and CV version. Sensitive content should not be copied unnecessarily into evidence records.

## 7. Saved Job Description Tables

### 7.1 `saved_job_descriptions`

Stores a candidate's saved job descriptions for self-assessment.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `candidate_profile_id` | UUID | FK → `candidate_profiles.id`, NOT NULL |
| `title` | VARCHAR(200) | NOT NULL |
| `source_name` | VARCHAR(200) | NULL |
| `source_url` | TEXT | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |
| `updated_at` | TIMESTAMPTZ | NOT NULL |

### 7.2 `job_description_versions`

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `saved_job_description_id` | UUID | FK → `saved_job_descriptions.id`, NOT NULL |
| `version_number` | INTEGER | NOT NULL |
| `raw_text` | TEXT | NOT NULL |
| `normalised_text` | TEXT | NULL |
| `extraction_status` | VARCHAR(30) | NOT NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Constraints:

- `UNIQUE (saved_job_description_id, version_number)`.
- `UNIQUE (id, saved_job_description_id)`.
- Versions are immutable after creation.

## 8. Vacancy Management Tables

### 8.1 `vacancies`

Represents a logical vacancy owned by an organisation.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `organisation_id` | UUID | FK → `organisations.id`, NOT NULL |
| `created_by` | UUID | FK → `users.id`, NOT NULL |
| `internal_reference` | VARCHAR(100) | NULL |
| `vacancy_status` | VARCHAR(30) | NOT NULL |
| `published_at` | TIMESTAMPTZ | NULL |
| `closed_at` | TIMESTAMPTZ | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |
| `updated_at` | TIMESTAMPTZ | NOT NULL |

Constraints:

- `UNIQUE (id, organisation_id)`.
- A vacancy must belong to exactly one organisation.
- All access must be checked against active membership and permissions.

### 8.2 `vacancy_versions`

Stores immutable vacancy content versions.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `vacancy_id` | UUID | FK → `vacancies.id`, NOT NULL |
| `version_number` | INTEGER | NOT NULL |
| `job_title` | VARCHAR(200) | NOT NULL |
| `department` | VARCHAR(150) | NULL |
| `location_text` | VARCHAR(255) | NULL |
| `employment_type` | VARCHAR(50) | NULL |
| `seniority_level` | VARCHAR(50) | NULL |
| `description` | TEXT | NOT NULL |
| `requirements_text` | TEXT | NULL |
| `salary_min` | NUMERIC(12,2) | NULL |
| `salary_max` | NUMERIC(12,2) | NULL |
| `currency_code` | CHAR(3) | NULL |
| `application_deadline` | DATE | NULL |
| `publication_status` | VARCHAR(30) | NOT NULL |
| `created_by` | UUID | FK → `users.id`, NOT NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Constraints:

- `UNIQUE (vacancy_id, version_number)`.
- `UNIQUE (id, vacancy_id)`.
- Salary minimum cannot exceed salary maximum.
- Published content versions must not be silently overwritten.

## 9. Application Management Tables

### 9.1 `applications`

Represents a candidate's application to a specific vacancy.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `organisation_id` | UUID | NOT NULL |
| `vacancy_id` | UUID | NOT NULL |
| `candidate_profile_id` | UUID | FK → `candidate_profiles.id`, NOT NULL |
| `submitted_cv_version_id` | UUID | NOT NULL |
| `submitted_vacancy_version_id` | UUID | NOT NULL |
| `application_status` | VARCHAR(40) | NOT NULL |
| `submitted_at` | TIMESTAMPTZ | NOT NULL |
| `withdrawn_at` | TIMESTAMPTZ | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |
| `updated_at` | TIMESTAMPTZ | NOT NULL |

Composite foreign keys:

- `(vacancy_id, organisation_id)` → `vacancies(id, organisation_id)`.
- `(submitted_vacancy_version_id, vacancy_id)` → `vacancy_versions(id, vacancy_id)`.
- `(submitted_cv_version_id)` → `cv_versions(id)`.

Additional integrity requirement:

- The submitted CV version must belong to a CV owned by the candidate profile submitting the application.
- Enforce this using an appropriate composite FK path or a database trigger, not merely a client-supplied identifier.
- The submitted vacancy version must belong to the referenced vacancy.
- The organisation must match the vacancy's organisation.

Application status values must be controlled and transitions validated by the backend.

A unique active-application constraint is not included yet. Whether candidates may submit multiple applications to the same vacancy, including after withdrawal, remains an open business decision.

### 9.2 `application_status_history`

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `application_id` | UUID | FK → `applications.id`, NOT NULL |
| `previous_status` | VARCHAR(40) | NULL |
| `new_status` | VARCHAR(40) | NOT NULL |
| `changed_by` | UUID | FK → `users.id`, NOT NULL |
| `reason` | TEXT | NULL |
| `changed_at` | TIMESTAMPTZ | NOT NULL |

Status history is append-only. Changes must not overwrite previous events.

## 10. Access and Candidate Sharing

### 10.1 `candidate_sharing_grants`

Supports explicit, purpose-limited sharing outside the access already authorised through an application.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `candidate_profile_id` | UUID | FK → `candidate_profiles.id`, NOT NULL |
| `recipient_organisation_id` | UUID | FK → `organisations.id`, NULL |
| `recipient_user_id` | UUID | FK → `users.id`, NULL |
| `cv_version_id` | UUID | FK → `cv_versions.id`, NULL |
| `grant_purpose` | VARCHAR(100) | NOT NULL |
| `scope` | JSONB | NOT NULL |
| `grant_status` | VARCHAR(30) | NOT NULL |
| `granted_at` | TIMESTAMPTZ | NOT NULL |
| `expires_at` | TIMESTAMPTZ | NULL |
| `revoked_at` | TIMESTAMPTZ | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Constraints:

- Exactly one recipient must be specified: organisation or user, but not both.
- `expires_at`, when present, must be later than `granted_at`.
- Revoked grants must not authorise future access.
- Scope must be validated by the backend and must not permit unrestricted access by default.

Application-based access remains separately controlled through the application relationship and the recruiter's active organisation membership.

## 11. Matching and Assessment Tables

### 11.1 `assessments`

Stores the shared assessment record for candidate and recruiter workflows.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `assessment_context` | VARCHAR(40) | NOT NULL |
| `candidate_profile_id` | UUID | FK → `candidate_profiles.id`, NOT NULL |
| `cv_version_id` | UUID | FK → `cv_versions.id`, NOT NULL |
| `job_description_version_id` | UUID | NULL |
| `application_id` | UUID | NULL |
| `vacancy_version_id` | UUID | NULL |
| `assessment_status` | VARCHAR(30) | NOT NULL |
| `matching_engine_version` | VARCHAR(50) | NOT NULL |
| `scoring_configuration_version` | VARCHAR(50) | NOT NULL |
| `total_score` | NUMERIC(5,2) | NULL |
| `coverage_score` | NUMERIC(5,2) | NULL |
| `completed_at` | TIMESTAMPTZ | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Context integrity:

- `candidate_self` requires a saved job-description version and must not reference an application or vacancy version.
- `recruiter_application` requires an application and vacancy version and must not reference a saved job-description version.
- Recruiter assessment context must be validated against the application, candidate, submitted CV version and vacancy version.
- The database must enforce the mutually exclusive context combination with a `CHECK` constraint.
- Composite foreign keys should be used where necessary to ensure that assessment references agree with the associated application and candidate.

Scores must be between 0 and 100 when present. A score is not a hiring probability or final employment decision.

### 11.2 `assessment_requirements`

Stores the individual requirements evaluated by the matching engine.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `assessment_id` | UUID | FK → `assessments.id`, NOT NULL |
| `requirement_category` | VARCHAR(50) | NOT NULL |
| `requirement_text` | TEXT | NOT NULL |
| `importance` | VARCHAR(20) | NOT NULL |
| `importance_weight` | NUMERIC(6,3) | NOT NULL |
| `assessability_status` | VARCHAR(30) | NOT NULL |
| `match_status` | VARCHAR(30) | NULL |
| `match_value` | NUMERIC(5,4) | NULL |
| `requirement_score` | NUMERIC(5,2) | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

The assessment must preserve the requirement snapshot used for that assessment. Changes to a vacancy or saved job description must not silently change historical assessment requirements.

Importance values:

- Mandatory.
- Preferred.
- Optional.

Match values:

- Fully matched.
- Partially matched.
- Not evidenced.
- Not assessable.

Not-assessable requirements must be excluded from the relevant scoring denominator in accordance with the matching engine specification.

### 11.3 `assessment_evidence`

Links an assessment requirement to its supporting CV evidence.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `assessment_requirement_id` | UUID | FK → `assessment_requirements.id`, NOT NULL |
| `cv_evidence_id` | UUID | FK → `cv_evidence.id`, NOT NULL |
| `evidence_relationship` | VARCHAR(30) | NOT NULL |
| `relevance_score` | NUMERIC(5,4) | NULL |
| `contribution_notes` | TEXT | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Evidence relationships must distinguish direct evidence from related or transferable evidence.

Constraints:

- Prevent duplicate links between the same requirement and evidence item.
- Evidence must originate from the CV version associated with the assessment.
- Evidence reuse and project double-counting rules must be enforced by the matching engine and validated during assessment persistence.

### 11.4 `project_evaluations`

Stores project-level evaluations for relevant-experience scoring.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `assessment_id` | UUID | FK → `assessments.id`, NOT NULL |
| `cv_evidence_id` | UUID | FK → `cv_evidence.id`, NOT NULL |
| `required_project_type` | VARCHAR(150) | NOT NULL |
| `evidence_relationship` | VARCHAR(30) | NOT NULL |
| `similarity_score` | NUMERIC(5,4) | NULL |
| `complexity_score` | NUMERIC(5,4) | NULL |
| `contribution_score` | NUMERIC(5,4) | NULL |
| `recency_score` | NUMERIC(5,4) | NULL |
| `evidence_quality_score` | NUMERIC(5,4) | NULL |
| `evaluation_notes` | TEXT | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Rules:

- Direct and related projects must remain separately identifiable.
- A project must not be counted multiple times toward the same assessment requirement.
- Project evaluations must remain traceable to source evidence.
- Missing project evidence must not be treated as proof that the candidate has never completed the project type.

### 11.5 Assessment result and explanation storage

The `assessments` table stores the overall score, coverage and engine versions. A separate result-detail table is recommended:

`assessment_results`

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `assessment_id` | UUID | FK → `assessments.id`, UNIQUE, NOT NULL |
| `technical_skills_score` | NUMERIC(5,2) | NULL |
| `relevant_experience_score` | NUMERIC(5,2) | NULL |
| `education_score` | NUMERIC(5,2) | NULL |
| `responsibilities_alignment_score` | NUMERIC(5,2) | NULL |
| `additional_criteria_score` | NUMERIC(5,2) | NULL |
| `score_breakdown` | JSONB | NOT NULL |
| `explanation_data` | JSONB | NOT NULL |
| `recommendations` | JSONB | NOT NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

The approved scoring weights are:

| Category | Weight |
|---|---:|
| Technical Skills | 30% |
| Relevant Experience | 25% |
| Education | 15% |
| Responsibilities Alignment | 20% |
| Additional Criteria | 10% |
| **Total** | **100%** |

The breakdown must retain sufficient information to reproduce or explain the result using the recorded matching-engine and scoring-configuration versions.

## 12. Privacy and Compliance Tables

### 12.1 `privacy_requests`

Records privacy-related requests requiring action by HireFit or assistance to another responsible party.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `requester_user_id` | UUID | FK → `users.id`, NULL where identity is not yet verified |
| `request_type` | VARCHAR(50) | NOT NULL |
| `responsible_party_reference` | VARCHAR(255) | NULL |
| `request_status` | VARCHAR(30) | NOT NULL |
| `received_at` | TIMESTAMPTZ | NOT NULL |
| `due_at` | TIMESTAMPTZ | NULL |
| `completed_at` | TIMESTAMPTZ | NULL |
| `resolution_notes` | TEXT | NULL, restricted |
| `created_at` | TIMESTAMPTZ | NOT NULL |

### 12.2 `processing_activity_records`

Provides a record of relevant processing purposes and legal-basis assessments.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `processing_purpose` | VARCHAR(200) | NOT NULL |
| `data_category` | VARCHAR(150) | NOT NULL |
| `lawful_basis_reference` | VARCHAR(150) | NOT NULL |
| `responsible_party_reference` | VARCHAR(255) | NOT NULL |
| `retention_rule_reference` | VARCHAR(150) | NULL |
| `international_transfer` | BOOLEAN | NOT NULL, default false |
| `safeguards_reference` | TEXT | NULL |
| `active_from` | TIMESTAMPTZ | NOT NULL |
| `active_until` | TIMESTAMPTZ | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

This record supports governance and accountability. It does not itself establish that a particular processing activity is lawful.

### 12.3 `retention_records`

Tracks retention and deletion actions.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `record_type` | VARCHAR(100) | NOT NULL |
| `record_id` | UUID | NOT NULL |
| `retention_rule_reference` | VARCHAR(150) | NOT NULL |
| `scheduled_action_at` | TIMESTAMPTZ | NULL |
| `action_status` | VARCHAR(30) | NOT NULL |
| `completed_at` | TIMESTAMPTZ | NULL |
| `action_reference` | VARCHAR(255) | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Because this table references multiple possible record types, its polymorphic record reference cannot use a conventional foreign key. The retention service must validate the target record and record deletion outcomes.

Retention schedules must be configurable and legally reviewed. No universal retention period is assumed by this schema.

## 13. AI Processing and Platform Operations

### 13.1 `ai_processing_jobs`

Tracks asynchronous extraction and AI-related processing without retaining unnecessary sensitive prompt content.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `job_type` | VARCHAR(60) | NOT NULL |
| `related_record_type` | VARCHAR(80) | NOT NULL |
| `related_record_id` | UUID | NOT NULL |
| `provider_name` | VARCHAR(100) | NULL |
| `model_name` | VARCHAR(120) | NULL |
| `processing_status` | VARCHAR(30) | NOT NULL |
| `attempt_count` | INTEGER | NOT NULL, default 0 |
| `provider_reference` | VARCHAR(255) | NULL |
| `error_code` | VARCHAR(100) | NULL |
| `started_at` | TIMESTAMPTZ | NULL |
| `completed_at` | TIMESTAMPTZ | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Do not store API keys, access tokens, complete prompts containing CV data, or unnecessary personal information in this table.

### 13.2 `notifications`

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | FK → `users.id`, NOT NULL |
| `notification_type` | VARCHAR(80) | NOT NULL |
| `title` | VARCHAR(200) | NOT NULL |
| `message` | TEXT | NOT NULL |
| `related_record_type` | VARCHAR(80) | NULL |
| `related_record_id` | UUID | NULL |
| `read_at` | TIMESTAMPTZ | NULL |
| `created_at` | TIMESTAMPTZ | NOT NULL |

Notifications must not expose confidential CV or assessment information to unauthorised recipients.

### 13.3 `audit_logs`

Append-only record of sensitive actions and security-relevant events.

| Column | Type | Constraints / Notes |
|---|---|---|
| `id` | UUID | PK |
| `actor_user_id` | UUID | NULL |
| `organisation_id` | UUID | NULL |
| `event_type` | VARCHAR(120) | NOT NULL |
| `resource_type` | VARCHAR(100) | NOT NULL |
| `resource_id` | UUID | NULL |
| `action` | VARCHAR(80) | NOT NULL |
| `ip_address` | INET | NULL |
| `user_agent` | TEXT | NULL |
| `event_metadata` | JSONB | NOT NULL, default `{}` |
| `occurred_at` | TIMESTAMPTZ | NOT NULL |

Audit events must cover, at minimum:

- Authentication and security events.
- Organisation membership and permission changes.
- CV upload, viewing, download and deletion.
- Candidate sharing grants and revocations.
- Application access and status changes.
- Assessment creation and access.
- Recruiter access to candidate information.
- Support and break-glass access.
- Privacy and retention actions.

Never record passwords, session tokens, API secrets or full CV contents in audit metadata.

## 14. Important Composite Integrity Requirements

Some business rules involve multiple tables and cannot be safely enforced by a simple foreign key.

The implementation must address the following explicitly.

| Rule | Required enforcement |
|---|---|
| CV belongs to the submitting candidate | Composite FK path or database trigger |
| Application vacancy version belongs to its vacancy | Composite FK |
| Application organisation matches vacancy organisation | Composite FK |
| Assessment candidate matches application candidate | Composite FK or trigger |
| Recruiter assessment uses submitted CV version | Composite FK or trigger |
| Assessment vacancy version matches application snapshot | Composite FK or trigger |
| Evidence belongs to the assessment CV version | Trigger or validated transaction |
| Membership role belongs to the same organisation | Composite FK |
| Sharing grant belongs to the candidate who owns the CV version | Composite FK or trigger |
| Assessment context has valid mutually exclusive references | CHECK constraint |

A database trigger should be used only where declarative constraints cannot express the required rule. Trigger logic must be documented and tested.

## 15. Indexing Strategy

Indexes must support the most common access patterns without creating unnecessary write overhead.

### 15.1 Identity and organisation indexes

| Table | Index |
|---|---|
| `users` | Unique `email_normalized` |
| `candidate_profiles` | Unique `user_id` |
| `organisation_memberships` | Unique `(organisation_id, user_id)` |
| `organisation_memberships` | `(user_id, membership_status)` |
| `organisation_roles` | Unique `(organisation_id, name)` |
| `organisation_invitations` | `(organisation_id, email_normalized)` |
| `organisation_invitations` | `(expires_at)` |

### 15.2 CV and vacancy indexes

| Table | Index |
|---|---|
| `cvs` | `(candidate_profile_id, created_at DESC)` |
| `cv_versions` | Unique `(cv_id, version_number)` |
| `cv_versions` | Unique `file_sha256` only if global deduplication is deliberately adopted |
| `cv_extractions` | `(cv_version_id, created_at DESC)` |
| `cv_evidence` | `(cv_extraction_id, evidence_type)` |
| `saved_job_descriptions` | `(candidate_profile_id, updated_at DESC)` |
| `job_description_versions` | Unique `(saved_job_description_id, version_number)` |
| `vacancies` | `(organisation_id, vacancy_status, created_at DESC)` |
| `vacancy_versions` | Unique `(vacancy_id, version_number)` |
| `vacancy_versions` | `(publication_status, application_deadline)` |

### 15.3 Application and assessment indexes

| Table | Index |
|---|---|
| `applications` | `(candidate_profile_id, submitted_at DESC)` |
| `applications` | `(organisation_id, application_status, submitted_at DESC)` |
| `applications` | `(vacancy_id, application_status)` |
| `application_status_history` | `(application_id, changed_at DESC)` |
| `candidate_sharing_grants` | `(candidate_profile_id, grant_status, expires_at)` |
| `assessments` | `(candidate_profile_id, created_at DESC)` |
| `assessments` | `(application_id, created_at DESC)` |
| `assessment_requirements` | `(assessment_id, requirement_category)` |
| `assessment_evidence` | `(assessment_requirement_id)` |
| `project_evaluations` | `(assessment_id, cv_evidence_id)` |

### 15.4 Compliance and operational indexes

| Table | Index |
|---|---|
| `privacy_requests` | `(request_status, received_at)` |
| `retention_records` | `(action_status, scheduled_action_at)` |
| `ai_processing_jobs` | `(processing_status, created_at)` |
| `ai_processing_jobs` | `(related_record_type, related_record_id)` |
| `notifications` | `(user_id, read_at, created_at DESC)` |
| `audit_logs` | `(actor_user_id, occurred_at DESC)` |
| `audit_logs` | `(organisation_id, occurred_at DESC)` |
| `audit_logs` | `(resource_type, resource_id, occurred_at DESC)` |

Indexes should be validated against actual query plans after representative data has been loaded.

## 16. Multi-Tenant Data Isolation

HireFit must enforce organisation isolation at the backend and database levels.

### 16.1 Application-level enforcement

Every recruiter request must verify:

1. The authenticated user.
2. The relevant organisation.
3. An active organisation membership.
4. The user's assigned role.
5. The required permission.
6. Ownership and access to the requested vacancy, application or other resource.

Client-supplied organisation IDs must never be trusted as proof of authorisation.

### 16.2 PostgreSQL Row-Level Security

PostgreSQL Row-Level Security (RLS) should be evaluated as an additional defence-in-depth control for organisation-owned tables.

If enabled:

- Tenant context must be established from trusted server-side authentication.
- Tenant context should be transaction-local to avoid leaking between pooled connections.
- Policies must deny access when tenant context is absent.
- The application database role must not own protected tables or have `BYPASSRLS`.
- `FORCE ROW LEVEL SECURITY` should be considered for protected tables.
- Migration and maintenance roles must be separated from normal application access.
- RLS must not replace application-level authorisation.

Candidate-owned records require separate candidate access policies. Access granted through applications or explicit sharing requires carefully scoped backend authorisation rather than a broad tenant policy.

## 17. Data Protection and Storage Requirements

- CV files must be stored in private object storage.
- Database records must contain storage keys, not public file URLs.
- File uploads must undergo MIME, file-signature, size and malware validation.
- Document parsing must be isolated from the main application process.
- Sensitive database fields must be encrypted where required by the security design.
- Encryption keys must be managed separately from database records.
- Backups, temporary files and exported reports must be covered by retention and protection controls.
- AI processing must use only the minimum necessary information.
- AI provider requests must be traceable without unnecessarily retaining sensitive prompt content.
- Deletion workflows must cover associated files, derived records, temporary copies and relevant backups according to the approved retention policy.

## 18. Migration and Implementation Order

The recommended Laravel migration sequence is:

| Order | Migration Group | Tables |
|---:|---|---|
| 1 | Identity foundation | `users`, authentication support tables |
| 2 | Candidate foundation | `candidate_profiles` |
| 3 | Organisation foundation | `organisations`, `organisation_roles`, `permissions`, `role_permissions`, `organisation_memberships` |
| 4 | Organisation operations | `organisation_invitations` |
| 5 | CV management | `cvs`, `cv_versions` |
| 6 | CV processing | `cv_extractions`, `cv_evidence` |
| 7 | Saved job descriptions | `saved_job_descriptions`, `job_description_versions` |
| 8 | Vacancy management | `vacancies`, `vacancy_versions` |
| 9 | Applications | `applications`, `application_status_history` |
| 10 | Access and sharing | `candidate_sharing_grants` |
| 11 | Matching foundation | `assessments`, `assessment_requirements` |
| 12 | Evidence evaluation | `assessment_evidence`, `project_evaluations`, `assessment_results` |
| 13 | Privacy and compliance | `privacy_requests`, `processing_activity_records`, `retention_records` |
| 14 | Platform operations | `ai_processing_jobs`, `notifications`, `audit_logs` |
| 15 | Performance and isolation | Secondary indexes, RLS policies and supporting database functions |

Migration dependencies must be respected. Composite constraints and triggers should be introduced only after their referenced tables exist.

## 19. Database Testing Requirements

The database implementation must be validated through automated tests.

### 19.1 Schema tests

- All required tables and columns exist.
- Primary and foreign keys are correct.
- Unique constraints reject duplicates.
- Check constraints reject invalid states and values.
- Composite foreign keys reject mismatched organisation, candidate and version references.
- Indexes exist for defined access patterns.

### 19.2 Business integrity tests

- One user can have both candidate and recruiter capabilities.
- An inactive organisation membership cannot authorise recruiter access.
- A recruiter cannot access another organisation's applications.
- An application retains the exact CV and vacancy versions submitted.
- A new CV version does not alter historical applications.
- A new vacancy version does not alter existing application snapshots.
- A revoked sharing grant cannot authorise future access.
- A candidate cannot access another candidate's private CV.
- A recruiter assessment cannot reference a CV version other than the one submitted with the application.
- Evidence cannot be linked to an unrelated assessment.
- Invalid assessment contexts are rejected.
- Historical status and audit records cannot be silently overwritten.

### 19.3 Security tests

- RLS denies tenant access when tenant context is missing, if RLS is enabled.
- Tenant context cannot leak across pooled database connections.
- Application database roles cannot bypass protected RLS policies.
- Sensitive information is excluded from ordinary logs.
- Retention and deletion workflows respect approved legal holds and retention rules.
- Database backups and restoration procedures are tested.

## 20. Outstanding Database Decisions

The following decisions must be resolved before the schema is treated as fully approved and implementation-ready.

| ID | Decision | Current Position |
|---|---|---|
| DB-OD-001 | PostgreSQL RLS | Recommended as defence in depth; policy design pending |
| DB-OD-002 | Duplicate applications | No unique active-application rule assumed |
| DB-OD-003 | CV file deduplication | Global hash uniqueness not assumed |
| DB-OD-004 | MFA persistence | Supporting tables proposed; final MFA policy pending |
| DB-OD-005 | Candidate sharing | Organisation or individual recipient supported; final product rules pending |
| DB-OD-006 | Recruiter notes | Not included until requirements confirm the feature |
| DB-OD-007 | Assessment history | Immutable assessment records recommended |
| DB-OD-008 | Retention periods | Must be defined through legal and product policy |
| DB-OD-009 | Account closure | Deletion, anonymisation and retention workflow pending |
| DB-OD-010 | Organisation verification | Required fields and verification workflow pending |
| DB-OD-011 | Skill taxonomy | Controlled skill catalogue versus versioned normalisation data pending |
| DB-OD-012 | Search technology | PostgreSQL full-text search initially; external search service not assumed |

## 21. Approval Criteria

HF-DB-002 may be approved when:

- The table structure aligns with the approved logical ERD.
- All core entities and relationships are represented.
- Tenant isolation is adequately addressed.
- CV, vacancy and job-description versioning is enforceable.
- Applications preserve exact submitted versions.
- Assessment results are reproducible and evidence-traceable.
- Privacy, audit and retention requirements have database support.
- Referential integrity and indexing decisions are reviewed.
- Outstanding decisions are either resolved or explicitly accepted as deferred.

## 22. Approval and Sign-Off

| Role | Name | Decision | Date |
|---|---|---|---|
| Product Owner | Pending | Pending | Pending |
| Technical Lead | Pending | Pending | Pending |
| Security / Privacy Reviewer | Pending | Pending | Pending |

**Document status:** Initial Draft — Pending Review and Approval.