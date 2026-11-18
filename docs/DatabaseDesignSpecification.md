# HireFit — Database Design Specification

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-DB-001 |
| Version | 2.4 |
| Status | Requirements-Aligned Logical Working Draft — Phase 7B TL Follow-up Approved; Review of Later Amendments, Security/Privacy and QA Pending |
| Date | 18 November 2026 |
| Authoritative Requirements | HF-SRS-001 v2.1 and HF-US-001 v2.2, Product Owner approved 18 November 2026 |
| Product | HireFit — AI-Powered CV, Job and Candidate Matching Platform |
| Database | PostgreSQL 18 |
| Backend | Laravel 13 / PHP 8.5 |
| Primary Users | Job Seekers, Recruiters and Employers |

---

# 1. Purpose

This document defines the proposed relational database architecture for HireFit's dual-sided MVP.

The database must support two primary user workflows:

**Job seeker workflow**

- User registration and authentication.
- Candidate profile management.
- CV upload, storage, parsing and versioning.
- Structured candidate information.
- Personal job-description submission and management.
- Job requirement extraction and classification.
- CV-to-job matching.
- Project-based experience evaluation.
- AI-assisted analysis and explanations.
- Deterministic matching and scoring.
- Assessment history and downloadable reports.
- Vacancy discovery and application submission.
- Candidate-controlled CV and profile sharing.
- Application status visibility.

**Recruiter and employer workflow**

- Recruiter registration and authentication.
- Organisation and employer workspace management.
- Organisation membership and role-based access.
- Vacancy creation, publication and management.
- Vacancy requirement extraction and confirmation.
- Candidate application management.
- Controlled access to candidate CVs and profiles.
- Vacancy-specific applicant assessments.
- Candidate comparison and score-based ordering.
- Human-controlled shortlisting and application status management.
- Basic recruiter dashboards and vacancy-level reporting.

**Shared platform capabilities**

- Evidence traceability and auditability.
- Versioned assessment inputs and scoring configurations.
- Privacy, access control, retention and deletion.
- AI processing and provider independence.
- Organisation data isolation.
- Secure document storage.

The database must support the MVP without requiring a fundamental redesign when additional recruitment and subscription capabilities are introduced.

# 2. Design Principles

## 2.1 Relational Integrity

PostgreSQL will be the primary source of truth for user information, organisation membership, CV metadata, extracted information, vacancies, applications, job requirements, matching results and assessment records.

Foreign keys, unique constraints, check constraints and transactions must protect relationships and prevent invalid records.

## 2.2 Versioned Assessment Inputs

Every completed assessment must reference the exact:

- CV version.
- Job description or vacancy version.
- Scoring configuration version.
- Matching engine version.

If a candidate subsequently updates their CV, previously completed assessments must remain unchanged.

The same principle applies when an employer updates a vacancy or HireFit changes its scoring rules.

## 2.3 Evidence-First Matching

Every important matching result must be traceable to supporting CV evidence or job-description evidence.

The database must distinguish:

- Extracted information.
- User-confirmed information.
- AI-generated interpretations.
- Deterministic matching results.
- Missing information.
- Uncertain or unassessable information.

## 2.4 Privacy and Ownership

Candidate documents and assessment information must be private by default.

Users must only access resources they are authorised to access.

Recruiters must not automatically receive access to every candidate's private CV.

Candidate information must be disclosed through an authorised application or another explicitly supported and lawful sharing mechanism.

## 2.5 Organisation Isolation

Organisation-owned resources must be isolated from other organisations.

A recruiter must not access another organisation's vacancies, applications, candidate documents, assessments or internal notes merely by knowing a resource UUID.

Organisation membership and permissions must be verified by the backend for every protected operation.

## 2.6 Avoid Premature Complexity

The initial schema must support the dual-sided MVP without implementing a full applicant tracking system, complex recruitment automation or advanced subscription billing.

Future capabilities must remain possible without weakening the current security and data ownership model.

# 3. Technology and Data Conventions

| Area | Decision |
|---|---|
| Database | PostgreSQL 18 |
| Primary key strategy | UUID |
| Foreign keys | UUID |
| Timestamp storage | `TIMESTAMPTZ` |
| Date-only fields | `DATE` |
| Flexible extraction metadata | `JSONB` |
| Currency | `NUMERIC`, where applicable |
| Percentage scores | `NUMERIC(5,2)` |
| File storage | Private external object/file storage |
| Database migrations | Laravel migrations |
| Schema constraints | PostgreSQL constraints and indexes |
| Authentication | Laravel Sanctum |
| Background processing | Laravel queues |
| API | Versioned REST API |

## 3.1 Naming Conventions

- Tables use plural `snake_case`.
- Columns use `snake_case`.
- Primary keys use `id`.
- Foreign keys use the referenced table name followed by `_id`.
- Timestamps use `created_at` and `updated_at`.
- Soft deletion is reserved for records where recoverability is required.
- Status fields use constrained strings or database enums where appropriate.
- Organisation-owned records must include an `organisation_id` where applicable.

## 3.2 UUID Strategy

UUIDs will be used for primary identifiers across the main entities.

Benefits include:

- Non-sequential public identifiers.
- Easier integration with external services.
- Reduced exposure of sequential database IDs.
- Consistent identification across processing services.

UUIDs do not replace authorisation checks. Every resource must still enforce ownership and access permissions.

## 3.3 Timestamp and Timezone Handling

All timestamps must be stored using `TIMESTAMPTZ`.

The application must consistently handle timezone conversion for display and date-based recruitment workflows.

Date-only values, such as employment start dates and qualification completion dates, must use `DATE`.

# 4. High-Level Database Architecture

The database is organised into ten logical domains.

| Domain | Responsibility |
|---|---|
| Identity | Users, profiles and authentication |
| Organisation | Employers, recruiter workspaces and memberships |
| CV management | CV documents, versions and processing |
| Candidate information | Skills, experience, education and projects |
| Job management | Personal job descriptions, vacancies and requirements |
| Applications | Candidate applications and authorised information sharing |
| Matching | Requirement matches, project comparisons and evidence |
| Assessment | Scores, recommendations and assessment history |
| AI processing | Model execution, prompt versions and processing logs |
| Governance | Audit events, privacy requests and retention controls |

# 5. Entity Relationship Overview

The following diagram illustrates the principal relationships. It is a logical overview; detailed constraints are defined in subsequent sections.

```mermaid
erDiagram
    USERS ||--o| USER_PROFILES : has
    USERS ||--o{ CV_DOCUMENTS : owns
    CV_DOCUMENTS ||--o{ CV_VERSIONS : contains

    USERS ||--o{ ORGANISATION_MEMBERSHIPS : joins
    ORGANISATIONS ||--o{ ORGANISATION_MEMBERSHIPS : has
    ORGANISATIONS ||--o{ VACANCIES : owns

    USERS ||--o{ JOB_DESCRIPTIONS : creates
    JOB_DESCRIPTIONS ||--o{ JOB_DESCRIPTION_VERSIONS : contains
    JOB_DESCRIPTION_VERSIONS ||--o{ JOB_REQUIREMENTS : defines

    VACANCIES ||--o{ VACANCY_VERSIONS : contains
    VACANCY_VERSIONS ||--o{ VACANCY_REQUIREMENTS : defines

    USERS ||--o{ APPLICATIONS : submits
    VACANCIES ||--o{ APPLICATIONS : receives
    APPLICATIONS ||--o{ APPLICATION_STATUS_HISTORY : tracks
    APPLICATIONS ||--o{ APPLICATION_DOCUMENTS : includes

    CV_VERSIONS ||--o{ APPLICATION_DOCUMENTS : shared_as

    USERS ||--o{ ASSESSMENTS : requests
    CV_VERSIONS ||--o{ ASSESSMENTS : assessed_from
    JOB_DESCRIPTION_VERSIONS ||--o{ ASSESSMENTS : assessed_against
    VACANCY_VERSIONS ||--o{ ASSESSMENTS : assessed_against

    ASSESSMENTS ||--o| ASSESSMENT_RESULTS : produces
    ASSESSMENTS ||--o{ REQUIREMENT_MATCHES : evaluates

    REQUIREMENT_MATCHES ||--o{ PROJECT_MATCH_RESULTS : includes
    CANDIDATE_PROJECTS ||--o{ PROJECT_MATCH_RESULTS : compared

    ORGANISATIONS ||--o{ AUDIT_EVENTS : owns
    USERS ||--o{ AUDIT_EVENTS : generates
```

The actual implementation must ensure that an assessment references either a personal job-description version or a vacancy version, not both.

# 6. Identity and Authentication Domain

## 6.1 `users`

Stores the core HireFit account identity.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| email | VARCHAR(255) | Unique, not null |
| password | VARCHAR(255) | Not null |
| email_verified_at | TIMESTAMPTZ | Nullable |
| account_status | VARCHAR(30) | Not null, default `pending_verification` |
| last_login_at | TIMESTAMPTZ | Nullable |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |
| deleted_at | TIMESTAMPTZ | Nullable |

Account statuses:

- `pending_verification`
- `active`
- `suspended`
- `deactivated`

A single account may participate in more than one product workflow.

For example, a user may be both a job seeker and a recruiter.

The database must not require separate user accounts simply because a person has multiple HireFit roles.

The password field must contain a secure password hash, never a plaintext password.

## 6.2 `user_profiles`

Stores personal profile information.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | FK → users.id, unique |
| first_name | VARCHAR(100) | Nullable |
| last_name | VARCHAR(100) | Nullable |
| phone_number | VARCHAR(30) | Nullable |
| location | VARCHAR(255) | Nullable |
| professional_summary | TEXT | Nullable |
| preferred_job_title | VARCHAR(255) | Nullable |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |

A user may have one profile.

Sensitive personal information must not be collected unless required for an approved product function.

## 6.3 Authentication Infrastructure

Laravel Sanctum will manage API authentication.

The implementation may use Laravel's standard authentication tables and infrastructure, including:

- Personal access tokens where appropriate.
- Password reset tokens.
- Session storage if required by the selected authentication deployment.
- Email verification infrastructure.

Authentication tokens must not be treated as a replacement for resource-level authorisation.

# 7. Organisation and Recruiter Domain

This domain supports employer workspaces, organisation membership and recruiter access control.

## 7.1 `organisations`

Represents an employer or recruitment organisation.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| name | VARCHAR(255) | Not null |
| slug | VARCHAR(180) | Unique, not null |
| organisation_type | VARCHAR(40) | Not null |
| registration_number | VARCHAR(100) | Nullable |
| website_url | TEXT | Nullable |
| industry | VARCHAR(150) | Nullable |
| description | TEXT | Nullable |
| contact_email | VARCHAR(255) | Nullable |
| contact_phone | VARCHAR(30) | Nullable |
| organisation_status | VARCHAR(30) | Not null |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |
| deleted_at | TIMESTAMPTZ | Nullable |

Organisation types may include:

- `employer`
- `recruitment_agency`

Organisation statuses:

- `pending`
- `active`
- `suspended`
- `deactivated`

The organisation represents the data ownership boundary for recruiter-managed vacancies and recruitment activity.

## 7.2 `organisation_memberships`

Associates users with organisations and defines their organisation-level permissions.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| organisation_id | UUID | FK → organisations.id |
| user_id | UUID | FK → users.id |
| role | VARCHAR(40) | Not null |
| membership_status | VARCHAR(30) | Not null |
| invited_by_user_id | UUID | Nullable FK → users.id |
| joined_at | TIMESTAMPTZ | Nullable |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |

Roles:

- `owner`
- `administrator`
- `recruiter`
- `reviewer`

Membership statuses:

- `invited`
- `active`
- `suspended`
- `revoked`

Unique constraint:

`UNIQUE(organisation_id, user_id)`

A user may belong to multiple organisations.

A user may hold different roles in different organisations.

## 7.3 `organisation_invitations`

Stores invitations to join an organisation.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| organisation_id | UUID | FK → organisations.id |
| email | VARCHAR(255) | Not null |
| role | VARCHAR(40) | Not null |
| invitation_token_hash | VARCHAR(255) | Not null |
| invited_by_user_id | UUID | FK → users.id |
| expires_at | TIMESTAMPTZ | Not null |
| accepted_at | TIMESTAMPTZ | Nullable |
| revoked_at | TIMESTAMPTZ | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Invitation tokens must be stored as secure hashes, not plaintext values.

An expired, revoked or already accepted invitation must not be reused.

## 7.4 Organisation Permission Model

The backend must enforce permissions using organisation membership and role-based policies.

Initial permission examples:

| Permission | Owner | Administrator | Recruiter | Reviewer |
|---|---|---|---|---|
| View organisation | Yes | Yes | Yes | Yes |
| Update organisation | Yes | Yes | Limited | No |
| Manage memberships | Yes | Yes | No | No |
| Create vacancies | Yes | Yes | Yes | No |
| Edit assigned vacancies | Yes | Yes | Yes | No |
| View authorised applications | Yes | Yes | Yes | Yes |
| Change application status | Yes | Yes | Yes | No |
| View reports | Yes | Yes | Limited | Limited |
| Manage organisation ownership | Yes | No | No | No |

The table represents proposed defaults. Detailed permission rules must be implemented and tested in the backend.

# 8. CV Management Domain

## 8.1 `cv_documents`

Represents a candidate's logical CV document.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | FK → users.id |
| title | VARCHAR(255) | Not null |
| original_filename | VARCHAR(255) | Not null |
| current_version_id | UUID | Nullable |
| document_status | VARCHAR(30) | Not null |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |
| deleted_at | TIMESTAMPTZ | Nullable |

One user can own multiple CV documents.

The `current_version_id` must reference a version belonging to the same CV document. This relationship must be validated by application logic and, where practical, database constraints or triggers.

## 8.2 `cv_versions`

Stores each uploaded or revised version of a CV.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| cv_document_id | UUID | FK → cv_documents.id |
| version_number | INTEGER | Not null |
| storage_path | TEXT | Not null |
| mime_type | VARCHAR(100) | Not null |
| file_size_bytes | BIGINT | Not null |
| file_checksum | VARCHAR(128) | Not null |
| extraction_status | VARCHAR(30) | Not null |
| extracted_text | TEXT | Nullable |
| extraction_metadata | JSONB | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Unique constraint:

`UNIQUE(cv_document_id, version_number)`

The original file must remain in private storage.

The database stores its location and metadata, not the binary file itself.

A version must not be overwritten after it has been used in an assessment or application.

## 8.3 `candidate_skills`

Stores skills extracted from or confirmed against a particular CV version.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| cv_version_id | UUID | FK → cv_versions.id |
| skill_name | VARCHAR(150) | Not null |
| normalized_skill | VARCHAR(150) | Not null |
| skill_category | VARCHAR(100) | Nullable |
| proficiency_level | VARCHAR(30) | Nullable |
| years_experience | NUMERIC(5,2) | Nullable |
| evidence_status | VARCHAR(30) | Not null |
| confidence_score | NUMERIC(5,2) | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Skills should be normalised using a controlled taxonomy where possible.

A skill extracted from a CV must not automatically be interpreted as a formally verified proficiency level.

## 8.4 `candidate_experience`

Stores employment and professional experience.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| cv_version_id | UUID | FK → cv_versions.id |
| employer_name | VARCHAR(255) | Nullable |
| job_title | VARCHAR(255) | Not null |
| employment_type | VARCHAR(50) | Nullable |
| start_date | DATE | Nullable |
| end_date | DATE | Nullable |
| is_current | BOOLEAN | Not null, default false |
| responsibilities | TEXT | Nullable |
| achievements | TEXT | Nullable |
| evidence_status | VARCHAR(30) | Not null |
| created_at | TIMESTAMPTZ | Not null |

Employment duration must be derived carefully from dates.

Overlapping employment periods must not automatically be added together as separate full years.

## 8.5 `candidate_education`

Stores educational qualifications.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| cv_version_id | UUID | FK → cv_versions.id |
| institution_name | VARCHAR(255) | Nullable |
| qualification_name | VARCHAR(255) | Not null |
| qualification_level | VARCHAR(100) | Nullable |
| field_of_study | VARCHAR(255) | Nullable |
| start_date | DATE | Nullable |
| completion_date | DATE | Nullable |
| qualification_status | VARCHAR(30) | Not null |
| evidence_status | VARCHAR(30) | Not null |
| created_at | TIMESTAMPTZ | Not null |

The system must distinguish completed qualifications from qualifications that are in progress.

# 9. Project Experience Domain

Project-based matching is a core HireFit capability.

The schema must preserve individual project evidence and support direct versus related project comparisons without double-counting.

## 9.1 `project_types`

Maintains the project classification taxonomy.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| parent_id | UUID | Nullable FK → project_types.id |
| name | VARCHAR(150) | Not null |
| slug | VARCHAR(180) | Unique |
| description | TEXT | Nullable |
| is_active | BOOLEAN | Not null, default true |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |

Example classifications:

- E-commerce platform.
- ERP system.
- CRM system.
- Payroll system.
- HR management system.
- Inventory management system.
- Financial management system.
- Mobile application.
- API platform.
- Content management website.
- Data analytics platform.
- Cloud infrastructure implementation.

The hierarchy allows categories and subcategories to be introduced without redesigning the schema.

## 9.2 `candidate_projects`

Stores distinct project records associated with a specific CV version.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| cv_version_id | UUID | FK → cv_versions.id |
| project_type_id | UUID | Nullable FK → project_types.id |
| project_name | VARCHAR(255) | Nullable |
| project_description | TEXT | Nullable |
| business_domain | VARCHAR(150) | Nullable |
| development_activities | JSONB | Nullable |
| architecture_description | TEXT | Nullable |
| project_status | VARCHAR(30) | Nullable |
| start_date | DATE | Nullable |
| end_date | DATE | Nullable |
| candidate_role | VARCHAR(150) | Nullable |
| contribution_level | VARCHAR(40) | Nullable |
| team_size | INTEGER | Nullable |
| complexity_level | VARCHAR(30) | Nullable |
| complexity_evidence | JSONB | Nullable |
| extraction_confidence | NUMERIC(5,2) | Nullable |
| evidence_status | VARCHAR(30) | Not null |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |

Contribution levels may include:

- `project_lead`
- `solution_designer`
- `primary_developer`
- `module_developer`
- `team_contributor`
- `maintenance`
- `support`
- `testing`
- `unknown`

These are descriptive classifications, not automatic scoring values.

Projects with insufficient information must be retained as uncertain evidence where appropriate.

## 9.3 `technologies`

Stores normalised technology names.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| name | VARCHAR(150) | Not null |
| normalized_name | VARCHAR(150) | Unique, not null |
| category | VARCHAR(100) | Nullable |
| is_active | BOOLEAN | Not null, default true |

## 9.4 `project_technologies`

Many-to-many relationship between projects and technologies.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| candidate_project_id | UUID | FK → candidate_projects.id |
| technology_id | UUID | FK → technologies.id |
| usage_description | TEXT | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Unique constraint:

`UNIQUE(candidate_project_id, technology_id)`

## 9.5 `project_evidence`

Records the source evidence supporting extracted project information.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| candidate_project_id | UUID | FK → candidate_projects.id |
| cv_version_id | UUID | FK → cv_versions.id |
| source_section | VARCHAR(100) | Nullable |
| page_number | INTEGER | Nullable |
| source_excerpt | TEXT | Nullable |
| source_start_offset | INTEGER | Nullable |
| source_end_offset | INTEGER | Nullable |
| evidence_type | VARCHAR(40) | Not null |
| created_at | TIMESTAMPTZ | Not null |

This table allows HireFit to explain why it classified a project in a particular way.

The source excerpt should be limited to the information needed for traceability.

# 10. Job Management Domain

HireFit must distinguish between a candidate's personal job-description records and an employer's published vacancies.

A personal job description is used for candidate self-assessment.

A vacancy is an organisation-owned recruitment opportunity that can receive applications.

These entities may share requirement-processing logic but must not share ownership or access assumptions.

## 10.1 `job_descriptions`

Represents a job description submitted by a job seeker for personal assessment.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | FK → users.id |
| title | VARCHAR(255) | Not null |
| company_name | VARCHAR(255) | Nullable |
| source_type | VARCHAR(30) | Not null |
| source_url | TEXT | Nullable |
| current_version_id | UUID | Nullable |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |
| deleted_at | TIMESTAMPTZ | Nullable |

This entity is private to the candidate unless explicitly shared through a separate authorised mechanism.

## 10.2 `job_description_versions`

Stores each version of a personal job description.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| job_description_id | UUID | FK → job_descriptions.id |
| version_number | INTEGER | Not null |
| original_text | TEXT | Not null |
| extracted_requirements_status | VARCHAR(30) | Not null |
| extraction_metadata | JSONB | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Unique constraint:

`UNIQUE(job_description_id, version_number)`

## 10.3 `organisations` and `vacancies`

A vacancy belongs to an organisation.

The organisation is the owner of the vacancy and its recruitment data.

The user who created the vacancy is recorded separately as its creator.

## 10.4 `vacancies`

Represents an employer's job opportunity.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| organisation_id | UUID | FK → organisations.id |
| created_by_user_id | UUID | FK → users.id |
| title | VARCHAR(255) | Not null |
| slug | VARCHAR(220) | Not null |
| location | VARCHAR(255) | Nullable |
| employment_type | VARCHAR(50) | Nullable |
| workplace_type | VARCHAR(30) | Nullable |
| description_summary | TEXT | Nullable |
| application_deadline | TIMESTAMPTZ | Nullable |
| vacancy_status | VARCHAR(30) | Not null |
| published_at | TIMESTAMPTZ | Nullable |
| closed_at | TIMESTAMPTZ | Nullable |
| current_version_id | UUID | Nullable |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |
| deleted_at | TIMESTAMPTZ | Nullable |

Vacancy statuses:

- `draft`
- `published`
- `paused`
- `closed`
- `archived`

Workplace types may include:

- `onsite`
- `hybrid`
- `remote`
- `unspecified`

The application must validate that the current version belongs to the relevant vacancy.

The organisation must remain the authoritative owner regardless of which recruiter created the vacancy.

## 10.5 `vacancy_versions`

Stores immutable versions of vacancy content and requirements.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| vacancy_id | UUID | FK → vacancies.id |
| version_number | INTEGER | Not null |
| title | VARCHAR(255) | Not null |
| description | TEXT | Not null |
| location | VARCHAR(255) | Nullable |
| employment_type | VARCHAR(50) | Nullable |
| workplace_type | VARCHAR(30) | Nullable |
| requirements_status | VARCHAR(30) | Not null |
| extraction_metadata | JSONB | Nullable |
| published_at | TIMESTAMPTZ | Nullable |
| created_by_user_id | UUID | FK → users.id |
| created_at | TIMESTAMPTZ | Not null |

Unique constraint:

`UNIQUE(vacancy_id, version_number)`

A material change to published vacancy requirements must create a new version.

Previous versions must remain available for historical application and assessment records.

## 10.6 `job_requirements`

Stores requirements extracted from a personal job-description version.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| job_description_version_id | UUID | FK → job_description_versions.id |
| requirement_category | VARCHAR(40) | Not null |
| requirement_type | VARCHAR(50) | Not null |
| description | TEXT | Not null |
| normalized_value | VARCHAR(255) | Nullable |
| importance | VARCHAR(20) | Not null |
| is_mandatory | BOOLEAN | Not null |
| minimum_years | NUMERIC(5,2) | Nullable |
| maximum_years | NUMERIC(5,2) | Nullable |
| required_project_count | INTEGER | Nullable |
| project_type_id | UUID | Nullable FK → project_types.id |
| requirement_metadata | JSONB | Nullable |
| evidence_status | VARCHAR(30) | Not null |
| created_at | TIMESTAMPTZ | Not null |

## 10.7 `vacancy_requirements`

Stores requirements extracted from or manually defined for a vacancy version.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| vacancy_version_id | UUID | FK → vacancy_versions.id |
| requirement_category | VARCHAR(40) | Not null |
| requirement_type | VARCHAR(50) | Not null |
| description | TEXT | Not null |
| normalized_value | VARCHAR(255) | Nullable |
| importance | VARCHAR(20) | Not null |
| is_mandatory | BOOLEAN | Not null |
| minimum_years | NUMERIC(5,2) | Nullable |
| maximum_years | NUMERIC(5,2) | Nullable |
| required_project_count | INTEGER | Nullable |
| project_type_id | UUID | Nullable FK → project_types.id |
| requirement_metadata | JSONB | Nullable |
| evidence_status | VARCHAR(30) | Not null |
| created_at | TIMESTAMPTZ | Not null |

Requirement categories may include:

- `technical_skills`
- `experience`
- `education`
- `responsibilities`
- `project_experience`
- `additional_criteria`

Requirement types may include:

- Skill.
- Experience duration.
- Project experience.
- Qualification.
- Responsibility.
- Certification.
- Other job-specific criterion.

The `required_project_count` field is nullable. It must only contain a value when a project-count requirement is explicitly stated or confirmed by an authorised user.

Recruiters must review and confirm vacancy requirements before publication or applicant assessment.

# 11. Candidate Application and Information-Sharing Domain

This domain establishes the relationship between job seekers and employers.

It is also a critical privacy boundary.

## 11.1 `applications`

Represents a candidate's application to a vacancy.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| vacancy_id | UUID | FK → vacancies.id |
| organisation_id | UUID | FK → organisations.id |
| candidate_user_id | UUID | FK → users.id |
| vacancy_version_id | UUID | FK → vacancy_versions.id |
| submitted_cv_version_id | UUID | Nullable FK → cv_versions.id |
| application_status | VARCHAR(30) | Not null |
| cover_letter | TEXT | Nullable |
| submitted_at | TIMESTAMPTZ | Not null |
| withdrawn_at | TIMESTAMPTZ | Nullable |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |

> **PO-PACK-02 policy (18 November 2026):** CV submission is optional at application submission. An application without a supplied CV may be retained and must be identifiable as awaiting CV evidence; it is not eligible for assessment. Before recruiter application assessment, a CV must be supplied and validated. The exact CV/version used by an assessment is retained as provenance and is not silently changed by a later upload. Nullable application CV fields and their all-null/all-present integrity rule are a technical design requiring Technical Lead validation; this policy does not approve a constraint implementation.

Application statuses (canonical conceptual values; physical enforcement remains subject to Technical Lead validation):

- `submitted`
- `under_review`
- `shortlisted`
- `offered`
- `accepted`
- `declined`
- `rejected`
- `withdrawn`
- `cancelled`
- `offer_expired`

`accepted` is the candidate's response to an offer. `hired`, if used, is a distinct downstream employment outcome and is not an application status by default. Legacy `interview`, `closed` and `hired` values require explicit mapping; no equivalence is inferred.

The organisation ID must correspond to the organisation that owns the vacancy.

This relationship must be enforced through application logic and, where practical, composite foreign keys.

When an application includes a submitted CV, that CV version must belong to the candidate who owns the application.

The application must preserve the vacancy version and, when provided, the CV version used at submission.

At most one active application may exist per candidate profile and vacancy. Active states are `submitted`, `under_review`, `shortlisted` and `offered` while awaiting candidate response. Withdrawal-based reapplication and exceptional reconsideration create new application IDs under approved rules. The exact physical unique index/constraint and transaction mechanism remain subject to Technical Lead validation; an unconditional unique constraint across all history must not defeat approved reapplication.

## 11.2 `application_documents`

Stores the documents explicitly submitted or shared for an application.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| application_id | UUID | FK → applications.id |
| cv_version_id | UUID | Nullable FK → cv_versions.id |
| document_type | VARCHAR(40) | Not null |
| original_filename | VARCHAR(255) | Nullable |
| storage_path | TEXT | Nullable |
| mime_type | VARCHAR(100) | Nullable |
| file_size_bytes | BIGINT | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Document types may include:

- `cv`
- `cover_letter`
- `supporting_document`
- `portfolio`

Where a document is an existing CV version, the system should reference that version instead of duplicating its binary file.

Any separately uploaded application document must be stored privately.

The application record and document references must preserve what the candidate actually submitted.

## 11.3 `candidate_sharing_authorisations`

Records explicit candidate authorisation for sharing information outside the standard application workflow, if that capability is enabled.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| candidate_user_id | UUID | FK → users.id |
| organisation_id | UUID | FK → organisations.id |
| cv_version_id | UUID | Nullable FK → cv_versions.id |
| sharing_scope | VARCHAR(40) | Not null |
| purpose | TEXT | Not null |
| authorisation_status | VARCHAR(30) | Not null |
| authorised_at | TIMESTAMPTZ | Nullable |
| expires_at | TIMESTAMPTZ | Nullable |
| revoked_at | TIMESTAMPTZ | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Sharing scopes may include:

- `profile`
- `cv`
- `specific_application`
- `recruitment_opportunity`

Authorisation statuses:

- `pending`
- `active`
- `revoked`
- `expired`

This table is not a substitute for the legal basis and transparency requirements applicable to the processing activity.

For the initial MVP, standard application submission is the primary recruiter access mechanism. General candidate discoverability is not assumed to be enabled.

## 11.4 `candidate_visibility_settings`

Stores candidate-controlled visibility preferences.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | FK → users.id, unique |
| profile_visibility | VARCHAR(30) | Not null, default `private` |
| recruiter_discovery_enabled | BOOLEAN | Not null, default false |
| updated_at | TIMESTAMPTZ | Not null |

The MVP must default to private candidate information.

A visibility setting alone must not grant access to every CV or application document. Access must still be governed by the applicable sharing authorisation and backend policies.

## 11.5 `application_status_history`

Records application status changes.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| application_id | UUID | FK → applications.id |
| previous_status | VARCHAR(30) | Nullable |
| new_status | VARCHAR(30) | Not null |
| changed_by_user_id | UUID | Nullable FK → users.id |
| change_reason | TEXT | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Every recruiter-controlled status change must create a history record.

Candidates must not be able to modify recruiter-controlled status history.

## 11.6 `application_notes`

Stores internal recruiter notes associated with applications.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| application_id | UUID | FK → applications.id |
| organisation_id | UUID | FK → organisations.id |
| created_by_user_id | UUID | FK → users.id |
| note_content | TEXT | Not null |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |
| deleted_at | TIMESTAMPTZ | Nullable |

Notes must remain private to authorised members of the relevant organisation.

They must not automatically become visible to candidates or unrelated organisation members.

# 12. Scoring Configuration and Assessment Domain

## 12.1 `scoring_configurations`

Stores versioned matching and scoring configurations.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| name | VARCHAR(150) | Not null |
| version | INTEGER | Not null |
| technical_weight | NUMERIC(5,2) | Not null |
| experience_weight | NUMERIC(5,2) | Not null |
| education_weight | NUMERIC(5,2) | Not null |
| responsibilities_weight | NUMERIC(5,2) | Not null |
| additional_weight | NUMERIC(5,2) | Not null |
| configuration_metadata | JSONB | Nullable |
| is_active | BOOLEAN | Not null, default false |
| created_at | TIMESTAMPTZ | Not null |

The five category weights must total 100.

Once used by a completed assessment, a scoring configuration must be immutable.

A new configuration version must be created for changes.

## 12.2 `assessments`

Represents one complete CV-to-job assessment.

The same assessment model supports candidate self-assessments and recruiter applicant assessments.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| initiated_by_user_id | UUID | FK → users.id |
| candidate_user_id | UUID | FK → users.id |
| application_id | UUID | Nullable FK → applications.id |
| cv_version_id | UUID | FK → cv_versions.id |
| job_description_version_id | UUID | Nullable FK → job_description_versions.id |
| vacancy_version_id | UUID | Nullable FK → vacancy_versions.id |
| scoring_configuration_id | UUID | FK → scoring_configurations.id |
| assessment_context | VARCHAR(30) | Not null |
| status | VARCHAR(30) | Not null |
| overall_score | NUMERIC(5,2) | Nullable |
| coverage_percentage | NUMERIC(5,2) | Nullable |
| score_band | VARCHAR(40) | Nullable |
| model_provider | VARCHAR(100) | Nullable |
| model_name | VARCHAR(150) | Nullable |
| matching_engine_version | VARCHAR(50) | Not null |
| completed_at | TIMESTAMPTZ | Nullable |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |

Assessment contexts:

- `candidate_self`
- `recruiter_applicant`

Assessment statuses:

- `queued`
- `processing`
- `awaiting_review`
- `completed`
- `failed`
- `cancelled`

A database check constraint must ensure that exactly one of the following is populated:

- `job_description_version_id`
- `vacancy_version_id`

For `recruiter_applicant` assessments:

- `application_id` must be populated.
- `vacancy_version_id` must be populated.
- The application must belong to the assessed candidate.
- The vacancy version must correspond to the application's vacancy.
- The initiating user must have access to the relevant organisation and application.

For `candidate_self` assessments:

- `application_id` must be null.
- `job_description_version_id` must be populated.
- The initiating user must be authorised to assess the candidate's CV.

These rules must be enforced by backend validation and, where practical, database constraints.

## 12.3 `assessment_results`

Stores the final scoring breakdown.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| assessment_id | UUID | FK → assessments.id, unique |
| technical_score | NUMERIC(5,2) | Not null |
| experience_score | NUMERIC(5,2) | Not null |
| education_score | NUMERIC(5,2) | Not null |
| responsibilities_score | NUMERIC(5,2) | Not null |
| additional_score | NUMERIC(5,2) | Not null |
| score_explanation | JSONB | Nullable |
| coverage_explanation | JSONB | Nullable |
| mandatory_gaps | JSONB | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Scores must be calculated by the deterministic matching engine, not generated as arbitrary LLM output.

## 12.4 `requirement_matches`

Stores the result for each job requirement.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| assessment_id | UUID | FK → assessments.id |
| job_requirement_id | UUID | Nullable FK → job_requirements.id |
| vacancy_requirement_id | UUID | Nullable FK → vacancy_requirements.id |
| match_status | VARCHAR(30) | Not null |
| evidence_score | NUMERIC(5,2) | Nullable |
| importance_weight | NUMERIC(5,2) | Not null |
| confidence_score | NUMERIC(5,2) | Nullable |
| explanation | TEXT | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Exactly one of `job_requirement_id` or `vacancy_requirement_id` must be populated.

The selected requirement must belong to the job-description or vacancy version referenced by the assessment.

A unique constraint must prevent duplicate requirement evaluations within the same assessment.

For example:

- Unique `(assessment_id, job_requirement_id)` when `job_requirement_id` is populated.
- Unique `(assessment_id, vacancy_requirement_id)` when `vacancy_requirement_id` is populated.

These may be implemented using PostgreSQL partial unique indexes.

Match statuses:

- `fully_matched`
- `partially_matched`
- `not_evidenced`
- `not_assessable`

The distinction between not evidenced and not assessable must be preserved.

## 12.5 `project_match_results`

Stores the comparison between a project requirement and individual candidate projects.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| requirement_match_id | UUID | FK → requirement_matches.id |
| candidate_project_id | UUID | FK → candidate_projects.id |
| match_classification | VARCHAR(30) | Not null |
| similarity_score | NUMERIC(5,2) | Nullable |
| domain_similarity | NUMERIC(5,2) | Nullable |
| functionality_similarity | NUMERIC(5,2) | Nullable |
| technology_similarity | NUMERIC(5,2) | Nullable |
| responsibility_similarity | NUMERIC(5,2) | Nullable |
| complexity_alignment | NUMERIC(5,2) | Nullable |
| recency_assessment | VARCHAR(30) | Nullable |
| rationale | TEXT | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Match classifications:

- `direct`
- `closely_related`
- `transferable`
- `partial`
- `uncertain`
- `not_relevant`

A project must not be counted more than once in the same project-type comparison for a requirement.

Required unique constraint:

`UNIQUE(requirement_match_id, candidate_project_id)`

Projects used in recruiter assessments must belong to the CV version associated with the assessment.

## 12.6 `requirement_match_evidence`

Links matching results to supporting CV evidence.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| requirement_match_id | UUID | FK → requirement_matches.id |
| project_evidence_id | UUID | Nullable FK → project_evidence.id |
| evidence_description | TEXT | Nullable |
| evidence_strength | VARCHAR(30) | Not null |
| created_at | TIMESTAMPTZ | Not null |

This supports evidence traceability for project, skill and experience comparisons.

Future evidence types may require additional typed relationships.

## 12.7 `recommendations`

Stores candidate-facing recommendations.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| assessment_id | UUID | FK → assessments.id |
| recommendation_type | VARCHAR(40) | Not null |
| title | VARCHAR(255) | Not null |
| description | TEXT | Not null |
| priority | VARCHAR(20) | Not null |
| related_requirement_match_id | UUID | Nullable FK → requirement_matches.id |
| created_at | TIMESTAMPTZ | Not null |

Recommendations must not suggest that a candidate claim experience they do not have.

Recruiter-facing recommendations should be stored separately if the product later introduces recruiter-specific recommendation workflows.

# 13. AI Processing and Governance Domain

## 13.1 `ai_processing_logs`

Records AI processing activity for operational traceability.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| assessment_id | UUID | Nullable FK → assessments.id |
| cv_version_id | UUID | Nullable FK → cv_versions.id |
| job_description_version_id | UUID | Nullable FK → job_description_versions.id |
| vacancy_version_id | UUID | Nullable FK → vacancy_versions.id |
| provider | VARCHAR(100) | Not null |
| model_name | VARCHAR(150) | Not null |
| prompt_version | VARCHAR(50) | Not null |
| operation_type | VARCHAR(50) | Not null |
| processing_status | VARCHAR(30) | Not null |
| input_tokens | INTEGER | Nullable |
| output_tokens | INTEGER | Nullable |
| duration_ms | BIGINT | Nullable |
| error_code | VARCHAR(100) | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Do not store unrestricted raw CV content or unnecessary personal information in operational logs.

## 13.2 `audit_events`

Records important user and system actions.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Nullable FK → users.id |
| organisation_id | UUID | Nullable FK → organisations.id |
| event_type | VARCHAR(100) | Not null |
| entity_type | VARCHAR(100) | Nullable |
| entity_id | UUID | Nullable |
| event_metadata | JSONB | Nullable |
| ip_address | INET | Nullable |
| created_at | TIMESTAMPTZ | Not null |

Examples:

- Account created.
- Email verified.
- Organisation created.
- Organisation membership changed.
- Vacancy created.
- Vacancy published.
- CV uploaded.
- Application submitted.
- Candidate CV accessed.
- Candidate document downloaded.
- Assessment started.
- Assessment completed.
- Applicant shortlisted.
- Application status changed.
- Candidate sharing authorisation revoked.
- Privacy request submitted.

Audit records must be protected from unauthorised modification and must follow a defined retention policy.

## 13.3 `privacy_requests`

Supports user privacy and data lifecycle requests.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | FK → users.id |
| request_type | VARCHAR(40) | Not null |
| request_status | VARCHAR(30) | Not null |
| submitted_at | TIMESTAMPTZ | Not null |
| completed_at | TIMESTAMPTZ | Nullable |
| processing_notes | TEXT | Nullable |

Request types may include:

- `data_access`
- `data_correction`
- `data_deletion`
- `account_deactivation`

Actual retention periods and legal workflows must be established in the privacy policy and operational procedures.

# 14. Relationships and Cardinality

| Parent | Relationship | Child |
|---|---|---|
| users | One-to-one | user_profiles |
| users | One-to-many | cv_documents |
| cv_documents | One-to-many | cv_versions |
| cv_versions | One-to-many | candidate_skills |
| cv_versions | One-to-many | candidate_experience |
| cv_versions | One-to-many | candidate_education |
| cv_versions | One-to-many | candidate_projects |
| candidate_projects | Many-to-many | technologies |
| candidate_projects | One-to-many | project_evidence |
| users | Many-to-many through memberships | organisations |
| organisations | One-to-many | organisation_invitations |
| organisations | One-to-many | vacancies |
| vacancies | One-to-many | vacancy_versions |
| vacancy_versions | One-to-many | vacancy_requirements |
| users | One-to-many | job_descriptions |
| job_descriptions | One-to-many | job_description_versions |
| job_description_versions | One-to-many | job_requirements |
| users | One-to-many | applications |
| vacancies | One-to-many | applications |
| applications | One-to-many | application_documents |
| applications | One-to-many | application_status_history |
| applications | One-to-many | application_notes |
| users | One-to-many | assessments |
| assessments | One-to-one | assessment_results |
| assessments | One-to-many | requirement_matches |
| requirement_matches | One-to-many | project_match_results |
| requirement_matches | One-to-many | requirement_match_evidence |
| assessments | One-to-many | recommendations |

# 15. Organisation Isolation and Access Control

## 15.1 Organisation Ownership

The following resources are organisation-owned:

- Vacancies.
- Vacancy versions.
- Vacancy requirements.
- Applications.
- Application notes.
- Organisation-level reports.
- Recruitment activity.

Each organisation-owned resource must be associated with its owning organisation, directly or through a verifiable parent relationship.

## 15.2 Membership Validation

A recruiter must have an active membership in the organisation before accessing organisation resources.

The backend must verify:

1. The authenticated user.
2. The organisation membership.
3. The membership status.
4. The user's role and permissions.
5. The organisation ownership of the requested resource.

## 15.3 Candidate Data Access

Recruiters may access candidate information only when:

- The candidate has submitted an application to an organisation's vacancy; or
- An explicitly supported and lawful sharing authorisation grants access.

An organisation membership does not automatically grant access to every candidate's private CV.

## 15.4 Tenant Isolation

All organisation-scoped queries must enforce organisation boundaries.

The application must not rely on client-supplied `organisation_id` values as proof of access.

Where appropriate, PostgreSQL row-level security may be considered as an additional defence-in-depth measure. It does not replace Laravel authorisation policies.

## 15.5 Resource Relationship Integrity

The following relationships must be validated:

- An application belongs to the organisation that owns its vacancy.
- A recruiter changing an application status belongs to that organisation.
- An application document belongs to the correct application.
- An assessment initiated by a recruiter is associated with an authorised application.
- A candidate CV version belongs to the candidate who submitted it.
- A vacancy version belongs to the vacancy being assessed.

# 16. Indexing Strategy

Indexes should support the most common application queries.

| Table | Index | Purpose |
|---|---|---|
| users | Unique email | Login and account lookup |
| cv_documents | user_id | User's CV list |
| cv_versions | cv_document_id, version_number | CV version retrieval |
| candidate_projects | cv_version_id | Project extraction and comparison |
| candidate_projects | project_type_id | Project-type filtering |
| project_technologies | candidate_project_id, technology_id | Technology lookup |
| organisations | slug | Organisation lookup |
| organisation_memberships | organisation_id, user_id | Membership lookup |
| organisation_memberships | user_id, membership_status | User's active workspaces |
| organisation_invitations | organisation_id, email | Invitation lookup |
| vacancies | organisation_id, vacancy_status | Recruiter vacancy list |
| vacancies | vacancy_status, published_at | Published vacancy discovery |
| vacancy_versions | vacancy_id, version_number | Vacancy version retrieval |
| vacancy_requirements | vacancy_version_id | Requirement retrieval |
| job_descriptions | user_id | User's saved job descriptions |
| job_requirements | job_description_version_id | Requirement retrieval |
| applications | candidate_user_id, submitted_at | Candidate application history |
| applications | vacancy_id, application_status | Vacancy applicant list |
| applications | organisation_id, application_status | Organisation recruitment views |
| application_status_history | application_id, created_at | Application status history |
| application_notes | application_id, created_at | Recruiter notes |
| assessments | candidate_user_id, created_at | Candidate assessment history |
| assessments | application_id | Recruiter assessment lookup |
| assessments | status, created_at | Processing queues |
| requirement_matches | assessment_id | Assessment breakdown |
| project_match_results | requirement_match_id | Project comparison retrieval |
| audit_events | user_id, created_at | User activity history |
| audit_events | organisation_id, created_at | Organisation activity history |
| ai_processing_logs | assessment_id, created_at | AI processing diagnostics |

Additional indexes should be introduced based on measured query performance.

GIN indexes may be considered for selected JSONB fields when actual query patterns justify them.

JSONB must not become a substitute for relational modelling.

# 17. Data Integrity and Constraints

## 17.1 Numeric Validation

- Scores must be between 0 and 100.
- Confidence scores must be between 0 and 100.
- Similarity values must be between 0 and 100.
- Project counts must be greater than or equal to zero.
- Team size must be positive when provided.
- File sizes must be positive.
- Experience durations must not be negative.
- Scoring category weights must be valid and total 100.

## 17.2 Date Validation

- An end date cannot precede a start date.
- An incomplete project must not automatically be marked completed.
- An active employment record must not require an end date.
- Unknown dates must remain nullable rather than being fabricated.
- An invitation expiry date must be later than its creation date.
- An application deadline must be validated against the vacancy lifecycle.

## 17.3 Assessment Integrity

- A completed assessment must reference valid immutable input versions.
- Every completed assessment must have an assessment result.
- Every assessment must use a valid scoring configuration.
- Requirement matches must belong to the assessment's referenced job-description or vacancy version.
- Project matches must reference projects belonging to the assessment's CV version.
- Historical results must not be silently recalculated when scoring rules change.
- Recruiter assessments must reference a valid application and vacancy version.
- Candidate self-assessments must reference a personal job-description version.

## 17.4 Project-Count Integrity

- A single project must not be counted twice for the same requirement.
- Direct project counts must exclude related and uncertain projects.
- Related project counts must be reported separately.
- Unknown project dates must not be interpreted as recent.
- Duplicate project entries must be reviewed or resolved before final counting.

## 17.5 Application Integrity

- An application must reference an existing vacancy.
- An application must reference the organisation that owns the vacancy.
- The candidate must own the submitted CV version.
- A submitted application must preserve its original vacancy and CV versions.
- Application status changes must be recorded.
- Duplicate applications must be prevented according to the defined policy.
- An application must not be created for a closed or unpublished vacancy.

## 17.6 Organisation Integrity

- An organisation membership must reference an existing user and organisation.
- A user must not have duplicate memberships in the same organisation.
- A recruiter must have an active membership before performing protected organisation operations.
- Revoked membership must prevent further organisation access.
- Organisation-owned data must not be exposed across organisation boundaries.

# 18. Scoring Configuration and Calculation

The database supports the proposed scoring weights:

| Category | Weight |
|---|---:|
| Technical/professional skills | 30% |
| Relevant experience | 25% |
| Education and qualifications | 15% |
| Responsibilities alignment | 20% |
| Additional job-specific criteria | 10% |

Within a requirement category, the proposed importance weights remain:

- Mandatory: 3.
- Preferred: 2.
- Optional: 1.

Requirement evidence values:

- Fully matched: 1.00.
- Partially matched: 0.50.
- Not evidenced: 0.00.
- Not assessable: excluded from the applicable denominator.

The category calculation is:

`Category score = (Sum of evidence scores × requirement weights / Sum of applicable requirement weights) × 100`

The overall score is:

`Overall score = Sum of (category score × category weight)`

Coverage is calculated separately:

`Coverage = Evaluated requirement weight / Total applicable requirement weight × 100`

Project-count coverage is also a separate explanatory metric:

`Direct project-count coverage = Directly evidenced matching projects / Required projects × 100`

Project-count coverage must not automatically replace the relevant-experience category score.

The backend must preserve the scoring configuration and rule version used for every completed assessment.

The same underlying scoring methodology must be used for candidate self-assessment and recruiter applicant assessment.

# 19. Data Lifecycle and Processing

## 19.1 CV Upload

1. User uploads a CV.
2. Backend validates file type, size and security constraints.
3. File is stored in private storage.
4. `cv_documents` and `cv_versions` records are created.
5. Background processing extracts text.
6. Structured information is saved to candidate tables.
7. Extracted information becomes available for review.
8. User can correct or confirm extracted details.

## 19.2 Personal Job Description Processing

1. Candidate submits a job description.
2. Original content is stored.
3. A job-description version is created.
4. Background processing extracts requirements.
5. Requirements are classified and stored.
6. Candidate can review extracted requirements.
7. Confirmed requirements become available for assessment.

## 19.3 Vacancy Creation and Publication

1. Authorised recruiter creates a vacancy.
2. Vacancy is associated with the recruiter's organisation.
3. Original vacancy content is stored.
4. A vacancy version is created.
5. Background processing extracts requirements.
6. Requirements are stored against that vacancy version.
7. Recruiter reviews and confirms requirements.
8. Authorised recruiter publishes the vacancy.
9. The vacancy becomes available for discovery and applications.
10. Subsequent material changes create new vacancy versions.

## 19.4 Candidate Application

1. Candidate views a published vacancy.
2. Candidate selects a CV version.
3. Candidate reviews the information being submitted.
4. Candidate explicitly submits the application.
5. The application and submitted CV version are recorded.
6. Application documents are linked.
7. Application status is set to `submitted`.
8. Application status history is created.
9. The relevant organisation's authorised recruiters can access the application.
10. Candidate receives application confirmation.

The system must not disclose private candidate documents to recruiters before the relevant application or sharing authorisation exists.

## 19.5 Recruiter Applicant Assessment

1. Authorised recruiter opens an application.
2. Backend verifies organisation membership and application access.
3. Recruiter requests an applicant assessment.
4. Assessment references the submitted CV version.
5. Assessment references the vacancy version associated with the application.
6. The applicable scoring configuration is selected.
7. Matching engine evaluates skills, qualifications, experience, projects and responsibilities.
8. AI provides structured interpretations and explanations.
9. Backend validates AI output.
10. Deterministic scoring is calculated.
11. Results and evidence links are persisted.
12. Assessment status changes to completed.
13. Recruiter can review the results and compare applicants for the vacancy.

## 19.6 Candidate Self-Assessment

1. Candidate selects a CV and personal job description.
2. Backend creates an assessment record.
3. Exact input versions and scoring configuration are linked.
4. Matching engine evaluates requirements.
5. AI provides structured interpretations and explanations.
6. Backend validates AI output.
7. Deterministic scoring is calculated.
8. Results and evidence links are persisted.
9. Assessment status changes to completed.
10. Report becomes available to the candidate.

## 19.7 Assessment Immutability

Completed assessment records must be treated as historical snapshots.

If a candidate changes their CV, edits job requirements, an employer updates a vacancy or HireFit introduces a new scoring configuration, a new assessment must be created when reassessment is required.

Historical reports must retain their original input references, matching-engine version and scoring configuration.

# 20. Background Processing

CV parsing, document extraction, AI requests and assessment generation must run asynchronously where appropriate.

Laravel queue infrastructure will support these operations.

The database design must account for:

- Retryable processing.
- Failed jobs.
- Idempotent processing.
- Duplicate request prevention.
- Processing status.
- Error tracking.
- Recovery after service interruption.

Laravel's standard queue and failed-job infrastructure may be used initially.

A separate custom job-management schema is not required for the MVP unless operational requirements justify it.

# 21. Security and Privacy Requirements

- CV files must be stored privately.
- Access must be enforced through authenticated ownership checks and backend policies.
- Organisation membership must be checked before accessing organisation-owned resources.
- Candidate information must only be disclosed through an authorised application or sharing mechanism.
- Database credentials must not be exposed to the frontend.
- Passwords must be securely hashed.
- Sensitive information must not be unnecessarily copied into logs.
- Database connections must use secure configuration.
- Retention and deletion policies must cover uploaded files, extracted records and associated processing data.
- Backups must be protected and subject to retention rules.
- Assessment history must not be accessible to unauthorised users.
- AI providers must only receive information necessary for the processing task, subject to applicable privacy and provider agreements.
- Recruiter access to candidate information must be auditable.
- Revoked organisation membership must prevent subsequent access.
- Application withdrawal must trigger the appropriate access and retention workflow.
- Internal recruiter notes must remain organisation-restricted.

The implementation must be reviewed against POPIA obligations before production deployment.

# 22. Future Extensibility

The dual-sided MVP establishes the core organisation and application architecture.

Future functionality may introduce:

- Candidate discovery with explicit opt-in visibility.
- Advanced organisation membership and permission management.
- Recruitment agency client management.
- Multiple recruiters assigned to individual vacancies.
- Advanced applicant pipeline configuration.
- Interview scheduling.
- Automated recruitment communications.
- External job-board integrations.
- Bulk applicant imports.
- Organisation-level subscription billing.
- Recruiter seat management.
- Advanced recruitment analytics.
- Industry-specific scoring configurations.
- Advanced reporting and business intelligence.

Future functionality must preserve organisation isolation, candidate privacy and human control over recruitment decisions.

# 23. Initial Implementation Priorities

| Priority | Database domain | Implementation stage |
|---|---|---|
| P0 | Users and profiles | MVP foundation |
| P0 | Organisations and memberships | Dual-sided MVP foundation |
| P0 | CV documents and versions | MVP foundation |
| P0 | Candidate skills and experience | MVP foundation |
| P0 | Candidate projects and project evidence | Matching foundation |
| P0 | Personal job descriptions and versions | Candidate matching |
| P0 | Vacancies and vacancy versions | Recruiter foundation |
| P0 | Job and vacancy requirements | Matching foundation |
| P0 | Applications and application documents | Dual-sided MVP |
| P0 | Application status history | Dual-sided MVP |
| P0 | Scoring configurations | Matching foundation |
| P0 | Assessments and results | Matching foundation |
| P0 | Requirement matches and evidence | Matching foundation |
| P0 | Project match results | Matching foundation |
| P0 | Organisation and candidate access controls | Security foundation |
| P1 | Recommendations | Assessment enhancement |
| P1 | AI processing logs | Operational enhancement |
| P1 | Audit events and privacy requests | Governance enhancement |
| P1 | Application notes | Recruiter enhancement |
| P1 | Candidate sharing authorisations | Controlled sharing capability |
| Future | Advanced candidate discovery | Future enhancement |
| Future | Subscription and billing entities | Commercial enhancement |

P0 entities must be designed and migrated before the corresponding workflows are considered implementation-ready.

# 24. Database Acceptance Criteria

The database design is ready for implementation when:

- [ ] All dual-sided MVP entities are defined.
- [ ] Primary and foreign keys are documented.
- [ ] Relationships and cardinalities are validated.
- [ ] Required constraints are defined.
- [ ] Indexes are documented.
- [ ] CV and job-description versioning is supported.
- [ ] Vacancy and vacancy-requirement versioning is supported.
- [ ] Organisation membership and role relationships are supported.
- [ ] Organisation data isolation is enforceable.
- [ ] Candidate project experience is independently represented.
- [ ] Required project counts can be compared against direct evidence.
- [ ] Related project experience remains distinguishable.
- [ ] Evidence provenance is preserved.
- [ ] Candidate applications preserve submitted document versions.
- [ ] Recruiter access to candidate documents is controlled.
- [ ] Application status history is preserved.
- [ ] Historical assessments cannot be silently changed.
- [ ] Recruiter assessments are vacancy-specific.
- [ ] Scoring configuration versions are preserved.
- [ ] Candidate privacy and sharing controls are enforceable.
- [ ] Laravel migrations can implement the schema.
- [ ] Automated database tests cover integrity and relationships.
- [ ] Organisation isolation tests cover cross-tenant access attempts.
- [ ] Application and recruiter authorisation tests cover unauthorised access.

# 25. Open Design Decisions

The following decisions must be resolved before or during implementation.

| Decision | Proposed approach | Status |
|---|---|---|
| Candidate discoverability | Private by default; applications are the primary access mechanism | Proposed |
| Individual employer accounts | Use an organisation workspace for employer activity | Open |
| Recruitment agency model | Organisation type supports recruitment agencies; advanced client management deferred | Proposed |
| Recruiter assignment to vacancies | Organisation-level membership and permissions for MVP; vacancy assignment deferred | Product Owner Approved (DB2-OD-017); permission mechanics require validation |
| Candidate application withdrawal | Terminal candidate withdrawal from approved active states; immediate ordinary recruiter-access revocation; restricted retention remains policy-controlled | Product Owner Approved (DB2-OD-002/-009); Security/Privacy review pending |
| Duplicate applications | At most one active application per candidate profile/vacancy; approved reapplication creates new application IDs | Product Owner Approved (DB2-OD-002/DB3-OD-007); physical enforcement and idempotency require validation |
| Candidate profile sharing | General-purpose outside-application sharing deferred from MVP; application access is separate | Product Owner Approved (DB2-OD-011); future enablement review required |
| CV storage | Reuse private CV version references where possible | Proposed |
| Project evidence editing | Preserve current provenance and assessment snapshots; no immutable edit-history table absent a defined dispute-reconstruction need | Product Owner Approved (DB2-OD-019); technical correction workflow remains |
| Project similarity | Evidence-based similarity thresholds require validation | Open |
| Semantic search | Evaluate PostgreSQL with `pgvector` before selecting an external vector service | Open |
| Subscription billing | Design for future subscription support; billing excluded from MVP | Future |
| Data retention | Establish retention periods and deletion workflows | Requires policy |
| Scoring weights | Initial proposed weights retained pending validation | Requires validation |

These decisions must be reflected in the SRS, user stories, API specification and security requirements before the affected functionality is implemented.

# 26. Implementation Design Notes

The following technical considerations must be resolved during migration design.

## 26.1 Composite Relationship Integrity

Where records contain both a parent resource ID and an organisation ID, the database should prevent inconsistent combinations where practical.

For example, an application must not reference a vacancy belonging to one organisation while claiming ownership by another organisation.

Composite foreign keys or equivalent database constraints should be considered for these relationships.

## 26.2 Assessment Input Consistency

The assessment must not be able to reference a candidate CV version belonging to another candidate.

Similarly, a recruiter assessment must not reference a vacancy version unrelated to the application's vacancy.

These relationships require explicit validation.

## 26.3 Immutable Historical Records

Completed assessments, submitted application snapshots and published vacancy versions must be protected from accidental mutation.

The application should use controlled update operations and, where appropriate, database triggers or restricted database permissions to enforce immutability.

## 26.4 Transaction Boundaries

The following operations should be transactional:

- Application submission and application status-history creation.
- Organisation membership changes.
- Vacancy publication and version activation.
- Assessment result persistence and completion status.
- Candidate application withdrawal and associated status updates.

External AI processing must not be executed inside long-running database transactions.

## 26.5 Deletion and Retention

Soft deletion must not be treated as complete personal-information erasure.

The application must define how deletion requests affect:

- CV files.
- CV versions.
- Extracted candidate information.
- Applications.
- Assessment records.
- AI processing logs.
- Recruiter-accessible copies or references.
- Backups.

Retention obligations and legitimate legal requirements must be considered before deletion workflows are finalised.

---

## 27. Logical-to-Physical Mapping (HF-DB-002 v1.5)

HF-DB-001 remains the logical design. Physical column names, PostgreSQL types, constraints and indexes are specified only in `docs/HF-DB-002 — Physical PostgreSQL Database Schema v1.5.md` (requirements-aligned physical working draft; not final approved). This mapping clarifies names and cardinalities without converting logical entities into a second physical schema. Mappings are conceptual; physical definitions remain subject to Technical Lead validation and Security/Privacy review.

| Logical concept in HF-DB-001 | Physical representation in HF-DB-002 v1.5 | Mapping and retained meaning |
|---|---|---|
| `users` | `users` | One shared account identity; candidate profile and recruiter memberships are separate capabilities. |
| `user_profiles` | `candidate_profiles` | Same candidate-profile concept; physical name differs. |
| `organisations` | `organisations` | One tenant entity; the duplicated organisation heading in §10.3 is a repeated discussion, not another entity. |
| `organisation_memberships` | `organisation_memberships` | Tenant membership; active membership and same-organisation role integrity are required. |
| `organisation_invitations` | `organisation_invitations` | Tenant-scoped invitations. |
| `cv_documents` | `cvs` | Candidate-owned CV identity; one CV has multiple immutable `cv_versions`. |
| `cv_versions` | `cv_versions` | Versioned source document used for evidence and assessment snapshots. |
| `candidate_skills` | `cv_skills` | CV-version evidence-bearing skill records; do not imply a global catalogue. |
| `candidate_experience` | `cv_employment_history` | Employment records tied to source/version provenance. |
| `candidate_education` | `cv_education_history` | Education records tied to source/version provenance. |
| `project_types` | `project_types` | Reference taxonomy used by candidate projects and assessment requirements. Taxonomy governance remains open. |
| `candidate_projects` | `candidate_projects` | Project evidence retains candidate/CV-version context and direct/related evaluation meaning. Name/description are nullable by approved decision DB2-OD-031; workflow validation and assessment eligibility are separate. |
| `technologies` | `technologies` | Project technology catalogue; distinct from any candidate skill catalogue decision. |
| `project_technologies` | `candidate_project_technologies` | Many-to-many project/technology relationship; physical table name is the approved name. |
| `project_evidence` | `cv_evidence` plus unresolved project/evidence association | Logical cardinality is approved as multiple evidence records per project, retaining candidate and CV-version ownership (DB2-OD-030). The v1.5 working physical draft's single source pointer is insufficient by itself; exact physical association and inventory effect remain conditional pending Technical Lead validation. |
| `job_descriptions` | `saved_job_descriptions` | Saved JD identity; candidate self-assessment permits owned or explicitly authorized shared descriptions under DB2-OD-020. Existing authorization path must be investigated; no new physical relation is selected. |
| `job_description_versions` | `job_description_versions` | Immutable source versions. |
| `job_requirements` | `job_description_requirements` | Normalized JD requirements belong to an exact version. |
| `vacancies` | `vacancies` | Organisation-owned vacancy identity. |
| `vacancy_versions` | `vacancy_versions` | Immutable vacancy snapshots and their requirements. |
| `vacancy_requirements` | `vacancy_requirements` | Normalized requirements owned by an exact vacancy version. |
| `applications` | `applications` | Application binds candidate, organisation, vacancy and exact vacancy-version snapshot; CV identity/version is bound when supplied. CV is optional at submission; no-CV applications await evidence and are not assessment-eligible (PO-PACK-02). |
| `application_documents` | Application snapshot references to `cvs`/`cv_versions` | No separate physical table; preserve exact submitted document identity without implying a general document collection. |
| `candidate_sharing_authorisations` | `candidate_sharing_grants` | Scoped, revocable grant; application access remains a separate authorization basis. |
| `candidate_visibility_settings` | Candidate profile visibility attributes, where semantics match | Column-level concept only; visibility policy is not a separate physical entity. Confirm exact semantics before relying on it. |
| `application_status_history` | `application_status_history` | Append-only status history associated with an application. |
| `application_notes` | No physical table in the 46-table working inventory | Recruiter notes are excluded from MVP under DB2-OD-025; do not infer or add a physical entity. |
| `scoring_configurations` | `scoring_configurations` + `scoring_configuration_versions` | One configuration has immutable versions; each assessment must retain the exact version used. |
| `ai_processing_logs` | `ai_processing_jobs` | Processing lifecycle metadata, not unrestricted prompt/content logging. |
| `audit_events` | `audit_logs` | Security/sensitive-operation history with restricted runtime mutation. |
| `privacy_requests` | `privacy_requests` | Privacy request workflow entity. |
| Processing activity governance | `processing_activity_records` | Physical governance record; no direct HF-DB-001 entity heading. Preserve that it does not itself prove lawful processing. |
| Retention action tracking | `retention_records` | Physical operational record with polymorphic reference limitation; retention rules/periods remain external decisions. |
| Notifications | `notifications` | Physical user notification record; no direct HF-DB-001 entity heading. |
| Authentication support | `sessions`, `password_reset_tokens`, `email_verification_tokens`, `user_mfa_methods`, `user_recovery_codes` | Supporting physical entities; authentication policy remains governed by HF-SEC-001/API and open decisions. |

No one-to-one mapping is asserted for concepts marked composite, column-level, deferred or open. The mapping does not authorize new physical tables or settle product decisions.

**Document Control**

| Field | Value |
|---|---|
| Document | Database Design Specification |
| Document ID | HF-DB-001 |
| Version | 2.4 |
| Status | Requirements-Aligned Logical Working Draft — Technical Lead Follow-up, Security/Privacy Review and QA Pending |
| Owner | HireFit Product Owner |
| Database | PostgreSQL 18 |
| Backend | Laravel 13 / PHP 8.5 |
| Related Physical Schema | HF-DB-002 v1.5 — Requirements-Aligned Physical Working Draft; not approved |
| Next Review | Before database migration implementation |

**End of inherited HF-DB-001 v2.1 body; subsequent controlled addenda follow.**

## 28. Phase 7B controlled reconciliation addendum

**Revision:** v2.2, 16 November 2026. This addendum reconciles the logical requirements with Product Owner decisions recorded in Phases 5A, 5C, 6A and 6B and the approved Phase 7A-R plan. It does not approve physical implementation, ERD, migrations or Security/Privacy controls. Where earlier wording conflicts with this addendum, this addendum states the governing logical requirement; unresolved physical choices remain open.

### 28.1 Application lifecycle and submission

The approved application states and transitions are defined in the Phase 6A/6B Product Owner records. Active applications are `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` and `OFFERED` while awaiting candidate response. At most one active application may exist for a candidate profile and vacancy. `WITHDRAWN`, `REJECTED`, `ACCEPTED`, `DECLINED`, `CANCELLED` and `OFFER_EXPIRED` are terminal; no ordinary transition out is permitted. `ACCEPTED` means the candidate accepted an offer. `HIRED`, if used, is a separate downstream recruitment/employment outcome, not a synonym or automatic application transition. Legacy `INTERVIEW`, `CLOSED` and `HIRED` values require explicit migration/API mapping; no equivalence is inferred.

Approved ordinary edges are `SUBMITTED → UNDER_REVIEW`; `UNDER_REVIEW → SHORTLISTED` or `REJECTED`; `SHORTLISTED → UNDER_REVIEW` (reason recorded), `OFFERED` or `REJECTED`; and `OFFERED → ACCEPTED`, `DECLINED`, `REJECTED` or `OFFER_EXPIRED`. Candidate withdrawal is separately permitted from the four active states before acceptance. Authorized organization cancellation is separately permitted only from those same four states. No additional edge is implied.

Withdrawal is candidate-initiated and terminal from `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` or `OFFERED` before acceptance, with confirmation, actor/time and organization notice. Organization cancellation is terminal only from those same four source states, by an authorized organization administrator or recruitment manager for an exceptional reason, with actor/time/prior state and appropriate notice. Rejected applications remain terminal. Exceptional reconsideration creates a new linked application ID with reason, authorizer and timestamp; the original remains unchanged, normal vacancy/eligibility checks apply, and original access is not restored. Ordinary post-withdrawal reapplication also creates a new independent ID/history while the vacancy accepts applications. Vacancy reopening does not reactivate historical applications; closure alone does not revoke access to applications still under active review.

An application submission preserves the exact candidate and vacancy/version context and, when supplied, its CV identity/version. CV is optional at submission. An application without CV remains identifiable as awaiting CV evidence and is not assessment-eligible. A recruiter application assessment may begin only after a CV is supplied and validated, and all other assessment prerequisites are met. The exact assessment CV version remains immutable provenance if the candidate later uploads another version. Concurrent submissions must be prevented transactionally. Retries are idempotent and must reauthorize before replaying an existing response. Duplicate historical rows must be profiled and remediated before uniqueness enforcement. These are logical requirements; the unique-index and durable replay mechanisms remain technical design choices.

### 28.2 Persistent drafts

Persistent application drafts are an MVP pre-submission concept separate from submitted applications. They are candidate-private, editable and deletable by the candidate; inaccessible to recruiters; create no recruiter-access or assessment record; do not block valid submission or consume active-application uniqueness. Submission runs normal validation and eligibility checks and creates the immutable submission snapshot. Expiry is configurable; no duration is approved. No physical table or storage structure is selected, and `DRAFT` is not added to the submitted-application status set by implication.

### 28.3 Project information and evidence

Project name and description may be NULL. Application validation depends on workflow; incomplete extracted project records may be retained but are not automatically assessment-eligible. Explicit completeness/evidence rules govern eligibility. Missing values must not be fabricated or treated as proof of absent experience.

A project may have multiple evidence records through a relational association preserving candidate ownership and the relevant CV version. This states the approved logical cardinality only. The exact physical association, key structure, evidence reuse/uniqueness rules and indexes remain subject to Technical Lead validation. The current 46-table physical inventory is unchanged; a 47th table is conditional on a separately approved final design and inventory change.

### 28.4 Assessment, access and feature scope

Candidates may view only the approved controlled summary for their own application assessment, including the approved score/category information, evidence coverage, explanations, missing/uncertain evidence and source/version context. Internal deliberations, other candidates' data and security/investigation signals are excluded. Formal challenges are version-bound and auditable; reviewers may uphold, correct facts or request a new assessment; prior completed versions remain preserved, candidate receives outcome/explanation, and challenge does not automatically change application status. The candidate projection and recruiter representation remain separate; exact API fields await Technical Lead and Security/Privacy review.

One application access-lifecycle policy governs withdrawal, rejection, cancellation and retained records. Withdrawal immediately revokes ordinary recruiter access. On final rejection, ordinary recruiter access to the assessment and supporting evidence ends, including viewing and downloading through recruitment workflows (PO-PACK-01; HF-US-001 v2.1 US-050). Exceptional audit/legal access requires separate authorization and is not ordinary recruiter access. Candidate access to their own permitted summary follows the separate approved policy. Vacancy closure alone does not revoke access to active-review applications. Rejection does not itself delete records or set retention/legal-hold periods; retained records cannot be reused for another recruitment assessment and any authorized access must be purpose-bound and audited. Re-evaluate reads, downloads/issued links, caches/temporary storage and queued work. Security/Privacy review and Technical Lead enforcement validation remain pending.

MVP recruiter notes are excluded (DB2-OD-025); general-purpose outside-application sharing is deferred (DB2-OD-011). Application-scoped recruiter access is separate from candidate sharing grants. Candidate self-assessment is allowed only against an owned or explicitly authorized shared JD (DB2-OD-020); the physical authorization path remains to be investigated and is not presumed to be a CV-sharing grant. Organization-level membership/permissions govern MVP; vacancy assignment is deferred (DB2-OD-017). Organization membership alone does not authorize unrestricted candidate-data access.

### 28.5 Traceability and approval boundary

Product Owner approval, Technical Lead review, Security/Privacy review, specification reconciliation, ERD approval and implementation authorization are separate gates. Approved PO decisions supersede stale “open” PO status text, but technical and Security/Privacy questions remain open. No physical column, table, relationship, index, constraint, status implementation or migration is approved by this logical addendum.

### 28.6 Requirements baseline and schema alignment — v2.4

This logical design is reconciled to Product Owner-approved HF-SRS-001 v2.1 and HF-US-001 v2.2. PO-PACK-01/02 are recorded in the controlled SRS/User Stories revisions dated 17/18 November 2026. The logical requirements include: CV is optional at submission, but a supplied and validated CV is required before recruiter application assessment; exact assessment CV provenance is immutable (PO-PACK-02); organisation creation/initial ownership remains unsettled because SRS FR-082 and US-035 conflict (PO-PACK-07); FR-138 and US-056 conflict on comparison priority/acceptance (PO-PACK-03); ordinary recruiter review and assessment/evidence view/download end after final rejection, with exceptional audit/legal access separately authorized (PO-PACK-01); multiple project evidence records per project and nullable project name/description are approved (DB2-OD-030/-031).

This logical specification does not select nullable application CV key semantics, physical project-evidence association, organisation role/initial membership model, comparison persistence, rejection-access enforcement mechanism, draft/challenge/offer/reconsideration persistence, notification-preference storage or RLS policies. Such choices remain conditional and are tracked in HF-DB-002 v1.5, HF-DB-MAP-001 v2.0 and the Product Owner/technical decision registers. Current logical rules must not be read as physical schema or implementation approval.

**Revision:** HF-DB-001 v2.4, 17 November 2026. Corrected the physical-schema reference to HF-DB-002 v1.5, removed repeated mapping rows, clarified when CV context applies, and recorded approved-source conflicts and conditional implementation boundaries. No approved SRS/User Story content was changed. Technical Lead, Security/Privacy and QA reviews remain pending; ERD and implementation are not approved.

**End of Document — HF-DB-001 v2.4**
