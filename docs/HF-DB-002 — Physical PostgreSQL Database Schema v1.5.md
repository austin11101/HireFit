# HF-DB-002 — Physical PostgreSQL Database Schema

| Document Information | Details |
|---|---|
| Document ID | HF-DB-002 |
| Document Title | Physical PostgreSQL Database Schema |
| Version | 1.5 |
| Status | Requirements-Aligned Physical Working Draft — Phase 7B TL Follow-up Approved; Later Physical Review, Security/Privacy and QA Pending |
| Product | HireFit — AI-Powered CV and Job Matching Platform |
| Database Engine | PostgreSQL 18 |
| Backend Framework | Laravel |
| Scope | Dual-sided MVP — Job Seekers and Recruiters |
| Prepared Date | 13 November 2026 |
| Last Revised | 18 November 2026 |
| Authoritative requirements | HF-SRS-001 v2.1 and HF-US-001 v2.2, Product Owner approved 18 November 2026 |
| Related Documents | HF-SRS-001 v2.1, HF-US-001 v2.2, HF-DB-001 v2.4, HF-DB-MAP-001 v2.0, HF-DB-003 v1.4, HF-DB-004 v1.3, HF-API-001 v2.3, HF-ARCH-001 v2.3, HF-SEC-001, HF-ME-001 |
| Approval | Pending |

---

# 1. Purpose

This document defines the proposed physical PostgreSQL database schema for HireFit.

It translates the logical data model and approved product requirements into a physical relational design, including:

- Database tables and columns.
- PostgreSQL data types.
- Primary and foreign keys.
- Unique, check and exclusion constraints where applicable.
- Composite relationships.
- Indexing requirements.
- Data ownership and provenance.
- Versioning and immutable records.
- Organisation tenant isolation.
- Candidate privacy and sharing.
- Assessment and scoring persistence.
- Database security and operational requirements.

The schema supports both primary user groups:

1. Job seekers who manage their profiles, CVs, experience and assessments.
2. Recruiters and employers who manage organisation workspaces, vacancies, applications and candidate assessments.

The design must preserve the integrity of candidate experience, submitted application snapshots and historical assessment results.

# 2. Scope

## 2.1 Included

The MVP physical schema includes:

- User identity and authentication.
- Candidate profiles.
- Organisation workspaces and membership.
- Role-based permissions.
- CV management and versioning.
- Structured CV experience.
- CV extraction and evidence.
- Project classification and technologies.
- Saved job descriptions and versions.
- Job description requirements.
- Organisation vacancies and versions.
- Vacancy requirements.
- Applications and status history.
- Candidate sharing grants.
- Candidate and recruiter assessments.
- Assessment requirements and evidence.
- Project evaluations.
- Versioned scoring configurations.
- Assessment results.
- Privacy and retention records.
- AI processing jobs.
- Notifications and audit logs.

## 2.2 Excluded from the current MVP schema

The following tables are deliberately deferred:

| Proposed table | Decision |
|---|---|
| `application_notes` | Deferred |
| `recommendations` | Deferred |
| `application_documents` | Deferred |

Application-specific CV submission context is represented through the application's submitted CV and exact CV version references. Under the Product Owner decision recorded 18 November 2026, CV is optional at submission; both references may be NULL while awaiting evidence, but recruiter assessment is prohibited until a supplied CV is validated and associated. Additional application-specific documents may be introduced through a future approved schema change.

# 3. Design principles

## 3.1 Relational integrity

PostgreSQL constraints must enforce relationships wherever they can be expressed reliably at database level.

Application-level validation is not a substitute for primary keys, foreign keys, unique constraints and check constraints.

## 3.2 UUID identifiers

All application-owned primary keys use PostgreSQL `UUID`.

The proposed default is:

```sql
DEFAULT gen_random_uuid()
```

The final UUID generation strategy remains subject to confirmation during migration planning.

## 3.3 Timestamp conventions

Use:

- `TIMESTAMPTZ` for timestamps representing actual points in time.
- `DATE` for calendar dates without a time component.
- `TIME` only where a time-of-day value is required independently of a date.

Persist timestamps in UTC through the application/database connection conventions. Present timestamps in the user's applicable timezone at the application layer.

## 3.4 Monetary values

Use `NUMERIC`, not floating-point types, for monetary values.

The currency must be represented explicitly using an appropriate currency code, initially supporting the South African market.

## 3.5 Boolean values

Use PostgreSQL `BOOLEAN` for true/false attributes.

## 3.6 JSONB usage

Use `JSONB` only for flexible structures that do not require independent relational identity or frequent relational joins.

Appropriate examples include:

- Extraction metadata.
- Original AI provider response metadata, subject to minimisation.
- Frozen scoring parameters.
- Flexible requirement attributes.
- Assessment explanation metadata.

Do not use JSONB to replace normalised relationships for candidate projects, technologies, requirements, applications, evidence or organisation membership.

## 3.7 Soft deletion

Soft deletion must not be applied indiscriminately.

Where records have legal, historical, audit or assessment significance, lifecycle status, revocation, retention and disposal rules should be used instead of silently deleting historical records.

# 4. Database conventions

| Element | Convention |
|---|---|
| Table names | Lowercase snake_case, plural |
| Column names | Lowercase snake_case |
| Primary key | `id UUID` |
| Foreign keys | Descriptive `<entity>_id` |
| Created timestamp | `created_at TIMESTAMPTZ` |
| Updated timestamp | `updated_at TIMESTAMPTZ` |
| Optional deletion timestamp | `deleted_at TIMESTAMPTZ`, only where justified |
| Boolean columns | `BOOLEAN` |
| Currency | `NUMERIC(14,2)` with currency code |
| Percentage scores | `NUMERIC(5,2)` or documented bounded numeric precision |
| Confidence and normalised relevance | `NUMERIC(6,5)` or equivalent documented precision |
| Structured flexible attributes | `JSONB` |
| File hashes | `BYTEA` or canonical hexadecimal text representation |

All tables must have explicitly documented nullability, defaults, primary keys and foreign-key deletion behaviour. Unless explicitly stated otherwise, `created_at` defaults to `CURRENT_TIMESTAMP`, `updated_at` is maintained by Laravel, booleans and counters use the defaults documented per table, and foreign keys use `ON DELETE NO ACTION`. Do not add cascade deletion to historical, assessment, application, sharing or audit records. Any intentional deviation must be stated beside the relevant relationship and tested in migrations.

All primary-key, foreign-key, unique, check and exclusion constraints must be explicitly named; do not rely on PostgreSQL-generated constraint names. Use:

```text
pk_<table>
fk_<table>_<relationship_or_columns>
uq_<table>_<columns>
ck_<table>_<rule>
```

Constraint names must be unique within their schema and no longer than PostgreSQL's 63-byte identifier limit. Abbreviate long table, relationship or column names consistently to remain within the limit. Primary-key constraints use `pk_<table>` even when the primary key is a single `id` column.

Email values stored in identity and token tables must be canonicalised as lowercase with surrounding whitespace trimmed. Enforce this with `CHECK (email = lower(btrim(email)))`; the application must apply the same canonicalisation before insertion or lookup.

Defaults:

- UUID generation remains subject to DB2-OD-001; migrations must not assume a database UUID default until that decision is approved.
- `created_at` defaults to `CURRENT_TIMESTAMP` in PostgreSQL. Laravel may provide an explicit timestamp for imports and deterministic tests.
- `updated_at` has no database default and is maintained by Laravel on insert and update.
- Boolean and counter defaults are specified in the table constraints; no other implicit application defaults are permitted.
- Status values have no default unless the relevant table definition explicitly states one.

# 5. Final table inventory

The proposed schema contains exactly 46 physical tables, matching the approved inventory for this documentation programme. The table-by-table inventory is reconciled in this document. The reported 35 canonical / 11 addition split has not been substantiated by an authoritative table-classification record in the reviewed repository. It remains unverified and is not an approval basis. Do not add, remove or rename tables without an approved change. See Section 29 and the Phase 1 inventory reconciliation artefact.

## 5.1 Identity and authentication

1. `users`
2. `sessions`
3. `password_reset_tokens`
4. `email_verification_tokens`
5. `user_mfa_methods`
6. `user_recovery_codes`

## 5.2 Candidate profile and structured experience

7. `candidate_profiles`
8. `cv_skills`
9. `cv_employment_history`
10. `cv_education_history`
11. `candidate_projects`
12. `project_types`

## 5.3 Organisation and permissions

13. `organisations`
14. `permissions`
15. `organisation_roles`
16. `role_permissions`
17. `organisation_memberships`
18. `organisation_invitations`

## 5.4 CV management and evidence

19. `cvs`
20. `cv_versions`
21. `cv_extractions`
22. `cv_evidence`

## 5.5 Project technology catalogue

23. `technologies`
24. `candidate_project_technologies`

## 5.6 Saved job descriptions

25. `saved_job_descriptions`
26. `job_description_versions`
27. `job_description_requirements`

## 5.7 Vacancies

28. `vacancies`
29. `vacancy_versions`
30. `vacancy_requirements`

## 5.8 Applications

31. `applications`
32. `application_status_history`

## 5.9 Candidate sharing

33. `candidate_sharing_grants`

## 5.10 Assessments and matching

34. `assessments`
35. `assessment_requirements`
36. `assessment_evidence`
37. `project_evaluations`
38. `assessment_results`

## 5.11 Scoring configuration

39. `scoring_configurations`
40. `scoring_configuration_versions`

## 5.12 Privacy and compliance

41. `privacy_requests`
42. `processing_activity_records`
43. `retention_records`

## 5.13 Operational infrastructure

44. `ai_processing_jobs`
45. `notifications`
46. `audit_logs`

# 6. Identity and authentication tables

## 6.1 users

Purpose: Central account identity for candidates and organisation users. Primary key: `CONSTRAINT pk_users PRIMARY KEY (id)`.

| Column | PostgreSQL type | Null | Description |
|---|---|---|---|
| id | UUID | No | Primary key |
| email | VARCHAR(254) | No | Normalised email address |
| email_verified_at | TIMESTAMPTZ | Yes | Email verification timestamp |
| password | VARCHAR(255) | No | Password hash |
| account_status | VARCHAR(30) | No | Account lifecycle status |
| last_login_at | TIMESTAMPTZ | Yes | Last successful login |
| created_at | TIMESTAMPTZ | No | Creation timestamp |
| updated_at | TIMESTAMPTZ | No | Last update timestamp |

Constraints:

- Primary key `pk_users` on `id`.
- Unique index on normalised email.
- Check constraint requires `email = lower(btrim(email))`.
- Account status must be one of the approved lifecycle values.
- Passwords must contain secure password hashes only.
- Plaintext passwords must never be stored.

The account lifecycle values must be finalised consistently with the authentication specification.

## 6.2 sessions

Purpose: Store authenticated session records. Primary key: `CONSTRAINT pk_sessions PRIMARY KEY (id)`; the `VARCHAR(255)` identifier is the documented Laravel session-table exception to the UUID convention.

| Column | Type | Null | Description |
|---|---|---|---|
| id | VARCHAR(255) | No | Session identifier |
| user_id | UUID | Yes | Associated user |
| ip_address | INET | Yes | Session IP address |
| user_agent | TEXT | Yes | Client user agent |
| payload | TEXT | No | Session payload |
| last_activity | INTEGER | No | Last activity timestamp |

Constraints:

- Primary key `pk_sessions` on `id`.
- Foreign key `user_id` references `users(id)`.
- Index on `user_id`.
- Index on `last_activity`.

Session storage must follow the selected Laravel session driver and security configuration.

## 6.3 password_reset_tokens

Purpose: Password reset verification. Primary key: `CONSTRAINT pk_password_reset_tokens PRIMARY KEY (email)`, allowing one active reset verifier per canonical email.

| Column | Type | Null |
|---|---|---|
| email | VARCHAR(254) | No |
| token_hash | VARCHAR(255) | No |
| created_at | TIMESTAMPTZ | Yes |

Constraints:

- New reset requests replace the existing row for that canonical email.
- Check constraint `ck_password_reset_tokens_email_canonical`: `CHECK (email = lower(btrim(email)))`.
- Store only a secure, non-reversible token verifier in `token_hash`.
- A token expires when `created_at` is older than the configured Laravel password-reset lifetime and is invalidated on successful use or replacement by a new reset request.
- The custom Laravel password-reset repository maps `token_hash` to the framework's token-verifier contract; raw tokens are never persisted.

## 6.4 email_verification_tokens

Purpose: Verify account email ownership. Primary key: `CONSTRAINT pk_email_verification_tokens PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| user_id | UUID | No |
| token_hash | VARCHAR(255) | No |
| expires_at | TIMESTAMPTZ | No |
| consumed_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Primary key `pk_email_verification_tokens` on `id`.
- Foreign key to `users(id)`.
- Unique token hash.
- Expiration must be later than creation.
- Consumed tokens cannot be reused.

## 6.5 user_mfa_methods

Purpose: Registered multi-factor authentication methods. Primary key: `CONSTRAINT pk_user_mfa_methods PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| user_id | UUID | No |
| method_type | VARCHAR(30) | No |
| secret_encrypted | TEXT | Yes |
| credential_id | TEXT | Yes |
| public_key | TEXT | Yes |
| enabled_at | TIMESTAMPTZ | Yes |
| last_used_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `users(id)`.
- `method_type` is restricted to `totp` or `webauthn`.
- Named constraint `ck_user_mfa_methods_method_fields` enforces method-specific field combinations:

```sql
CHECK (
    (method_type = 'totp'
     AND secret_encrypted IS NOT NULL
     AND credential_id IS NULL
     AND public_key IS NULL)
    OR
    (method_type = 'webauthn'
     AND secret_encrypted IS NULL
     AND credential_id IS NOT NULL
     AND public_key IS NOT NULL)
)
```
- Sensitive MFA secrets encrypted.
- Partial unique index on `credential_id` where it is not NULL prevents reuse of a WebAuthn credential.

## 6.6 user_recovery_codes

Purpose: Store one-time recovery codes. Primary key: `CONSTRAINT pk_user_recovery_codes PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| user_id | UUID | No |
| code_hash | VARCHAR(255) | No |
| used_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `users(id)`.
- Unique code hash.
- Recovery codes are single-use.
- Raw recovery codes must not be stored.

# 7. Candidate profile and experience tables

## 7.1 candidate_profiles

Purpose: Candidate-specific profile information. Primary key: `CONSTRAINT pk_candidate_profiles PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| user_id | UUID | No |
| first_name | VARCHAR(100) | No |
| last_name | VARCHAR(100) | No |
| phone_number | VARCHAR(30) | Yes |
| professional_title | VARCHAR(180) | Yes |
| location | VARCHAR(255) | Yes |
| professional_summary | TEXT | Yes |
| profile_visibility | VARCHAR(30) | No |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Primary key `pk_candidate_profiles` on `id`.
- Unique `user_id`.
- Foreign key to `users(id)`.
- Visibility restricted to approved values.
- `profile_visibility` defaults to `private`.
- Candidate profiles are private by default.

## 7.2 cv_skills

Purpose: Structured skills associated with an exact CV version. Primary key: `CONSTRAINT pk_cv_skills PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| cv_version_id | UUID | No |
| skill_name | VARCHAR(180) | No |
| skill_category | VARCHAR(100) | Yes |
| proficiency_level | VARCHAR(50) | Yes |
| years_experience | NUMERIC(5,2) | Yes |
| source_type | VARCHAR(30) | No |
| source_evidence_id | UUID | Yes |
| candidate_edited_at | TIMESTAMPTZ | Yes |
| confidence_score | NUMERIC(6,5) | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `cv_versions(id)`.
- Composite foreign key `(source_evidence_id, cv_version_id)` to `cv_evidence(id, cv_version_id)`.
- `source_type` is `NOT NULL` and a CHECK constraint restricts it to `extracted`, `candidate_entered` or `candidate_edited`.
- CHECK constraint requires `source_evidence_id` for `extracted` records and requires it to be NULL for `candidate_entered` records. For `candidate_edited`, retain the source evidence when editing an extracted record; it remains NULL when editing a candidate-entered record.
- CHECK constraint requires `candidate_edited_at` if and only if `source_type = 'candidate_edited'`.
- Confidence score between 0 and 1.
- Years of experience cannot be negative.
- Index on `(cv_version_id, skill_name)`.

The skill catalogue remains a future normalisation decision. The MVP stores the skill name in a structured record rather than creating an unapproved global skills catalogue.

## 7.3 cv_employment_history

Purpose: Structured employment history linked to a specific CV version. Primary key: `CONSTRAINT pk_cv_employment_history PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| cv_version_id | UUID | No |
| employer_name | VARCHAR(255) | No |
| job_title | VARCHAR(180) | No |
| employment_type | VARCHAR(50) | Yes |
| location | VARCHAR(255) | Yes |
| description | TEXT | Yes |
| start_date | DATE | Yes |
| end_date | DATE | Yes |
| is_current | BOOLEAN | No |
| source_type | VARCHAR(30) | No |
| source_evidence_id | UUID | Yes |
| candidate_edited_at | TIMESTAMPTZ | Yes |
| confidence_score | NUMERIC(6,5) | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `cv_versions(id)`.
- Composite foreign key `(source_evidence_id, cv_version_id)` to `cv_evidence(id, cv_version_id)`.
- `source_type` is `NOT NULL` and a CHECK constraint restricts it to `extracted`, `candidate_entered` or `candidate_edited`.
- CHECK constraint requires `source_evidence_id` for `extracted` records and requires it to be NULL for `candidate_entered` records. For `candidate_edited`, retain the source evidence when editing an extracted record; it remains NULL when editing a candidate-entered record.
- CHECK constraint requires `candidate_edited_at` if and only if `source_type = 'candidate_edited'`.
- End date cannot precede start date.
- `is_current` defaults to `FALSE`; named constraint `ck_cv_employment_history_current_end_date` is `CHECK (NOT is_current OR end_date IS NULL)`.
- Confidence score between 0 and 1.
- Current employment must not have a contradictory end date.

## 7.4 cv_education_history

Purpose: Structured education and qualification records. Primary key: `CONSTRAINT pk_cv_education_history PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| cv_version_id | UUID | No |
| institution_name | VARCHAR(255) | No |
| qualification_name | VARCHAR(255) | No |
| qualification_level | VARCHAR(100) | Yes |
| field_of_study | VARCHAR(180) | Yes |
| start_date | DATE | Yes |
| completion_date | DATE | Yes |
| result | VARCHAR(100) | Yes |
| description | TEXT | Yes |
| source_type | VARCHAR(30) | No |
| source_evidence_id | UUID | Yes |
| candidate_edited_at | TIMESTAMPTZ | Yes |
| confidence_score | NUMERIC(6,5) | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `cv_versions(id)`.
- Composite foreign key `(source_evidence_id, cv_version_id)` to `cv_evidence(id, cv_version_id)`.
- `source_type` is `NOT NULL` and a CHECK constraint restricts it to `extracted`, `candidate_entered` or `candidate_edited`.
- CHECK constraint requires `source_evidence_id` for `extracted` records and requires it to be NULL for `candidate_entered` records. For `candidate_edited`, retain the source evidence when editing an extracted record; it remains NULL when editing a candidate-entered record.
- CHECK constraint requires `candidate_edited_at` if and only if `source_type = 'candidate_edited'`.
- Completion date cannot precede start date.
- Confidence score between 0 and 1.

## 7.5 project_types

Purpose: Controlled classification of candidate project experience and required project types. Primary key: `CONSTRAINT pk_project_types PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| name | VARCHAR(150) | No |
| slug | VARCHAR(180) | No |
| description | TEXT | Yes |
| parent_project_type_id | UUID | Yes |
| is_active | BOOLEAN | No |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Unique slug.
- `is_active` defaults to `TRUE`.
- Optional self-referencing foreign key to `project_types(id)`.
- Prevent circular parent relationships through application validation or an appropriate controlled mechanism.
- Inactive classifications remain available for historical records.

## 7.6 candidate_projects

Purpose: Structured candidate project experience. Primary key: `CONSTRAINT pk_candidate_projects PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| cv_version_id | UUID | No |
| project_type_id | UUID | Yes |
| project_name | VARCHAR(255) | Yes (nullable) |
| project_description | TEXT | Yes (nullable) |
| candidate_role | VARCHAR(180) | Yes |
| contribution_description | TEXT | Yes |
| complexity_level | VARCHAR(50) | Yes |
| project_start_date | DATE | Yes |
| project_end_date | DATE | Yes |
| is_ongoing | BOOLEAN | No |
| source_type | VARCHAR(30) | No |
| source_evidence_id | UUID | Yes |
| candidate_edited_at | TIMESTAMPTZ | Yes |
| confidence_score | NUMERIC(6,5) | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `cv_versions(id)`.
- Composite foreign key `(source_evidence_id, cv_version_id)` to `cv_evidence(id, cv_version_id)`.
- `source_type` is `NOT NULL` and a CHECK constraint restricts it to `extracted`, `candidate_entered` or `candidate_edited`.
- CHECK constraint requires `source_evidence_id` for `extracted` records and requires it to be NULL for `candidate_entered` records. For `candidate_edited`, retain the source evidence when editing an extracted record; it remains NULL when editing a candidate-entered record.
- CHECK constraint requires `candidate_edited_at` if and only if `source_type = 'candidate_edited'`.
- Foreign key to `project_types(id)`.
- Unique `(id, cv_version_id)` for composite assessment provenance.
- End date cannot precede start date.
- `is_ongoing` defaults to `FALSE`; named constraint `ck_candidate_projects_ongoing_end_date` is `CHECK (NOT is_ongoing OR project_end_date IS NULL)`.
- Confidence score between 0 and 1.
- Index on `(cv_version_id, project_type_id)`.

A candidate project is evidence of experience, not automatic proof that the candidate performed every technology or responsibility mentioned in its description.

The former v1.2 one-primary-evidence limit is superseded by the approved multiple-evidence-per-project requirement. `source_evidence_id` in this draft is not sufficient to represent that cardinality by itself. The physical association structure remains unresolved and must be selected through Technical Lead review; no additional table or alternative physical structure is approved here. The 46-table inventory remains unchanged pending separate approval.

The four structured experience tables (`cv_skills`, `cv_employment_history`, `cv_education_history` and `candidate_projects`) must each implement these explicitly named PostgreSQL checks, substituting the table name in each constraint name:

```sql
source_type VARCHAR(30) NOT NULL,
CONSTRAINT ck_<table>_source_type
    CHECK (source_type IN ('extracted', 'candidate_entered', 'candidate_edited')),
CONSTRAINT ck_<table>_source_evidence
    CHECK (
        (source_type = 'extracted' AND source_evidence_id IS NOT NULL)
        OR (source_type = 'candidate_entered' AND source_evidence_id IS NULL)
        OR source_type = 'candidate_edited'
    ),
CONSTRAINT ck_<table>_candidate_edited_at
    CHECK (
        (source_type = 'candidate_edited') = (candidate_edited_at IS NOT NULL)
    )
```

For `candidate_edited`, preserve `source_evidence_id` when the original record was extracted; leave it NULL when the original record was candidate-entered. These fields retain original provenance while distinguishing the edited current values.

# 8. Organisation and permission tables

## 8.1 organisations

Purpose: Organisation workspaces. Primary key: `CONSTRAINT pk_organisations PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| name | VARCHAR(255) | No |
| legal_name | VARCHAR(255) | Yes |
| registration_number | VARCHAR(100) | Yes |
| organisation_type | VARCHAR(50) | No |
| industry | VARCHAR(150) | Yes |
| website | VARCHAR(255) | Yes |
| contact_email | VARCHAR(254) | Yes |
| contact_phone | VARCHAR(30) | Yes |
| country_code | CHAR(2) | No |
| organisation_status | VARCHAR(30) | No |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Primary key `pk_organisations` on `id`.
- Organisation status restricted to approved lifecycle values.
- Country code must follow the selected country-code convention.
- Registration-number uniqueness policy remains subject to jurisdiction and organisation-type requirements.

## 8.2 permissions

Purpose: Central permission catalogue. Primary key: `CONSTRAINT pk_permissions PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| name | VARCHAR(150) | No |
| slug | VARCHAR(180) | No |
| description | TEXT | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Unique permission slug.
- Permission records are reference data.

## 8.3 organisation_roles

Purpose: Organisation-specific roles. Primary key: `CONSTRAINT pk_organisation_roles PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| organisation_id | UUID | No |
| name | VARCHAR(150) | No |
| slug | VARCHAR(180) | No |
| description | TEXT | Yes |
| is_system_role | BOOLEAN | No |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Primary key `pk_organisation_roles` on `id`.
- Foreign key to `organisations(id)`.
- Unique `(organisation_id, id)`.
- Unique `(organisation_id, slug)`.
- `is_system_role` defaults to `FALSE`.

The composite unique key `(organisation_id, id)` is required by HF-DB-003 to support organisation-scoped membership references.

## 8.4 role_permissions

Purpose: Assign permissions to organisation roles. Primary key: `CONSTRAINT pk_role_permissions PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| role_id | UUID | No |
| permission_id | UUID | No |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `organisation_roles(id)`.
- Foreign key to `permissions(id)`.
- Unique `(role_id, permission_id)`.

## 8.5 organisation_memberships

Purpose: Link users to organisation workspaces and roles. Primary key: `CONSTRAINT pk_organisation_memberships PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| organisation_id | UUID | No |
| user_id | UUID | No |
| role_id | UUID | No |
| membership_status | VARCHAR(30) | No |
| invited_at | TIMESTAMPTZ | Yes |
| activated_at | TIMESTAMPTZ | Yes |
| revoked_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `organisations(id)`.
- Foreign key to `users(id)`.
- Composite foreign key `(organisation_id, role_id)` referencing `organisation_roles(organisation_id, id)`.
- Unique `(organisation_id, user_id)`.
- Membership status restricted to `invited`, `active`, `suspended`, `revoked`.

Only active memberships authorise normal organisation access.

Revocation must not delete historical organisation records.

## 8.6 organisation_invitations

Purpose: Organisation membership invitations. Primary key: `CONSTRAINT pk_organisation_invitations PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| organisation_id | UUID | No |
| email | VARCHAR(254) | No |
| role_id | UUID | No |
| invited_by_user_id | UUID | No |
| token_hash | VARCHAR(255) | No |
| expires_at | TIMESTAMPTZ | No |
| accepted_at | TIMESTAMPTZ | Yes |
| revoked_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to organisation.
- Composite foreign key `(organisation_id, role_id)` to organisation roles.
- Foreign key to inviting user.
- Unique token hash.
- Check constraint `ck_organisation_invitations_expiry`: `CHECK (expires_at > created_at)`.
- Check constraint `ck_organisation_invitations_email_canonical`: `CHECK (email = lower(btrim(email)))`; application input is canonicalised before lookup or insertion.
- Accepted or revoked invitations cannot be reused.

# 9. CV management and evidence

## 9.1 cvs

Purpose: Candidate-owned logical CV records. Primary key: `CONSTRAINT pk_cvs PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| candidate_profile_id | UUID | No |
| title | VARCHAR(180) | No |
| is_default | BOOLEAN | No |
| status | VARCHAR(30) | No |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `candidate_profiles(id)`.
- Unique `(id, candidate_profile_id)`.
- Named partial unique index `uq_cvs_one_default_per_candidate` on `(candidate_profile_id)` where `is_default = TRUE`; candidates may have zero or one default CV.
- `is_default` defaults to `FALSE`.

A candidate may own multiple CV records and is not required to select a default.

## 9.2 cv_versions

Purpose: Immutable uploaded CV versions. Primary key: `CONSTRAINT pk_cv_versions PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| cv_id | UUID | No |
| version_number | INTEGER | No |
| original_filename | VARCHAR(255) | No |
| storage_disk | VARCHAR(100) | No |
| storage_path | TEXT | No |
| mime_type | VARCHAR(150) | No |
| file_size_bytes | BIGINT | No |
| file_hash | VARCHAR(128) | No |
| uploaded_at | TIMESTAMPTZ | No |
| processing_status | VARCHAR(30) | No |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `cvs(id)`.
- Unique `(cv_id, version_number)`.
- Unique `(id, cv_id)`.
- `version_number > 0`.
- `file_size_bytes > 0`.
- File size must not exceed the configured upload limit.
- File hashes must use a documented algorithm.

CV file contents must be stored in private object storage or an equivalent private storage system, not directly in public database fields.

## 9.3 cv_extractions

Purpose: Extraction results for a particular CV version. Primary key: `CONSTRAINT pk_cv_extractions PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| cv_version_id | UUID | No |
| extraction_engine | VARCHAR(150) | No |
| engine_version | VARCHAR(100) | Yes |
| extraction_status | VARCHAR(30) | No |
| extracted_content | TEXT | Yes |
| structured_data | JSONB | Yes |
| confidence_score | NUMERIC(6,5) | Yes |
| error_message | TEXT | Yes |
| started_at | TIMESTAMPTZ | Yes |
| completed_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `cv_versions(id)`.
- Unique `(id, cv_version_id)`.
- Confidence score between 0 and 1.
- Extraction records must preserve the CV version from which they originated.

## 9.4 cv_evidence

Purpose: Evidence segments derived from CV extraction. Primary key: `CONSTRAINT pk_cv_evidence PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| cv_extraction_id | UUID | No |
| cv_version_id | UUID | No |
| evidence_type | VARCHAR(50) | No |
| source_reference | TEXT | Yes |
| evidence_text | TEXT | No |
| structured_reference | JSONB | Yes |
| confidence_score | NUMERIC(6,5) | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key `(cv_extraction_id, cv_version_id)` references `cv_extractions(id, cv_version_id)`.
- Unique `(id, cv_version_id)` to support version-safe evidence references.
- Confidence score between 0 and 1.
- Index on `(cv_version_id, evidence_type)`.
- Evidence must not be associated with an unrelated CV version.

Where an evidence record is backfilled from an existing extraction, the version must be obtained from the authoritative extraction relationship. Ambiguous provenance must be quarantined rather than guessed.

# 10. Project technology tables

## 10.1 technologies

Purpose: Controlled technology catalogue. Primary key: `CONSTRAINT pk_technologies PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| name | VARCHAR(150) | No |
| slug | VARCHAR(180) | No |
| category | VARCHAR(100) | Yes |
| description | TEXT | Yes |
| is_active | BOOLEAN | No |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Unique slug.
- `is_active` defaults to `TRUE`.
- Inactive technologies remain available for historical records.

## 10.2 candidate_project_technologies

Purpose: Canonical approved many-to-many relationship between candidate projects and technologies. Primary key: `CONSTRAINT pk_candidate_project_technologies PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| candidate_project_id | UUID | No |
| technology_id | UUID | No |
| usage_description | TEXT | Yes |
| proficiency_context | VARCHAR(100) | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `candidate_projects(id)`.
- Foreign key to `technologies(id)`.
- Unique `(candidate_project_id, technology_id)`.

Technology references are not automatic proof of professional proficiency. Matching must consider the evidence and the candidate's described contribution.

# 11. Saved job descriptions

## 11.1 saved_job_descriptions

Purpose: User-owned saved job descriptions. Primary key: `CONSTRAINT pk_saved_job_descriptions PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| user_id | UUID | No |
| title | VARCHAR(255) | No |
| source_name | VARCHAR(255) | Yes |
| source_url | TEXT | Yes |
| status | VARCHAR(30) | No |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `users(id)`.
- Index on `(user_id, created_at)`.

## 11.2 job_description_versions

Purpose: Immutable versions of saved job descriptions. Primary key: `CONSTRAINT pk_job_description_versions PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| saved_job_description_id | UUID | No |
| version_number | INTEGER | No |
| raw_description | TEXT | No |
| normalised_description | TEXT | Yes |
| content_hash | VARCHAR(128) | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `saved_job_descriptions(id)`.
- Unique `(saved_job_description_id, version_number)`.
- Version number greater than zero.

## 11.3 job_description_requirements

Purpose: Normalised requirements associated with a specific JD version. Primary key: `CONSTRAINT pk_job_description_requirements PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| job_description_version_id | UUID | No |
| requirement_type | VARCHAR(50) | No |
| requirement_category | VARCHAR(100) | Yes |
| description | TEXT | No |
| importance | VARCHAR(30) | No |
| project_type_id | UUID | Yes |
| structured_attributes | JSONB | Yes |
| display_order | INTEGER | No |
| source_reference | TEXT | Yes |
| confidence_score | NUMERIC(6,5) | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `job_description_versions(id)`.
- Unique `(id, job_description_version_id)` for assessment source-provenance foreign keys.
- Optional foreign key to `project_types(id)`.
- Importance restricted to `mandatory`, `preferred`, `optional`.
- Confidence score between 0 and 1.
- Display order must be non-negative.

Requirements should support skills, qualifications, responsibilities, experience, project types and other approved categories.

The flexible `structured_attributes` column must not replace relationships that require independent identity or integrity.

# 12. Vacancies

## 12.1 vacancies

Purpose: Organisation-owned vacancy records. Primary key: `CONSTRAINT pk_vacancies PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| organisation_id | UUID | No |
| title | VARCHAR(255) | No |
| reference_code | VARCHAR(100) | Yes |
| vacancy_status | VARCHAR(30) | No |
| created_by_user_id | UUID | No |
| published_at | TIMESTAMPTZ | Yes |
| closed_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `organisations(id)`.
- Foreign key to `users(id)`.
- Unique `(id, organisation_id)`.
- Index on `(organisation_id, vacancy_status)`.

## 12.2 vacancy_versions

Purpose: Immutable vacancy content versions. Primary key: `CONSTRAINT pk_vacancy_versions PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| vacancy_id | UUID | No |
| version_number | INTEGER | No |
| title | VARCHAR(255) | No |
| description | TEXT | No |
| location | VARCHAR(255) | Yes |
| employment_type | VARCHAR(50) | Yes |
| workplace_type | VARCHAR(50) | Yes |
| salary_min | NUMERIC(14,2) | Yes |
| salary_max | NUMERIC(14,2) | Yes |
| currency_code | CHAR(3) | Yes |
| requirements_summary | TEXT | Yes |
| published_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `vacancies(id)`.
- Unique `(vacancy_id, version_number)`.
- Unique `(id, vacancy_id)`.
- Version number greater than zero.
- Salary minimum cannot exceed salary maximum.
- Named CHECK `ck_vacancy_versions_salary_currency` requires a supported three-letter `currency_code` whenever either salary value is populated and requires it to be NULL when both salary values are NULL:

```sql
CHECK (
    (salary_min IS NULL AND salary_max IS NULL AND currency_code IS NULL)
    OR
    ((salary_min IS NOT NULL OR salary_max IS NOT NULL) AND currency_code IS NOT NULL)
)
```

## 12.3 vacancy_requirements

Purpose: Normalised requirements for a specific vacancy version. Primary key: `CONSTRAINT pk_vacancy_requirements PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| vacancy_version_id | UUID | No |
| requirement_type | VARCHAR(50) | No |
| requirement_category | VARCHAR(100) | Yes |
| description | TEXT | No |
| importance | VARCHAR(30) | No |
| project_type_id | UUID | Yes |
| structured_attributes | JSONB | Yes |
| display_order | INTEGER | No |
| source_reference | TEXT | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `vacancy_versions(id)`.
- Unique `(id, vacancy_version_id)` for assessment source-provenance foreign keys.
- Optional foreign key to `project_types(id)`.
- Importance restricted to `mandatory`, `preferred`, `optional`.
- Display order must be non-negative.

# 13. Applications

## 13.1 applications

Purpose: Candidate submissions to organisation vacancies. Primary key: `CONSTRAINT pk_applications PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| candidate_profile_id | UUID | No |
| organisation_id | UUID | No |
| vacancy_id | UUID | No |
| submitted_cv_id | UUID | Nullable before CV evidence is supplied; required before recruiter assessment |
| submitted_cv_version_id | UUID | Nullable before CV evidence is supplied; required before recruiter assessment |
| submitted_vacancy_version_id | UUID | No |
| application_status | VARCHAR(30) | No |
| submitted_at | TIMESTAMPTZ | No |
| withdrawn_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

> **PO-PACK-02 policy — 18 November 2026:** CV submission is optional when the application is submitted. Both submitted-CV references may remain NULL while the application awaits CV evidence; an application without a supplied CV is not eligible for assessment. After CV supply and validation, the application may become eligible subject to all other prerequisites. The two CV references must be both NULL or both present. Constraint and key enforcement remain proposed until Technical Lead validation; no physical implementation is approved.

Required constraints:

- Foreign key to `candidate_profiles(id)`.
- Foreign key to `organisations(id)`.
- Foreign key `(vacancy_id, organisation_id)` references `vacancies(id, organisation_id)`.
- Foreign key `(submitted_cv_id, candidate_profile_id)` references `cvs(id, candidate_profile_id)`.
- Foreign key `(submitted_cv_version_id, submitted_cv_id)` references `cv_versions(id, cv_id)`.
- A validation rule must require `submitted_cv_id` and `submitted_cv_version_id` to be either both NULL or both non-NULL. A one-sided value is invalid. The both-NULL state is permitted only before CV evidence has been supplied; it does not make the application assessment-eligible.
- Proposed constraint requirement `ck_applications_submitted_cv_pair`: valid pair states are `(NULL, NULL)` while awaiting CV evidence and `(NOT NULL, NOT NULL)` after CV supply. A recruiter assessment is blocked until the pair is populated and the CV validated. Exact constraint enforcement is pending Technical Lead validation.
- Foreign key `(submitted_vacancy_version_id, vacancy_id)` references `vacancy_versions(id, vacancy_id)`.
- Unique composite context key:

`(id, candidate_profile_id, submitted_cv_id, submitted_cv_version_id, submitted_vacancy_version_id, organisation_id)`

The following core submission-context fields are immutable after submission:

- `candidate_profile_id`
- `organisation_id`
- `vacancy_id`
- `submitted_vacancy_version_id`
- `submitted_at`

The application CV identity/version pair may be NULL at submission and populated through an explicit, authorized and audited CV-evidence action after supply and validation. A one-sided pair is invalid. An associated CV pair must not be silently overwritten by a later upload. Once an assessment exists, its own CV/version references are immutable provenance; any replacement/reassessment workflow must preserve that prior record and requires explicit technical design.

Status and withdrawal lifecycle fields may change under controlled domain-service rules.

The Product Owner has approved at most one active application per candidate profile and vacancy. The active states and approved transition rules are stated in §33. The physical uniqueness mechanism, concurrency enforcement and durable idempotency persistence remain subject to Technical Lead validation; no index or persistence structure is approved by this requirement statement.

## 13.2 application_status_history

Purpose: Immutable application status history. Primary key: `CONSTRAINT pk_application_status_history PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| application_id | UUID | No |
| previous_status | VARCHAR(30) | Yes |
| new_status | VARCHAR(30) | No |
| changed_by_user_id | UUID | Yes |
| reason | TEXT | Yes |
| changed_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `applications(id)`.
- Foreign key to `users(id)`.
- Index on `(application_id, changed_at)`.
- Status transition rules enforced by Laravel domain services.

# 14. Candidate sharing grants

## 14.1 candidate_sharing_grants

Purpose: Explicit and revocable candidate-data access grants. Primary key: `CONSTRAINT pk_candidate_sharing_grants PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| candidate_profile_id | UUID | No |
| cv_id | UUID | No |
| cv_version_id | UUID | No |
| recipient_organisation_id | UUID | Yes |
| recipient_user_id | UUID | Yes |
| purpose | VARCHAR(255) | No |
| access_scope | JSONB | No |
| granted_at | TIMESTAMPTZ | No |
| expires_at | TIMESTAMPTZ | Yes |
| revoked_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Candidate profile ownership must match the referenced CV.
- CV version must belong to the referenced CV.
- Composite foreign key `(cv_id, candidate_profile_id)` to `cvs(id, candidate_profile_id)`.
- Composite foreign key `(cv_version_id, cv_id)` to `cv_versions(id, cv_id)`.
- Foreign key `recipient_organisation_id` to `organisations(id)`.
- Foreign key `recipient_user_id` to `users(id)`.
- Named CHECK constraint `ck_candidate_sharing_grants_exactly_one_recipient`:

```sql
CHECK (
    (recipient_organisation_id IS NOT NULL AND recipient_user_id IS NULL)
    OR
    (recipient_organisation_id IS NULL AND recipient_user_id IS NOT NULL)
)
```

- Organisation recipients authorise access only for their active members with required permissions; individual recipients must have an active user account. Every access additionally checks grant scope, expiry and revocation.
- `expires_at` must be later than `granted_at` when provided.
- Indexes on candidate, recipient and expiry.
- Revocation must be auditable.

A sharing grant cannot override account suspension or revoked organisation membership.

Expired or revoked grants cannot authorise future access.

Application access does not automatically create a general-purpose candidate sharing grant.

# 15. Assessments and matching

## 15.1 assessments

Purpose: Shared assessment records for candidate self-assessment and recruiter application assessment. Primary key: `CONSTRAINT pk_assessments PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| candidate_profile_id | UUID | No |
| cv_id | UUID | No — every assessment requires a CV |
| cv_version_id | UUID | No — every assessment requires an exact CV version |
| assessment_type | VARCHAR(40) | No |
| job_description_version_id | UUID | Yes |
| application_id | UUID | Yes |
| vacancy_version_id | UUID | Yes |
| organisation_id | UUID | Yes |
| scoring_configuration_version_id | UUID | No |
| matching_engine_version | VARCHAR(100) | No |
| assessment_status | VARCHAR(30) | No |
| started_at | TIMESTAMPTZ | Yes |
| completed_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Assessment contexts:

**Candidate self-assessment**

- `assessment_type = 'candidate_self'`
- `job_description_version_id` is NOT NULL.
- `application_id` is NULL.
- `vacancy_version_id` is NULL.
- `organisation_id` is NULL.
- `cv_id` and `cv_version_id` are both required and identify the candidate-owned source CV version.

**Recruiter application assessment**

- `assessment_type = 'recruiter_application'`
- `job_description_version_id` is NULL.
- `application_id` is NOT NULL.
- `vacancy_version_id` is NOT NULL.
- `organisation_id` is NOT NULL.
- `cv_id` and `cv_version_id` must both be present and equal the application's supplied and validated CV identity and version. The application may be submitted before a CV is provided, but recruiter assessment is blocked until a CV is supplied and validated. The exact version used is retained on the assessment and cannot be silently changed by a later upload.

A proposed `ck_assessments_context` constraint requirement must enforce the mutually exclusive context fields above. Every assessment requires a complete CV identity/version pair; the recruiter assessment pair must equal the supplied and validated application CV snapshot. These are integrity requirements, not executable SQL; the schema remains a working draft and no migration is authorized by this statement.

Additional constraints:

- Foreign key to candidate profile.
- Foreign key to `job_description_versions(id)` when `job_description_version_id` is populated.
- Foreign key to `vacancy_versions(id)` when `vacancy_version_id` is populated.
- Composite foreign key `(cv_id, candidate_profile_id)` to `cvs(id, candidate_profile_id)`.
- Composite foreign key `(cv_version_id, cv_id)` to `cv_versions(id, cv_id)`.
- Independent foreign key `application_id` to `applications(id)` for recruiter assessments. This check must remain effective whether assessment CV fields are populated or NULL.
- Foreign key to scoring configuration version.
- Unique `(id, cv_version_id)`.
- Unique `(id, job_description_version_id)` and `(id, vacancy_version_id)` to support source-version foreign keys.
- Required non-NULL application context relationship for recruiter assessments:

`(application_id, candidate_profile_id, vacancy_version_id, organisation_id)`

must reference the corresponding immutable application context. HF-DB-002 must define a referenced unique key over `(applications.id, applications.candidate_profile_id, applications.submitted_vacancy_version_id, applications.organisation_id)` and the assessment-side relationship over `(application_id, candidate_profile_id, vacancy_version_id, organisation_id)`. These context columns are required in recruiter assessments and do not include nullable CV columns.

Assessment CV matching is a distinct cross-record invariant and must not be bundled into a composite FK whose nullable CV fields can bypass the non-null application context check. Recommended enforcement is a constraint trigger that validates the application snapshot against the assessment on insert/update: the assessment CV ID/version pair must equal the application's non-NULL supplied-and-validated CV ID/version pair. An assessment must not be created while the application CV pair is NULL. The trigger must use a concurrency-safe read/lock strategy and be validated for all write paths. A later CV upload must not mutate a completed assessment's pinned version. A normalized relationship is an alternative only if it preserves the same integrity guarantees without adding an unapproved table. These are proposed technical controls and require Technical Lead validation.

PostgreSQL's default composite-FK `MATCH SIMPLE` behavior skips a composite reference if any referencing column is NULL. An all-null/all-present pair CHECK prevents half-pairs but does not enforce the independent application FK, recruiter context relationship or equality of the assessment CV pair to the application's pair. `MATCH FULL` is not a solution for this mixed-nullability model: it only changes NULL matching rules for that composite FK and does not express conditional equality with the application snapshot. Technical Lead must validate the proposed separate constraints and conditional cross-row enforcement; no SQL/DDL or implementation is authorized here.

- Candidate self-assessment must not contain an organisation context.
- For candidate self-assessments, the composite CV foreign keys prove the selected CV belongs to `candidate_profile_id` and that the selected CV version belongs to that CV.
- The current source-version FK proves that the JD version exists, not that it belongs to the candidate. Until DB2-OD-020 is resolved, Laravel must authorise access to the saved JD before assessment creation. If self-assessments are restricted to a candidate's own saved descriptions, add a candidate ownership composite relationship.
- Recruiter assessment must independently prove that its application exists; its non-NULL candidate, vacancy-version and organisation context must reference the matching application context; and its non-NULL CV pair must equal the application's supplied, validated CV snapshot. The application can be submitted with a NULL CV pair, but assessment creation is blocked until both references are populated and validated. Proposed constraint/trigger behavior requires Technical Lead validation before claiming database-enforced matching.

The assessment must preserve the exact inputs and engine/configuration versions used during processing.

## 15.2 assessment_requirements

Purpose: Frozen requirement snapshots for a specific assessment. Primary key: `CONSTRAINT pk_assessment_requirements PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| assessment_id | UUID | No |
| job_description_requirement_id | UUID | Yes |
| source_job_description_version_id | UUID | Yes |
| vacancy_requirement_id | UUID | Yes |
| source_vacancy_version_id | UUID | Yes |
| requirement_type | VARCHAR(50) | No |
| requirement_category | VARCHAR(100) | Yes |
| description | TEXT | No |
| importance | VARCHAR(30) | No |
| project_type_id | UUID | Yes |
| structured_snapshot | JSONB | Yes |
| display_order | INTEGER | No |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `assessments(id)`.
- Composite foreign key `(job_description_requirement_id, source_job_description_version_id)` to `job_description_requirements(id, job_description_version_id)`.
- Composite foreign key `(vacancy_requirement_id, source_vacancy_version_id)` to `vacancy_requirements(id, vacancy_version_id)`.
- Composite foreign key `(assessment_id, source_job_description_version_id)` to `assessments(id, job_description_version_id)`.
- Composite foreign key `(assessment_id, source_vacancy_version_id)` to `assessments(id, vacancy_version_id)`.
- CHECK constraint:

```sql
CHECK (
    (job_description_requirement_id IS NULL
     AND source_job_description_version_id IS NULL
     AND vacancy_requirement_id IS NULL
     AND source_vacancy_version_id IS NULL)
    OR
    (job_description_requirement_id IS NOT NULL
     AND source_job_description_version_id IS NOT NULL
     AND vacancy_requirement_id IS NULL
     AND source_vacancy_version_id IS NULL)
    OR
    (job_description_requirement_id IS NULL
     AND source_job_description_version_id IS NULL
     AND vacancy_requirement_id IS NOT NULL
     AND source_vacancy_version_id IS NOT NULL)
)
```

- Source-version foreign keys ensure a JD requirement belongs to the JD version assessed, or a vacancy requirement belongs to the vacancy version assessed. A source from the other assessment context cannot be attached.
- Optional FK to `project_types(id)`.
- Unique `(id, assessment_id)`.
- Unique `(id, project_type_id)` to support project-evaluation type integrity; evaluation references require a non-NULL project type.
- Importance restricted to mandatory, preferred or optional.
- Display order must be non-negative.

Assessment requirements must be snapshots. Changes to source JD or vacancy requirements must not alter existing assessments.

## 15.3 assessment_evidence

Purpose: Link evidence to assessment requirements. Primary key: `CONSTRAINT pk_assessment_evidence PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| assessment_id | UUID | No |
| assessment_requirement_id | UUID | No |
| cv_evidence_id | UUID | No |
| cv_version_id | UUID | No |
| relevance_score | NUMERIC(6,5) | Yes |
| match_type | VARCHAR(30) | No |
| explanation | TEXT | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Composite FK `(assessment_requirement_id, assessment_id)` to `assessment_requirements(id, assessment_id)`.
- Composite FK `(assessment_id, cv_version_id)` to `assessments(id, cv_version_id)`.
- Composite FK `(cv_evidence_id, cv_version_id)` to `cv_evidence(id, cv_version_id)`.
- Unique `(assessment_requirement_id, cv_evidence_id)`.
- Relevance score between 0 and 1.

The database must prevent evidence from a different CV version from being attached to an assessment.

## 15.4 project_evaluations

Purpose: Store project-level matching and relevance evaluations. Primary key: `CONSTRAINT pk_project_evaluations PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| assessment_id | UUID | No |
| assessment_requirement_id | UUID | No |
| candidate_project_id | UUID | No |
| cv_version_id | UUID | No |
| required_project_type_id | UUID | No |
| match_type | VARCHAR(30) | No |
| similarity_score | NUMERIC(6,5) | Yes |
| complexity_score | NUMERIC(6,5) | Yes |
| contribution_score | NUMERIC(6,5) | Yes |
| recency_score | NUMERIC(6,5) | Yes |
| evidence_quality_score | NUMERIC(6,5) | Yes |
| relevance_score | NUMERIC(6,5) | Yes |
| explanation | TEXT | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Composite FK `(assessment_id, cv_version_id)` to `assessments(id, cv_version_id)`.
- Composite FK `(assessment_requirement_id, assessment_id)` to `assessment_requirements(id, assessment_id)`.
- Composite FK `(candidate_project_id, cv_version_id)` to `candidate_projects(id, cv_version_id)`.
- Composite FK `(assessment_requirement_id, required_project_type_id)` to `assessment_requirements(id, project_type_id)`. This requires the referenced requirement to have a non-NULL project type and ensures the evaluation uses that exact type; a separate FK to `project_types` is unnecessary.
- Unique `(assessment_id, assessment_requirement_id, candidate_project_id)`.
- Component scores and relevance score between 0 and 1.

The database must prevent the same candidate project from being counted more than once for the same assessment requirement.

Enforce this rule with `UNIQUE (assessment_id, assessment_requirement_id, candidate_project_id)`. This prevents a project from being counted more than once for a requirement in an assessment; evaluations of the same project against different requirements remain valid.

`match_type` must distinguish direct and related project experience.

Direct and related project counts must remain separately reportable.

The matching engine must not treat missing evidence as proof that the candidate has no experience.

## 15.5 assessment_results

Purpose: Persist final assessment scores and explanations. Primary key: `CONSTRAINT pk_assessment_results PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| assessment_id | UUID | No |
| overall_score | NUMERIC(5,2) | No |
| coverage_score | NUMERIC(5,2) | No |
| relevant_experience_score | NUMERIC(5,2) | Yes |
| responsibilities_alignment_score | NUMERIC(5,2) | Yes |
| skills_alignment_score | NUMERIC(5,2) | Yes |
| education_alignment_score | NUMERIC(5,2) | Yes |
| project_experience_score | NUMERIC(5,2) | Yes |
| strengths | JSONB | Yes |
| gaps | JSONB | Yes |
| explanation | TEXT | Yes |
| result_snapshot | JSONB | Yes |
| calculated_at | TIMESTAMPTZ | No |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `assessments(id)`.
- Unique `assessment_id`.
- Results may be recalculated while the assessment is not completed. On transition to completed, a trigger makes the result immutable; corrections require an audited administrative correction or a new assessment, not an ordinary runtime update.
- Overall and coverage scores between 0 and 100.
- Category scores between 0 and 100.

The category columns must align with the approved matching-engine scoring model. Their final names and category composition must be checked against HF-ME-001 before migration implementation.

# 16. Scoring configuration

## 16.1 scoring_configurations

Purpose: Identify independently managed scoring configurations. Primary key: `CONSTRAINT pk_scoring_configurations PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| name | VARCHAR(180) | No |
| description | TEXT | Yes |
| configuration_scope | VARCHAR(50) | No |
| is_active | BOOLEAN | No |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

`is_active` defaults to `TRUE`; deactivation does not delete or alter historical configuration versions.

## 16.2 scoring_configuration_versions

Purpose: Immutable versions of scoring rules and weights. Primary key: `CONSTRAINT pk_scoring_configuration_versions PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| scoring_configuration_id | UUID | No |
| version_number | INTEGER | No |
| category_weights | JSONB | No |
| scoring_rules | JSONB | No |
| thresholds | JSONB | Yes |
| configuration_snapshot | JSONB | No |
| effective_from | TIMESTAMPTZ | Yes |
| effective_until | TIMESTAMPTZ | Yes |
| status | VARCHAR(30) | No |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `scoring_configurations(id)`.
- Unique `(scoring_configuration_id, version_number)`.
- Version number greater than zero.
- CHECK constraint restricts `status` to `draft`, `active` or `retired`.
- Effective end later than effective start where both are supplied.
- `category_weights`, `scoring_rules`, `thresholds`, `configuration_snapshot`, `scoring_configuration_id` and `version_number` are immutable after insertion. Any correction or scoring change creates a new version.
- A database trigger requires newly inserted versions to have `status = 'draft'` and permits only `draft` to `active`, `draft` to `retired`, and `active` to `retired` status transitions. `retired` is terminal; no other update to status is permitted.
- The trigger rejects changes to immutable scoring values regardless of status or whether assessments reference the version.
- Effective dates are fixed at insertion and cannot be changed later.

Every assessment references the exact scoring configuration version used.

A configuration update must create a new version. Historical assessment results must not be recalculated silently.

# 17. Privacy and compliance

## 17.1 privacy_requests

Purpose: Track personal-data requests. Primary key: `CONSTRAINT pk_privacy_requests PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| user_id | UUID | No |
| request_type | VARCHAR(50) | No |
| request_status | VARCHAR(30) | No |
| submitted_at | TIMESTAMPTZ | No |
| due_at | TIMESTAMPTZ | Yes |
| completed_at | TIMESTAMPTZ | Yes |
| resolution_summary | TEXT | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `users(id)`.
- Index on `(user_id, request_status)`.

## 17.2 processing_activity_records

Purpose: Maintain records of personal-data processing activities. Primary key: `CONSTRAINT pk_processing_activity_records PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| activity_name | VARCHAR(180) | No |
| purpose | TEXT | No |
| data_categories | JSONB | No |
| data_subject_categories | JSONB | No |
| processing_basis | VARCHAR(100) | Yes |
| recipients | JSONB | Yes |
| retention_reference | VARCHAR(150) | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

The structure must support the organisation's POPIA compliance and privacy governance obligations. Legal review remains required.

## 17.3 retention_records

Purpose: Record retention and disposal actions. Primary key: `CONSTRAINT pk_retention_records PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| record_type | VARCHAR(100) | No |
| record_id | UUID | No |
| retention_policy | VARCHAR(150) | No |
| retention_until | TIMESTAMPTZ | Yes |
| disposal_status | VARCHAR(30) | No |
| disposed_at | TIMESTAMPTZ | Yes |
| disposal_reference | TEXT | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Because this table may reference multiple entity types, its polymorphic reference must not be mistaken for a normal FK. The application must enforce entity existence and deletion workflows. A future typed retention-reference design may be adopted if stronger relational enforcement is required.

# 18. Operational tables

## 18.1 ai_processing_jobs

Purpose: Track asynchronous AI and document-processing jobs. Primary key: `CONSTRAINT pk_ai_processing_jobs PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| user_id | UUID | Yes |
| job_type | VARCHAR(100) | No |
| subject_type | VARCHAR(100) | Yes |
| subject_id | UUID | Yes |
| queue_name | VARCHAR(100) | Yes |
| processing_status | VARCHAR(30) | No |
| provider | VARCHAR(100) | Yes |
| attempts | INTEGER | No |
| error_code | VARCHAR(100) | Yes |
| error_summary | TEXT | Yes |
| started_at | TIMESTAMPTZ | Yes |
| completed_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

Constraints:

- Optional FK to users.
- Attempts must be non-negative.
- `attempts` defaults to `0`.
- Index on `(processing_status, created_at)`.
- Do not store full CV contents, secrets or unnecessary personal information in job error fields.
- `(subject_type, subject_id)` is a polymorphic reference, not a PostgreSQL foreign key. Laravel must validate supported entity types and existence at enqueue time; retention/deletion workflows must cancel or terminally mark dependent jobs before subject disposal, and a reconciliation job must identify orphaned references.

Laravel's standard queue and failed-job infrastructure may be used initially. A separate custom job-management schema is not required unless operational requirements justify it.

## 18.2 notifications

Purpose: User notifications. Primary key: `CONSTRAINT pk_notifications PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| user_id | UUID | No |
| notification_type | VARCHAR(100) | No |
| title | VARCHAR(255) | No |
| message | TEXT | No |
| payload | JSONB | Yes |
| read_at | TIMESTAMPTZ | Yes |
| created_at | TIMESTAMPTZ | No |

Constraints:

- Foreign key to `users(id)`.
- Index on `(user_id, read_at, created_at)`.

Notification payloads must not expose unauthorised CV contents or sensitive assessment information.

## 18.3 audit_logs

Purpose: Security and business audit records. Primary key: `CONSTRAINT pk_audit_logs PRIMARY KEY (id)`.

| Column | Type | Null |
|---|---|---|
| id | UUID | No |
| actor_user_id | UUID | Yes |
| organisation_id | UUID | Yes |
| action | VARCHAR(150) | No |
| subject_type | VARCHAR(100) | No |
| subject_id | UUID | Yes |
| purpose | VARCHAR(255) | Yes |
| authentication_reference | VARCHAR(150) | Yes |
| ip_address | INET | Yes |
| user_agent | TEXT | Yes |
| metadata | JSONB | Yes |
| occurred_at | TIMESTAMPTZ | No |

Constraints and protections:

- Optional FK to users.
- Optional FK to organisations.
- Index on `(actor_user_id, occurred_at)`.
- Index on `(organisation_id, occurred_at)`.
- Index on `(subject_type, subject_id)`.
- Runtime role must not be permitted to update or delete audit records.
- Sensitive reads and access grants/revocations should be auditable.
- Passwords, raw tokens, MFA secrets and complete CV contents must never be recorded.

Audit records should be append-only for normal application runtime. Privileged database owners can still alter database records; stronger tamper resistance may require external protected retention.

# 19. Primary and composite integrity requirements

This section consolidates mandatory requirements from HF-DB-003.

## 19.1 Primary keys

Every application-owned table must have a primary key.

Each table subsection in Sections 6–18 declares its named primary-key constraint. `sessions` uses `VARCHAR(255)` as required by Laravel-compatible session storage, and `password_reset_tokens` uses canonical `email` as its primary key. All other application-owned tables use UUID primary keys.

The Laravel migration implementation must create primary keys and defaults consistently.

## 19.2 Required composite unique keys

At minimum:

| Table | Unique columns |
|---|---|
| `organisation_roles` | `(organisation_id, id)` |
| `cvs` | `(id, candidate_profile_id)` |
| `cv_versions` | `(id, cv_id)` |
| `cv_extractions` | `(id, cv_version_id)` |
| `cv_evidence` | `(id, cv_version_id)` |
| `vacancies` | `(id, organisation_id)` |
| `vacancy_versions` | `(id, vacancy_id)` |
| `applications` | `(id, candidate_profile_id, submitted_cv_id, submitted_cv_version_id, submitted_vacancy_version_id, organisation_id)` |
| `applications` | `(id, candidate_profile_id, submitted_vacancy_version_id, organisation_id)` for recruiter assessment context |
| `assessment_requirements` | `(id, assessment_id)` |
| `assessment_requirements` | `(id, project_type_id)` |
| `assessments` | `(id, cv_version_id)` |
| `assessments` | `(id, job_description_version_id)` |
| `assessments` | `(id, vacancy_version_id)` |
| `candidate_projects` | `(id, cv_version_id)` |
| `job_description_requirements` | `(id, job_description_version_id)` |
| `vacancy_requirements` | `(id, vacancy_version_id)` |

The nullable `project_type_id` in `(assessment_requirements.id, project_type_id)` is intentional; a project evaluation's non-NULL `required_project_type_id` makes its composite FK require a typed requirement. Type-specific optional JD/vacancy source references may rely on PostgreSQL's default `MATCH SIMPLE` only where the assessment CHECK constrains allowed combinations. The recruiter application-context FK must use its required non-NULL context columns and exclude nullable CV columns; see §19.6.

All unique keys in this table must be declared before the dependent composite foreign keys. Do not rely on a unique index that PostgreSQL cannot use as the referenced constraint.

## 19.3 Organisation membership integrity

- Membership must reference a role belonging to the same organisation.
- A user may have one membership record per organisation under the current uniqueness rule.
- Membership status must be validated.
- Only active memberships authorise normal workspace access.
- Membership changes must be audited.

## 19.4 CV provenance integrity

- CV versions must belong to the referenced CV.
- CV extractions must belong to the referenced CV version.
- Evidence must reference the extraction and exact same CV version.
- `source_type` distinguishes candidate-entered, extracted and candidate-edited current values. Edited extracted records retain their original evidence reference; edited candidate-entered records retain a NULL evidence reference.
- `candidate_edited_at` is populated if and only if `source_type = 'candidate_edited'`.
- Extracted experience and edits to extracted experience must retain the original same-version evidence reference.
- Backfilled provenance must be verified before enforcing NOT NULL.
- Historical CV versions must not be silently modified.

## 19.5 Application snapshot integrity

- Application vacancy must belong to the recorded organisation.
- Submitted CV must belong to the candidate profile.
- Submitted CV version must belong to the submitted CV.
- Submitted vacancy version must belong to the submitted vacancy.
- Snapshot references must remain immutable after submission.

## 19.6 Assessment integrity

- Assessment context must be mutually exclusive.
- Application existence (`application_id` FK), assessment-to-application ownership/context (separate non-null composite FK), CV existence/profile ownership (the CV and CV-version composite FKs), and assessment/application CV-context consistency (conditional cross-row validation) are distinct invariants and must each be enforced.
- An application CV identity/version pair may be both NULL while awaiting evidence or both present after CV supply; a one-sided pair is invalid. PostgreSQL `MATCH SIMPLE` skips a composite FK if any referencing column is NULL; including nullable CV columns in the only application-context FK therefore bypasses unrelated context checks. The separate application FK and non-null context FK avoid that bypass. Assessment CV identity/version is non-NULL for every assessment; a recruiter assessment must match the application's supplied, validated CV pair. A constraint trigger is recommended for cross-row equality; Technical Lead must validate concurrency and all write paths.
- Assessment evidence must match the assessment's CV version.
- Assessment requirements must belong to the same assessment.
- Evidence must belong to the requirement's assessment.
- Duplicate requirement/evidence links must be prevented.
- Project evaluations must be unique by `(assessment_id, assessment_requirement_id, candidate_project_id)`.
- A project evaluation's `required_project_type_id` must equal the corresponding requirement's non-NULL `project_type_id`.
- Project evaluations must preserve project, assessment and CV-version provenance.

## 19.7 Sharing grant integrity

- Exactly one recipient type must be populated.
- Composite foreign key `(cv_id, candidate_profile_id)` to `cvs(id, candidate_profile_id)` proves that the grant's candidate owns the CV.
- Composite foreign key `(cv_version_id, cv_id)` to `cv_versions(id, cv_id)` proves that the granted version belongs to that CV.
- Grant expiry must be later than grant creation.
- Purpose and scope are required.
- Expired and revoked grants must not authorise new access.

### 19.8 Foreign-key actions and index coverage

Every foreign key must document its referenced primary/unique key, column order and types, and its deliberate `ON DELETE` behavior (`RESTRICT`/`NO ACTION`, `CASCADE`, or `SET NULL` where valid). No single deletion action is assumed for all relationships. The per-constraint action must follow the retention, ownership and immutability rules and be reviewed before implementation. Every referencing FK column set must also be checked for suitable index coverage; PostgreSQL does not automatically create an index on the referencing side. Section 20.7 provides the inventory requirement. The exact FK-by-FK action/index schedule remains a Technical Lead review item.
# 20. Database indexes

Indexes must support real access patterns and foreign-key relationships.

The following index categories are required. This is a coverage requirement, not evidence that every index has been generated or validated. For every FK, record the referencing columns and the supporting index (or document why another access path is sufficient); avoid claiming full coverage from a partial list.

## 20.1 Identity

- Unique normalised email on users.
- User lookup indexes for authentication and account status.
- MFA lookup by user.

## 20.2 Candidate

- Candidate profile by user.
- CVs by candidate profile.
- CV versions by CV and version number.
- Structured experience by CV version.
- Candidate projects by CV version and project type.

## 20.3 Organisation

- Organisation memberships by organisation and user.
- Membership status by organisation.
- Organisation roles by organisation.
- Role permissions by role.

## 20.4 Vacancies and applications

- Vacancies by organisation and status.
- Vacancy versions by vacancy and version number.
- Applications by organisation, vacancy and status.
- Applications by candidate and submission time.
- Application history by application and change time.

## 20.5 Assessments

- Assessments by candidate and creation time.
- Assessments by application.
- Assessments by organisation and completion time.
- Assessment requirements by assessment.
- Assessment evidence by assessment and requirement.
- Project evaluations by assessment and required project type.
- Assessment results by assessment.

## 20.6 Privacy and operations

- Sharing grants by candidate and recipient.
- Sharing grants by expiry and revocation status.
- AI jobs by processing status and creation time.
- Notifications by user and read status.
- Audit records by actor, organisation and event time.

## 20.7 Foreign-key referencing columns

PostgreSQL does not automatically create indexes on referencing (child) columns. Review every foreign key and provide an index where it supports joins, parent-row updates/deletes, or documented access paths. Composite foreign keys should generally have an index whose leading columns match the referencing key. A suitable existing primary-key, unique or query index may satisfy the requirement; do not create duplicate indexes without checking overlap.

Avoid speculative indexes. Validate query plans using representative production-like data and `EXPLAIN ANALYZE`.

# 21. PostgreSQL Row-Level Security

Row-Level Security provides defence in depth for organisation-owned and candidate-sensitive data.

It does not replace Laravel authorisation.

## 21.1 Candidate data access

Candidate access must be limited to the authenticated candidate's own profile and CV data unless another explicit access path applies.

## 21.2 Organisation data access

Organisation access must require:

- Authenticated user.
- Active organisation membership.
- Required permission.
- Valid organisation context.
- Appropriate record-level authorisation.

## 21.3 Transaction-local tenant context

The backend must set organisation context only after verifying membership and permissions.

The intended PostgreSQL pattern is:

```sql
SELECT set_config(
    'app.organisation_id',
    :organisation_id,
    true
);
```

The final argument makes the setting transaction-local.

Requirements:

- Context must be set within the relevant transaction.
- It must not be trusted from client-supplied organisation IDs.
- It must be cleared automatically at transaction completion.
- Connection pooling must be tested.
- Tenant context must not leak between requests.

A custom PostgreSQL setting is not cryptographically trusted. A compromised runtime role capable of arbitrary SQL may manipulate it. RLS therefore protects primarily against missing tenant filters and ordinary application mistakes, not a fully compromised database runtime.

## 21.4 Runtime database role

The application runtime role must not be:

- A PostgreSQL superuser.
- The owner of protected tables.
- A role with `BYPASSRLS`.

Use separate identities for migration, application runtime, backup and administrative operations.

## 21.5 RLS coverage

The following is the proposed table-by-table coverage baseline for security review. "Candidate scope" and "organisation scope" require ownership or active-membership predicates; "server-only" means access is through tightly scoped backend functions/services and not a client-facing query path. Final policy expressions and any deviations require Security Reviewer approval before migrations.

| Table | Proposed RLS scope |
|---|---|
| `users` | User scope; privileged account administration separately controlled |
| `sessions` | Server-only; constrain authenticated rows by `user_id`, and protect anonymous sessions by unguessable session identifier |
| `password_reset_tokens` | Server-only authentication operation |
| `email_verification_tokens` | User scope and server-only token verification |
| `user_mfa_methods` | User scope |
| `user_recovery_codes` | User scope |
| `candidate_profiles` | Candidate scope |
| `cv_skills` | Candidate scope via CV ownership |
| `cv_employment_history` | Candidate scope via CV ownership |
| `cv_education_history` | Candidate scope via CV ownership |
| `candidate_projects` | Candidate scope via CV ownership |
| `project_types` | Global reference data; read-only to runtime, writes restricted |
| `organisations` | Organisation scope |
| `permissions` | Global reference data; read-only to runtime, writes restricted |
| `organisation_roles` | Organisation scope |
| `role_permissions` | Organisation scope via role |
| `organisation_memberships` | Organisation scope and own-membership access |
| `organisation_invitations` | Organisation scope; invite token operations server-only |
| `cvs` | Candidate scope, with explicit sharing/application access paths |
| `cv_versions` | Candidate scope, with explicit sharing/application access paths |
| `cv_extractions` | Candidate scope via CV version |
| `cv_evidence` | Candidate scope via CV version, with explicit sharing/application access paths |
| `technologies` | Global reference data; read-only to runtime, writes restricted |
| `candidate_project_technologies` | Candidate scope via candidate project |
| `saved_job_descriptions` | Owner-user scope |
| `job_description_versions` | Owner-user scope via saved JD |
| `job_description_requirements` | Owner-user scope via saved JD version |
| `vacancies` | Organisation scope |
| `vacancy_versions` | Organisation scope via vacancy |
| `vacancy_requirements` | Organisation scope via vacancy version |
| `applications` | Organisation scope and candidate scope |
| `application_status_history` | Organisation and candidate access according to application policy; writes server-controlled |
| `candidate_sharing_grants` | Candidate scope and authorised recipient scope |
| `assessments` | Candidate scope or organisation scope according to assessment type |
| `assessment_requirements` | Inherit assessment scope |
| `assessment_evidence` | Inherit assessment and candidate-evidence scope |
| `project_evaluations` | Inherit assessment and candidate-project scope |
| `assessment_results` | Inherit assessment scope |
| `scoring_configurations` | Server-only management; read-only to runtime when needed |
| `scoring_configuration_versions` | Server-only management; read-only to runtime when referenced |
| `privacy_requests` | Own-user scope; compliance administration separately controlled |
| `processing_activity_records` | Server-only compliance administration |
| `retention_records` | Server-only privacy/compliance operations |
| `ai_processing_jobs` | Owner-user scope when associated with a user; otherwise server-only |
| `notifications` | Own-user scope |
| `audit_logs` | Server-only append; read limited to authorised administrative/audit roles |

This matrix is a proposed baseline, not a claim that RLS policies are already implemented. It must be reconciled with HF-DB-003's staged organisation-first recommendation and the approved candidate access model. Tests must cover each enabled policy and ensure `FORCE ROW LEVEL SECURITY`/owner behavior is intentional.

# 22. Audit and access protections

The database and application must support:

- Organisation membership changes.
- Permission changes.
- CV uploads and version creation.
- Candidate sharing grant creation and revocation.
- Candidate access to sensitive records.
- Recruiter access to candidate information.
- Application submission and status transitions.
- Assessment creation and completion.
- Privacy requests.
- Administrative access.

Audit records must minimise personal information.

Do not record:

- Passwords.
- Raw authentication tokens.
- MFA secrets.
- Recovery codes.
- Complete CV contents.
- Full sensitive AI prompts or provider secrets.

Normal application runtime must not be able to update or delete audit history.

# 23. Transactions and concurrency

The following operations require appropriate database transactions:

| Operation | Transaction requirement |
|---|---|
| Application submission | Validate ownership and versions, then create application and initial history |
| Application status change | Validate transition and append history |
| CV version creation | Persist version metadata and ownership consistently |
| Assessment persistence | Persist assessment, requirements, evidence, evaluations and result consistently |
| Sharing grant creation | Validate candidate ownership and persist grant |
| Sharing grant revocation | Revoke grant and append audit event |
| Membership revocation | Update membership and audit change |
| Assessment completion | Preserve final inputs and results atomically |

Concurrency protection is required for:

- Duplicate application submissions.
- CV version number allocation.
- Organisation membership changes.
- Assessment processing and completion.
- Application status transitions.
- Sharing grant revocation.

Long-running AI provider calls and object-storage uploads must not run inside long-lived database transactions.

# 24. Data lifecycle and immutability

## 24.1 CV versions

The CV's ownership and file identity fields (`cv_id`, `version_number`, `original_filename`, `storage_disk`, `storage_path`, `mime_type`, `file_size_bytes`, `file_hash`, `uploaded_at`) are immutable from insertion. A database trigger permits only approved `processing_status` transitions while processing is incomplete. Once processing succeeds, the entire CV-version row is immutable; corrections create a new version or extraction record, as appropriate.

Object storage must remain private and the stored object must be protected against replacement independently of database row immutability.

## 24.2 Job descriptions and vacancies

Changes create new source versions.

Historical assessments continue referencing the exact version originally assessed.

## 24.3 Applications

Submitted application context is immutable.

Application status and withdrawal lifecycle remain separately managed.

## 24.4 Assessments

Completed assessments preserve:

- Candidate profile.
- Exact CV version.
- Exact JD or vacancy version.
- Matching engine version.
- Scoring configuration version.
- Requirement snapshots.
- Evidence links.
- Project evaluations.
- Category scores.
- Overall score.
- Coverage score.
- Explanation and result snapshot.

A new assessment is required when the CV version, source requirement version, scoring configuration or relevant matching logic changes.

An assessment result may be inserted or recalculated while its assessment is not completed. The completion transaction persists the final result and changes the assessment to `completed` atomically. A database trigger then rejects changes or deletion of the result and all requirement, evidence and project-evaluation children. Recalculation after completion requires a new assessment; exceptional corrections require a separately authorised and audited administrative path.

## 24.5 Sharing

Revocation blocks future access.

Previously authorised access and retention must be handled through the privacy and retention policy. Revocation does not automatically erase historical audit records.

## 24.6 Database enforcement of immutability

Immutability must be enforced by PostgreSQL triggers as well as Laravel domain services. Triggers must reject prohibited `UPDATE` and `DELETE` operations; application validation alone is insufficient.

At minimum, install and test triggers that:

- Reject changes to CV-version ownership and file-identity columns from insertion; allow only approved processing-state transitions until successful processing, after which reject all updates and deletes.
- Reject updates or deletes to `job_description_versions`, `job_description_requirements`, `vacancy_versions` and `vacancy_requirements`; changes are represented by new versions and requirements.
- Reject changes to an application's submitted snapshot columns after insertion. Status and withdrawal lifecycle changes remain separately controlled.
- Reject changes to an assessment's identity, candidate, CV, source-version, application, organisation, scoring-configuration and engine-version inputs after insertion.
- Reject updates or deletes to an assessment's requirement snapshots, evidence links, project evaluations and result once the assessment is completed. Before completion, result recalculation is allowed only as part of an authorized assessment-processing transaction.
- For `scoring_configuration_versions`, reject changes to scoring content, configuration identity, version number and effective dates after insertion; allow only `draft` to `active`, `draft` to `retired`, and `active` to `retired` status transitions. Reject all other status transitions, including any transition from `retired`.
- Reject updates or deletes to append-only history and audit records.

Triggers must use explicit table/column rules rather than trusting a caller-settable session flag as proof of authorization. Assessment completion and other permitted lifecycle transitions must occur through narrowly scoped database functions, with corresponding Laravel domain-service checks.

Trigger functions must execute in a controlled context. Use a fixed `search_path` containing only trusted schemas, schema-qualify referenced objects, and do not resolve objects through caller-writable schemas. Any `SECURITY DEFINER` function must be owned by a non-login role with only the required privileges, use the same safe search-path rules, and have `EXECUTE` revoked from `PUBLIC` unless explicitly required.

# 25. Data types and validation rules

The following checks must be implemented in PostgreSQL where appropriate.

## 25.1 Proposed lifecycle value reference

The following lifecycle values are governed by approved product decisions where stated. Exact physical CHECK/enum implementation remains subject to Technical Lead validation; do not treat a proposed database constraint as approved or executable from this table alone.

| Table | Column | Proposed values |
|---|---|---|
| `users` | `account_status` | `pending_verification`, `active`, `suspended`, `closed` |
| `organisations` | `organisation_status` | `pending`, `active`, `suspended`, `closed` |
| `cvs` | `status` | `active`, `archived` |
| `cv_versions` | `processing_status` | `queued`, `processing`, `processed`, `failed` |
| `cv_extractions` | `extraction_status` | `queued`, `processing`, `completed`, `failed` |
| `applications` | `application_status` | `submitted`, `under_review`, `shortlisted`, `offered`, `accepted`, `declined`, `rejected`, `withdrawn`, `cancelled`, `offer_expired` |
| `assessments` | `assessment_status` | `queued`, `processing`, `completed`, `failed`, `cancelled` |
| `ai_processing_jobs` | `processing_status` | `queued`, `processing`, `completed`, `failed`, `cancelled` |
| `privacy_requests` | `request_status` | `received`, `in_progress`, `completed`, `rejected`, `cancelled` |

For the application lifecycle, the Product Owner-approved conceptual values do not by themselves select a CHECK, enum, trigger or database function. The exact values and enforcement must be validated against HF-DB-001, HF-API-001 and Phase 6A/6B before implementation. `hired` is not an application status by default.

| Table | Field | Rule |
|---|---|---|
| `users` | account_status | Named CHECK using approved values in Section 25.1 |
| `organisations` | organisation_status | Named CHECK using approved values in Section 25.1 |
| `cvs` | status | Named CHECK using approved values in Section 25.1 |
| `cv_versions` | processing_status | Named CHECK and trigger-enforced transitions using approved values in Section 25.1 |
| `cv_extractions` | extraction_status | Named CHECK using approved values in Section 25.1 |
| `candidate_profiles` | profile_visibility | Private or approved visibility values |
| `organisation_memberships` | membership_status | Invited, active, suspended or revoked |
| `cv_versions` | version_number | Greater than zero |
| `cv_versions` | file_size_bytes | Greater than zero and within configured limit |
| `cv_extractions` | confidence_score | Between 0 and 1 |
| `cv_evidence` | confidence_score | Between 0 and 1 |
| Structured experience tables | source_type | NOT NULL; `candidate_entered`, `extracted` or `candidate_edited`; extracted records require same-version supporting evidence |
| Structured experience tables | candidate_edited_at | Non-NULL if and only if `source_type = 'candidate_edited'`; retain original evidence for edited extracted records |
| Structured experience tables | confidence_score | Between 0 and 1 |
| `vacancy_versions` | salary_min/salary_max | Minimum cannot exceed maximum |
| `applications` | application_status | Named CHECK using approved values in Section 25.1 |
| `assessments` | assessment_status | Named CHECK and trigger-enforced transitions using approved values in Section 25.1 |
| `ai_processing_jobs` | processing_status | Named CHECK using approved values in Section 25.1 |
| `privacy_requests` | request_status | Named CHECK using approved values in Section 25.1 |
| `assessment_results` | overall_score | Between 0 and 100 |
| `assessment_results` | coverage_score | Between 0 and 100 |
| `assessment_requirements` | importance | Mandatory, preferred or optional |
| `assessment_evidence` | relevance_score | Between 0 and 1 |
| `project_evaluations` | component scores | Between 0 and 1 |
| `scoring_configuration_versions` | version_number | Greater than zero |

Application and assessment lifecycle transitions must additionally be enforced by Laravel domain services.

# 26. PostgreSQL-specific implementation requirements

The schema targets PostgreSQL 18.

Use:

- UUID identifiers.
- `TIMESTAMPTZ`.
- `JSONB` for justified flexible data.
- `INET` for IP addresses.
- Composite foreign keys.
- Check constraints.
- Partial indexes where stable predicates justify them.
- Row-Level Security only after Security/Privacy approves coverage, context and privilege behavior; this working schema does not approve or claim deployed RLS.
- Native full-text search initially.

Extensions must be explicitly approved and included in database setup migrations where required.

Do not introduce `pgvector` or other specialised extensions into the MVP without a documented technical decision.

Implement composite unique keys before their dependent foreign keys. PostgreSQL integration tests must verify both accepted and rejected source-version, CV-ownership, evidence-version and duplicate-project-evaluation cases.

# 27. Migration compatibility requirements

Fresh database creation must produce the final approved schema directly.

Existing database changes must follow a safe expand-and-contract process.

Where historical data requires new mandatory fields:

1. Add nullable fields or compatible structures.
2. Backfill only from authoritative data.
3. Identify and quarantine ambiguous records.
4. Validate the backfill.
5. Add composite constraints.
6. Apply NOT NULL where required.
7. Remove obsolete compatibility structures only after verification.

Do not fabricate historical CV provenance, application snapshots or assessment evidence.

Production migrations must not use destructive fresh-database commands.

Detailed migration sequencing, role provisioning and deployment planning are governed by HF-DB-004 v1.3, which remains a planning draft. HF-DB-002 specifies proposed physical requirements and does not authorize migrations or database changes.

# 28. Database roles and privileges

The production database should use distinct roles for:

| Role | Responsibility |
|---|---|
| Migration role | Create and alter schema |
| Runtime role | Normal Laravel application operations |
| Read-only reporting role | Approved reporting access, if introduced |
| Backup role | Database backup and recovery |
| Administrative role | Controlled database administration |

The runtime role must not own protected tables, bypass RLS or possess unrestricted schema modification privileges.

The runtime role must not be a superuser, have `BYPASSRLS`, own protected tables, or hold membership in a privileged role that can confer these capabilities. It must not be able to disable triggers, change `session_replication_role`, or modify protected schema definitions.

The migration/owner role, not the runtime role, owns protected tables and creates or alters triggers and constraints. Revoke direct `UPDATE` and `DELETE` privileges on append-only history and immutable version tables from the runtime role. Where lifecycle changes are permitted, grant execution only on narrowly scoped database functions that enforce the allowed transition. Laravel domain services must use these approved paths and preserve application-level authorization.

Administrative corrections must use a separate, controlled administrative identity, never the application runtime identity. Corrections to protected records must be authorised, attributable and captured in an audit trail; elevated database ownership or superuser privileges do not replace this requirement.

The exact production role provisioning and secret-management procedure remains open. All roles, grants, ownership boundaries and RLS policy expressions in this section are proposed requirements for review, not approved provisioning or deployed controls. RLS remains defence in depth: Laravel authentication, authorization, ownership checks and tenant scoping remain mandatory. The runtime role must not be a table owner, superuser or hold `BYPASSRLS`; effective inherited privileges and function execution grants require review and verification.

## 28.1 Role privilege boundaries

The following operation boundaries apply to protected data. The migration and runtime identities must be distinct; runtime access is further limited by RLS, Laravel authorisation and the lifecycle triggers/functions defined above.

| Role | Schema operations | Data operations |
|---|---|---|
| Migration role | Create/alter/drop schema objects through reviewed migrations; owns protected tables and triggers | No normal application traffic; controlled backfills and migration data changes only |
| Runtime role | No DDL, ownership, trigger control, replication-role control, superuser or `BYPASSRLS` capability | Least-privilege application DML under RLS; no direct update/delete of immutable versions, completed assessments, history or audit records; invoke only approved lifecycle functions |
| Read-only reporting role | No DDL | SELECT only on specifically approved views/tables and only within approved row scope; no direct access to secrets or raw CV contents unless explicitly authorised |
| Backup role | No schema changes during normal backup | Encrypted backup/restore operations only, using separately controlled credentials; no application writes |
| Administrative role | Break-glass operational privileges only when authorised | Corrections and maintenance must be approved, attributable and audit-logged; never used as the application connection |

| Data class | Runtime permissions |
|---|---|
| Identity and authentication | Only operations needed for sign-in, user lifecycle and token verification; raw credentials/tokens are never exposed |
| Candidate-owned profile, CV and experience | Owner-scoped reads and updates; protected version/evidence records follow immutability rules; deletion follows retention workflow |
| Organisation workspace and vacancy data | Reads/writes only for active membership and granted permissions in the current organisation scope |
| Applications and status history | Application and status changes through authorised domain operations; status history append-only |
| Assessments and results | Insert and process before completion; completion via controlled function; completed inputs, child rows and results immutable |
| Reference catalogues and scoring versions | Runtime SELECT only; catalogue/configuration writes use controlled administrative workflows |
| Sharing grants | Grant/revoke through authorised operations; every access rechecks recipient, scope, expiry and revocation |
| Audit records | Runtime INSERT only; no runtime SELECT unless explicitly granted for an audited feature, and never runtime UPDATE/DELETE |

Provisioning must test effective role membership and inherited privileges, not only direct grants. Database owner/superuser powers remain outside runtime protections and must be separately governed.

# 29. Open decisions

The following decisions remain unresolved and must not be silently treated as approved.

| ID | Open decision | Required resolution |
|---|---|---|
| DB2-OD-001 | UUID generation strategy | Confirm database-generated versus application-generated UUIDs |
| DB2-OD-002 | Application lifecycle / active uniqueness | Product Owner decisions approved; technical status mapping, uniqueness, concurrency and idempotency mechanisms remain open (see §33) |
| DB2-OD-003 | Technology catalogue governance | Define creation, merging and retirement of technology entries |
| DB2-OD-004 | Project-type taxonomy | Approve controlled classifications and taxonomy governance |
| DB2-OD-005 | RLS coverage | Finalise table coverage and policy expressions |
| DB2-OD-006 | Tenant context security | Validate transaction-local context and connection pooling |
| DB2-OD-007 | Audit tamper resistance | Decide whether external protected audit retention is required |
| DB2-OD-008 | Retention periods | Define retention and deletion periods with privacy/legal review |
| DB2-OD-009 | Application access after withdrawal | Product Owner decision approved; technical revocation/retention enforcement and Security/Privacy review remain open (see §33) |
| DB2-OD-010 | Recruiter result visibility and challenge | Product Owner decision approved; projection, challenge and version-lineage design/review remain open (see §33) |
| DB2-OD-011 | Sharing outside applications | Product Owner decision approved: deferred from MVP; future enablement reviews remain open |
| DB2-OD-012 | Candidate experience editing policy | Confirm candidate-facing edit workflow and retention policy; source, evidence and edit-time provenance are defined in Sections 7 and 19 |
| DB2-OD-013 | Skill catalogue | Decide whether a shared skills catalogue is required |
| DB2-OD-014 | Assessment score categories | Confirm category composition and fields against HF-ME-001 |
| DB2-OD-015 | Search and semantic matching | Evaluate PostgreSQL full-text search and any later vector extension |
| DB2-OD-016 | Database recovery objectives | Approve backup frequency, recovery point and recovery time objectives |
| DB2-OD-017 | Application assignment | Product Owner decision approved: organisation-level membership/permissions for MVP; defer vacancy assignment |
| DB2-OD-018 | Polymorphic retention references | Decide whether stronger typed relational retention references are required |
| DB2-OD-019 | Candidate experience edit history | Product Owner decision approved: preserve current state/provenance; no immutable edit-history table absent a defined dispute-reconstruction requirement |
| DB2-OD-020 | Self-assessment job-description ownership | Product Owner decision approved: owned or explicitly authorized shared JDs; identify existing authorization path or validate a conditional design |
| DB2-OD-021 | Lifecycle value approval | Product Owner-approved conceptual lifecycle values are recorded in Section 25.1; Technical Lead validation of persisted values, transition enforcement and CHECK constraints remains pending |
| DB2-OD-022 | Canonical/addition table classification | Attach the per-table 35 canonical/11 addition reconciliation supporting the inventory count in Section 5 |


### 29.1 v1.0 decision carry-forward

Every explicit open decision in HF-DB-002 v1.0 has a disposition below. “Carried” means the issue remains open; it does not mean resolved or approved.

| v1.0 decision | v1.2 disposition | v1.2 reference / required action |
|---|---|---|
| DB-OD-001 — RLS policy design | Carried | DB2-OD-005/006; retain proposed status and reconcile with HF-DB-003. |
| DB-OD-002 — Duplicate applications / reapplication | Product Owner policy approved; technical mechanism open | DB2-OD-002; see §§13 and 33 for active-state rule, concurrency, retries and unresolved physical enforcement. |
| DB-OD-003 — Global CV file deduplication not assumed | Restored as open | DB2-OD-023; decide global/scoped deduplication and privacy implications. |
| DB-OD-004 — MFA policy | Restored as open | DB2-OD-024; tables do not establish enabled methods or enforcement policy. |
| DB-OD-005 — Candidate sharing recipients and scope | Product Owner decision approved: general outside-application sharing deferred | DB2-OD-011; preserve as future capability; Security/Privacy review before enablement. |
| DB-OD-006 — Recruiter notes deferred pending requirements | Product Owner decision approved: excluded from MVP | DB2-OD-025; do not implement notes feature. |
| DB-OD-007 — Assessment history and immutability | Product Owner challenge/correction policy approved; technical lineage open | §24.4; DB2-OD-010/-029; completed results remain immutable; corrections/challenges must preserve versions and lineage; technical implementation remains open. |
| DB-OD-008 — Retention periods | Carried | DB2-OD-008; Product Owner and Security/Privacy to define policy. |
| DB-OD-009 — Account closure and deletion/anonymisation | Restored as open | DB2-OD-026; `closed` status does not settle data disposition. |
| DB-OD-010 — Organisation verification | Product Owner decision approved: deferred | DB2-OD-027; reconsider only if it becomes an explicit MVP acceptance requirement. |
| DB-OD-011 — Skill catalogue governance | Carried | DB2-OD-013; distinguish skills from the project technology catalogue. |
| DB-OD-012 — Search technology | Carried | DB2-OD-015; no vector extension or external service is approved by this schema. |

### 29.2 Remaining v1.0 decisions restored to the open-decision register

| ID | Open decision | Required resolution | Required reviewer |
|---|---|---|---|
| DB2-OD-023 | CV file deduplication | Decide whether file hashes support no deduplication, candidate-scoped deduplication, or another explicitly scoped policy; specify privacy and uniqueness consequences. | Product Owner, Technical Lead, Security/Privacy |
| DB2-OD-024 | MFA policy | Approve applicable user groups, required/optional methods, recovery and reset policy; then verify method-specific table constraints. | Product Owner, Security/Privacy |
| DB2-OD-025 | Recruiter notes | Product Owner decision approved: excluded from MVP; do not implement notes functionality. | Product Owner |
| DB2-OD-026 | Account closure and data disposition | Define deletion/anonymisation, downstream records/files, legitimate retention, legal holds and backup treatment. | Product Owner, Security/Privacy |
| DB2-OD-027 | Organisation verification | Product Owner decision approved: deferred unless explicit MVP acceptance requirement changes. | Product Owner |
| DB2-OD-028 | Audit-log retention | Define retention period, protected export, privileged correction and relationship to legal/accountability requirements. | Product Owner, Security/Privacy, Technical Lead |
| DB2-OD-029 | Assessment correction and recalculation | Product Owner challenge/correction policy is approved; Technical Lead to validate versioned correction/supersession lineage and ensure normal recalculation creates a new assessment as described in §24.4. | Technical Lead |
| DB2-OD-030 | Candidate project evidence cardinality | Product Owner decision approved: multiple evidence records via relational association preserving candidate and CV-version relationship. Technical Lead to select/validate physical representation; any table addition requires separate inventory approval. | Technical Lead |
| DB2-OD-031 | Candidate project required fields | Product Owner decision approved: project name/description nullable; workflow-specific validation and explicit assessment eligibility apply. | Technical Lead |

The following v1.0 subjects remain represented in the current register: duplicate applications (DB2-OD-002), sharing scope (DB2-OD-011), assessment score categories (DB2-OD-014), semantic search (DB2-OD-015), and recovery objectives (DB2-OD-016). Their PO status is governed by the decision records and §33; remaining technical/security questions stay open. This crosswalk is not a new decision. Project evidence cardinality and project-field nullability are approved business rules; only their physical association and constraint implementation remain to be technically validated under DB2-OD-030/-031.

### 29.3 Evidence status of the 35/11 inventory split

The reviewed HF-DB-001 v2.0 is a logical design with 38 entity headings, including a repeated `organisations` heading; it is not evidence of a 35-table physical baseline. HF-DC-001 §6 records project-matching concepts as logical entities and says final physical structures are defined by database design. No authoritative per-table 35/11 classification record was located. Therefore all 46 table names remain in the approved inventory, while the split remains unverified pending source evidence or an explicit Product Owner/Technical Lead classification decision.

Deferred functionality must not be added to the MVP schema without an approved change.

# 30. Schema acceptance criteria

The physical database design is acceptable for implementation when:

- All 46 tables are accounted for.
- Every table subsection declares an explicitly named primary key; `sessions` and `password_reset_tokens` use their documented non-UUID keys.
- All foreign keys are documented.
- Composite integrity requirements are implemented.
- Foreign-key deletion actions are explicit and child-column index coverage is reviewed.
- Application assessment context includes the exact submitted CV identity and version.
- Project evaluations use the project type assigned to their assessment requirement.
- Candidate CV and experience provenance is enforced.
- Candidate-entered, extracted and candidate-edited experience is distinguishable, with extracted and edited-from-extraction values traceable to same-version evidence.
- Project technologies use a normalised many-to-many relationship.
- JD and vacancy requirements are version-specific.
- Application submission context is immutable.
- Assessment contexts are mutually exclusive and database-enforced.
- Assessment evidence is linked to the correct CV version.
- Project evaluations prevent duplicate project counting.
- PostgreSQL triggers and runtime privileges enforce immutable records and snapshots.
- Scoring configuration versions are immutable and referenced by assessments.
- Candidate sharing grants enforce ownership and recipient integrity.
- Candidate sharing grants use an executable exactly-one-recipient CHECK and revalidate recipient access at read time.
- Lifecycle CHECK values and RLS coverage are approved against related product and security specifications.
- Tenant access is enforced by Laravel authorisation and approved RLS policies.
- Audit records are protected from normal runtime modification.
- Indexes support documented access patterns.
- PostgreSQL integration tests validate the schema.
- Migration and recovery procedures are reviewed.

# 31. Relationship summary

| Parent | Child | Relationship |
|---|---|---|
| `users` | `candidate_profiles` | One-to-zero-or-one |
| `candidate_profiles` | `cvs` | One-to-many |
| `cvs` | `cv_versions` | One-to-many |
| `cv_versions` | `cv_extractions` | One-to-many |
| `cv_versions` | `cv_evidence` | One-to-many |
| `candidate_projects` | `cv_evidence` | Multiple evidence records per project required; relational association structure and FK path remain unresolved |
| `cv_versions` | Structured experience tables | One-to-many |
| `candidate_projects` | `technologies` | Many-to-many through `candidate_project_technologies` |
| `project_types` | `candidate_projects` | One-to-many |
| `organisations` | `organisation_memberships` | One-to-many |
| `organisation_roles` | `organisation_memberships` | One-to-many, organisation-scoped |
| `organisation_roles` | `permissions` | Many-to-many through `role_permissions` |
| `saved_job_descriptions` | `job_description_versions` | One-to-many |
| `job_description_versions` | `job_description_requirements` | One-to-many |
| `organisations` | `vacancies` | One-to-many |
| `vacancies` | `vacancy_versions` | One-to-many |
| `vacancy_versions` | `vacancy_requirements` | One-to-many |
| `candidate_profiles` | `applications` | One-to-many |
| `vacancies` | `applications` | One-to-many |
| `applications` | `application_status_history` | One-to-many |
| `assessments` | `assessment_requirements` | One-to-many |
| `assessment_requirements` | `assessment_evidence` | One-to-many |
| `assessments` | `assessment_evidence` | One-to-many |
| `assessments` | `project_evaluations` | One-to-many |
| `assessments` | `assessment_results` | One-to-one |
| `scoring_configurations` | `scoring_configuration_versions` | One-to-many |
| `scoring_configuration_versions` | `assessments` | One-to-many |

# 32. Approval and sign-off

This document is a proposed physical schema baseline. It carries the required HF-DB-003 integrity refinements as draft physical definitions and records unresolved decisions from the reconciliation. The definitions remain subject to the reviews listed below.

This is a reconciled working draft based on HF-DB-002 v1.2 and the Phase 7A-R-approved reconciliation plan. It is not final approved or implementation-ready. Approval of the reconciliation plan must not be interpreted as approval of unresolved technical, security, privacy, operational or migration decisions.

| Role | Responsibility | Status |
|---|---|---|
| Product Owner | Confirm physical schema and product scope | Pending |
| Technical Lead | Confirm database design and implementation feasibility | Pending |
| Backend Developer | Confirm Laravel and PostgreSQL implementation alignment | Pending |
| Security Reviewer | Confirm database access controls and RLS | Pending |
| Privacy / Compliance Reviewer | Confirm candidate-data protection and retention | Pending |

**Document status:** Phase 7B Reconciled Physical Working Draft — Not Final Approved; Phase 6 Technical Lead Review Complete at Recorded Scope, Follow-up Validation and Security/Privacy Review Pending.

**Revision note:** v1.3 reconciles working requirements with approved Phase 5A/5C/6A/6B decisions and the approved Phase 7A-R plan. It preserves the 46-table inventory and leaves physical alternatives unresolved where separate technical/inventory approval is required. No table was added, removed or renamed. v1.2 remains the preceding working draft.

## 33. Phase 7B controlled reconciliation addendum

**Revision:** v1.3, 16 November 2026. This historical addendum supersedes conflicting statements in §§7.6, 13, 24, 25 and 29 about approved business rules. It does not select unapproved physical mechanisms, constitute final physical-schema approval, approve Security/Privacy controls, or authorize ERD/migration/implementation. The inventory in §5 remains exactly 46 tables.

**Revision:** v1.4, 17 November 2026. The application access-lifecycle statement is aligned to approved HF-SRS-001 §5.7: final rejection ends ordinary recruiter review access, while ordinary assessment access after rejection remains a Product Owner decision (PO-PACK-01). No physical structure or inventory item changed. This working amendment requires Technical Lead follow-up validation; Security/Privacy review, ERD approval and implementation authorization remain pending. The §5 reference inventory remains exactly 46 tables.

### 33.1 Application lifecycle and uniqueness requirements

The approved conceptual application states are `submitted`, `under_review`, `shortlisted`, `offered`, `accepted`, `declined`, `rejected`, `withdrawn`, `cancelled` and `offer_expired`. Exact persisted CHECK/enum implementation and legacy conversion require Technical Lead validation. `accepted` is the candidate's response to an offer; `hired`, if used, is a distinct downstream employment outcome and is not an application status by implication. Legacy `interview`, `closed` and `hired` values require explicit mapping; no historical equivalence is assumed.

Active states are `submitted`, `under_review`, `shortlisted` and `offered` while awaiting candidate response. There may be at most one active application per candidate profile/vacancy. Withdrawal is candidate-confirmed and terminal from those four states, including `offered` only before acceptance. Reapplication after withdrawal creates a new ID and independent history while the vacancy accepts applications. Rejected applications remain terminal. Exceptional reconsideration creates a new linked ID with authorized person, reason and time; the original remains immutable/terminal, normal vacancy/eligibility checks apply, and its access is not restored. Cancellation is terminal only from the same four source states and by an authorized organization administrator or recruitment manager for an exceptional reason, with prior state, actor/time and appropriate notice. `accepted`, `declined`, `rejected`, `withdrawn` and `offer_expired` are terminal. Vacancy reopening never reactivates historical applications; closure alone does not revoke access to applications in active review.

The approved ordinary edges are `submitted → under_review`; `under_review → shortlisted` or `rejected`; `shortlisted → under_review` (record reason), `offered` or `rejected`; and `offered → accepted`, `declined`, `rejected` or `offer_expired`. Candidate withdrawal and authorized cancellation are separate terminal actions from the four active states under their respective approved actor/condition rules. No other transition is implied.

Offers require recorded issue and response-deadline instants. An authorized recruiter may extend the deadline before expiry and must record a reason. No response results in distinct terminal `offer_expired`, not decline or rejection. The default remains configurable; no duration is approved. A new offer requires an explicit authorized decision.

The physical schema must preserve immutable core submission context, including selected candidate profile, vacancy, vacancy version and organisation ownership. CV is optional at submission; a no-CV application awaits evidence and cannot enter assessment. The CV pair may be associated later through an explicit, validated and audited evidence action. Recruiter assessment requires a supplied, validated CV, and each assessment pins its exact version as provenance (PO-PACK-02). Later CV uploads must not silently replace an application association or alter assessment provenance. Submission retries are idempotent, but replay must re-evaluate authorization before returning an existing result. Concurrent submission and vacancy close/reopen interactions require transactional enforcement. Profile and remediate historical duplicates before introducing uniqueness enforcement. A partial unique index is one candidate only, not an approved implementation. Durable replay persistence remains an unselected Technical Lead design choice.

### 33.2 Drafts

Persistent drafts are private to their candidate owner, editable/deletable by that owner, inaccessible to recruiters, and separate from submitted applications. They create no recruiter-access or assessment records, do not block a valid submission, and do not consume active uniqueness. Submission runs normal validation/eligibility and creates the immutable snapshot. Inactivity expiry is configurable; no fixed duration is approved. Do not add `draft` to the submitted status set by inference. Physical draft persistence alternatives remain open; no table or structure is approved.

### 33.3 Candidate projects and evidence

`project_name` and `project_description` are nullable in storage. Workflow-specific validation determines completeness and assessment eligibility. Incomplete extracted projects may be retained and are not automatically eligible. Missing values are not fabricated and do not prove absent experience.

A project may have multiple evidence records through a relational association that preserves candidate ownership and the relevant CV version. This approved cardinality supersedes §7.6's “at most one primary source_evidence_id” as a business rule. The existing single `candidate_projects.source_evidence_id` field does not by itself satisfy multiple evidence cardinality. Its physical replacement/extension, association keys, ownership, reuse, uniqueness, index and FK design remain unresolved for Technical Lead validation. Do not invent a structure or add a table in this revision. Keep the inventory at 46. A 47th association table is conditional on a justified final design and separate inventory approval.

### 33.4 Assessments and candidate projection

Candidates may access a controlled summary only for their own application/assessment. The approved projection may contain overall/category scores, evidence coverage, evidence-based explanations, missing/uncertain evidence, assessment version and source context. Exclude confidential recruiter deliberations, other candidates' data and internal security/investigation signals. Candidate challenges are tied to application and assessment version; an authorized reviewer may uphold, correct facts or request a new assessment. Record reviewer, outcome/explanation and notify the candidate; changed assessments use a new version and preserve prior completed results. No silent overwrite, candidate result editing or automatic application-state change is permitted. Recruiter and candidate projections remain separate. Challenge/projection persistence and exact allowlist remain unselected and subject to TL and Security/Privacy review; no table is approved.

### 33.5 Access, scope and governance status

One application access-lifecycle policy governs withdrawal, final rejection, cancellation and retained records. Withdrawal immediately revokes ordinary recruiter access. On final rejection, ordinary recruiter review and access to the application assessment/supporting evidence ends, including view/download through ordinary recruitment workflows (PO-PACK-01; HF-US-001 v2.1 US-050). Exceptional audit/legal access requires separate authorization and is not ordinary recruiter access. Candidate access to their own permitted summary follows the separate approved policy. Vacancy closure alone does not revoke access to applications still under active review. Rejection does not establish retention, deletion or legal-hold periods. Retained records cannot be reused for another recruitment assessment and any exceptional access must be purpose-bound and audited. Re-evaluate reads, downloads/issued links, caches/temporary storage and queued work. Security/Privacy review and Technical Lead enforcement validation remain pending.

MVP recruiter notes are excluded (DB2-OD-025); general-purpose outside-application sharing is deferred (DB2-OD-011). Application access is not a candidate sharing grant. MVP authorization uses organization membership plus permissions; vacancy assignment is deferred (DB2-OD-017), and membership alone does not grant unrestricted candidate access. Candidate self-assessment permits an owned or explicitly authorized shared JD (DB2-OD-020). Inspect existing JD authorization before proposing a relation; CV sharing grants do not authorize JDs. Any relation/inventory impact is conditional.

Approved PO decisions supersede stale PO “open” entries in §29. DB2-OD-002, -009, -010, -011, -017, -019, -020, -025, -027, -030 and -031 are approved business outcomes, not open PO questions. Technical design questions (including active-index/persistence mechanism, final status constraints, RLS coverage/runtime roles, retention, shared-JD mechanism and evidence association form) remain open. DB2-OD-027 remains deferred unless an explicit MVP acceptance requirement changes. Product Owner approval, Technical Lead validation, Security/Privacy review, ERD approval and implementation authorization remain separate statuses.

**End of inherited HF-DB-002 v1.4 content.** The v1.5 requirements-alignment addendum below governs the current working draft where the inherited text is incomplete or conditional.

## 34. Requirements-to-schema alignment addendum

**Revision:** v1.5, 17 November 2026, with controlled requirements-alignment amendment dated 18 November 2026. The working schema now maps to HF-SRS-001 v2.1 and HF-US-001 v2.2, which record PO-PACK-01 and PO-PACK-02. The inherited statement that PO-PACK-02 was unresolved is historical and superseded by the 18 November decision; physical enforcement remains subject to separate Technical Lead validation, Security/Privacy review and QA evidence. This amendment does not change the §5 inventory, select conditional physical structures, approve an ERD, validate implementation, or authorize DDL/migrations.

### 34.1 Traceability method and authority

Each table in §§6–18 is an implementation proposal supporting the domain requirements mapped in the table below. Each column, key, relationship, index, CHECK and lifecycle constraint inherits that table/domain trace unless explicitly identified as a conditional choice. Physical column presence, type, nullability, key shape, cascade behavior and index choice are not independently approved by a requirement reference. The companion [HF-DB-001 to HF-DB-002 mapping](HF-DB-001-to-HF-DB-002-Logical-Physical-Mapping.md) is the field/relationship traceability register and must be kept aligned with this version. Requirements not represented by a confirmed structure are marked as gaps or conditional design; this schema does not infer a new table from a logical concept.

| Physical table group | Tables covered (all §5 inventory members) | Requirements and stories supported | Conditional/open items |
|---|---|---|---|
| Identity and authentication | `users`, `sessions`, `password_reset_tokens`, `email_verification_tokens`, `user_mfa_methods`, `user_recovery_codes` | SRS FR-001–008, FR-059–063; US-001–004, US-072 | MFA policy and recovery methods remain open (PO-PACK-14 / DB2-OD-024); auth-specific storage and token controls require TL/Security review. |
| Candidate profile and visibility | `candidate_profiles`, `cv_skills`, `cv_employment_history`, `cv_education_history`, `candidate_projects`, `project_types` | SRS FR-006, FR-064–072, FR-075; US-004, US-029–032 | Project taxonomy governance and exact candidate-discovery fields remain open. Project name/description nullability and completeness are approved (DB2-OD-031). |
| Organisation membership and authorization | `organisations`, `permissions`, `organisation_roles`, `role_permissions`, `organisation_memberships`, `organisation_invitations` | SRS FR-059–063, FR-082–091; US-035–039, US-072 | US-035 conflicts internally with SRS FR-082 on independent creation and initial ownership; invitation path and role capabilities remain open (PO-PACK-06–08). No creator-owner mapping is approved. |
| CV identity, versions and evidence | `cvs`, `cv_versions`, `cv_extractions`, `cv_evidence`, `technologies`, `candidate_project_technologies` | SRS FR-009–020, FR-068–076; US-005–008, US-030–031 | Multiple project evidence is required and approved; association implementation remains TL-open and may or may not require a 47th table (DB2-OD-030). CV deduplication and taxonomy governance remain open. |
| Job descriptions and vacancies | `saved_job_descriptions`, `job_description_versions`, `job_description_requirements`, `vacancies`, `vacancy_versions`, `vacancy_requirements` | SRS FR-021–032, FR-077–081, FR-092–107; US-009–012, US-040–048 | JD self-assessment is limited to owned or explicitly authorized shared descriptions (DB2-OD-020); inspect existing authorization before proposing a relation. Organisation creation/roles and search governance remain open. |
| Applications and candidate sharing | `applications`, `application_status_history`, `candidate_sharing_grants` | SRS FR-076, FR-108–126; US-049–053, US-060, US-064 | CV optional at submission; both application CV references may be NULL while awaiting evidence; recruiter assessment requires a supplied, validated CV (PO-PACK-02). Rejection access policy (PO-PACK-01) is resolved; enforcement pending TL/Security/Privacy/QA. Discovery field visibility open (PO-PACK-09); general-purpose sharing deferred (DB2-OD-011). Draft, reconsideration link, offer deadline/extension and exact physical enforcement are not selected. |
| Assessments and results | `assessments`, `assessment_requirements`, `assessment_evidence`, `project_evaluations`, `assessment_results`, `scoring_configurations`, `scoring_configuration_versions` | SRS FR-032–051, FR-127–145, FR-150; US-013–021, US-033–034, US-048, US-054–057, US-062–064, US-067 | PO-PACK-02 requires a supplied/validated application CV before recruiter assessment; every assessment pins its exact CV version. Other assessment prerequisites/completeness rules remain. PO-PACK-03 comparison conflict remains; candidate challenge/projection storage and scoring taxonomy are unresolved. |
| Privacy, processing, notifications and audit | `privacy_requests`, `processing_activity_records`, `retention_records`, `ai_processing_jobs`, `notifications`, `audit_logs` | SRS FR-008, FR-158–169 and applicable privacy, security, audit and operational NFRs; US-025–028, US-068–072 | Retention/deletion, audit period, service objectives and operational controls remain open. Notification preferences in SRS FR-162 have no confirmed persisted representation in this inventory; investigate existing settings before any table proposal. Polymorphic references need integrity/orphan controls. |

The group map covers exactly 46 distinct physical tables. It is domain-level traceability, not proof that every proposed structure is necessary or that every requirement is fully implemented. Detailed column/key/constraint traceability and remaining gaps are recorded in HF-DB-MAP-001 v2.0. No table is added or removed by this addendum.

### 34.2 Conditional relationships, attributes and constraints

| Topic | Approved requirement | Current working-schema representation | Unresolved physical work / consequence |
|---|---|---|---|
| Project-to-evidence cardinality | One project may have multiple evidence records, preserving candidate and relevant CV-version ownership (FR-075; DB2-OD-030). | `candidate_projects.source_evidence_id` can point to one primary source; `cv_evidence` lacks a project association. This is insufficient as the only relationship. | Compare a candidate-project FK on evidence rows with a dedicated association relation. Validate composite candidate/CV-version FKs, evidence reuse, uniqueness and indexes. Keep 46 tables until a justified design and explicit inventory approval; a 47th table is only conditional. |
| Project name/description | Values may be absent; incomplete extraction may be retained, never fabricated, and is not automatically assessment-eligible (FR-075; DB2-OD-031). | Both columns are nullable. | Preserve nullability. Define workflow-specific completeness/evidence rules in application/assessment design; no fabricated default or absence inference. |
| Application CV | CV is optional at submission; a no-CV application awaits CV evidence and cannot be assessed until a CV is supplied and validated (FR-109/128; US-049; PO-PACK-02). | Application CV pair may be both NULL before CV supply or both present afterwards; assessment CV pair is required and exact version provenance is retained. | Technical Lead must validate nullable application keys, pair completeness, ownership/equality checks, update semantics and concurrency. No assessment may be created with a NULL CV pair. |
| Assessment context | Self-assessment uses an owned or explicitly authorized JD; recruiter assessment uses its authorized application/vacancy context and requires a supplied, validated application CV (DB2-OD-020, PO-PACK-02). | `assessment_type` distinguishes `candidate_self` and `recruiter_application`. Every assessment has an exact CV/version pair. Recruiter assessment additionally requires an independent application FK, a separate non-null application/candidate/vacancy/organisation context reference, ownership FKs and equality to the application CV snapshot. | Technical Lead must validate the separate keys and trigger/alternative cross-row enforcement, including concurrency and every write path. |
| Organisation creation and membership | Organisation membership/permissions are required; SRS FR-082 allows eligible-recruiter creation, but US-035 contains contradictory criteria and unresolved MVP status (PO-PACK-07). | Organisation, role, membership and invitation entities are proposed; initial creator role is not approved. | PO reconcile source conflict and invitation/role policy. Keep role catalogue and initial membership mechanics conditional; do not infer automatic creator ownership or verification. |
| Application uniqueness and lifecycle | At most one active application per candidate profile/vacancy; approved lifecycle edges, terminal outcomes, withdrawal, exceptional cancellation/reconsideration, offers and drafts are defined in decisions and requirements. | `applications`, `application_status_history` are present; app status values appear in §25. | TL must select concurrency/index/transaction and durable idempotency mechanisms. Offer deadline/extension and reconsideration linkage are not represented by a confirmed physical design. Draft persistence is separate from submitted status; no table/status is selected. No unconditional uniqueness that blocks new eligible applications. |
| Comparison and ranking | FR-138 marks candidate comparison Must; US-056 keeps priority pending and criteria unapproved (PO-PACK-03). | Existing assessment/result structures can store per-candidate outputs; no comparison/ranking persistence or role policy is selected. | Preserve the approved-source conflict. Do not infer ranking, sort-order, comparison roles or a new relation. PO reconciliation precedes final comparison acceptance criteria; physical design follows only if required. |
| Rejection access | SRS §5.7 and PO-PACK-01; HF-US-001 v2.1 US-050 | Final rejection ends ordinary recruiter review and assessment/supporting-evidence view/download; exceptional audit/legal access requires separate authorization. | No retention/deletion period is set. TL validates enforcement across endpoints, links, caches and queued work; Security/Privacy reviews exceptional purpose/roles and retention; QA supplies revocation tests. |
| Candidate assessment challenge | Candidate may challenge an own assessment; reviewer may uphold/correct/request new assessment, preserve prior versions and notify; no automatic application-state change. | Assessment/results and audit structures are present; dedicated challenge/projection mechanism is not selected. | Validate existing model for challenge linkage, restricted reviewer data and candidate-safe projection. A dedicated table is conditional; do not add to 46 without review/approval. |
| Notification preference | SRS FR-162 says users can manage supported notification preferences. | `notifications` stores delivered/persisted notifications; no explicit preference relation is identified. | Gap: determine whether an existing user preference/settings representation suffices. Only propose new attributes/table if required, traceable and separately reviewed; preserve inventory pending approval. |
| Tenant isolation | SRS FR-007, FR-061, FR-089 and NFR security requirements require authorized scope. DB2-OD-017 approves org membership/permissions and defers vacancy assignment. | Composite ownership FKs, service authorization and RLS coverage are proposed. | Membership alone is not candidate-data authorization. Security/Privacy must approve policy and data class; TL validate context-setting, roles, pooling, bypass and index/query coverage. This draft does not claim RLS tested or approved. |
| Retention, closure and audit | Requirements support personal-data requests, access controls and significant audit events; periods and disposition are open. | `privacy_requests`, `processing_activity_records`, `retention_records`, `audit_logs` are proposed. | Define periods, legal hold, erasure/anonymisation, backups, orphan handling and tamper protection with PO/Security/Privacy/TL. These tables do not imply a retention schedule or lawful basis. |

### 34.3 Attribute, key and inventory review limits

1. The 46 table names and the table groups above were reconciled to the current §5 inventory and §6–18 definitions. The 35/11 canonical/addition classification remains unverified and is not inferred from HF-DB-001 logical headings.
2. Approved nullable project fields are preserved. Application CV references may be NULL before CV evidence is supplied; the all-null/all-present rule, composite-key behavior and assessment/application version equality still require Technical Lead validation. A NULL application CV pair never permits assessment creation.
3. Required ownership invariants remain: evidence and structured CV data must bind to the candidate and exact CV version; vacancy belongs to an organisation; application candidate, organisation, vacancy and vacancy version must agree; CV identity/version must agree when present; assessment requirement/evidence must match its assessment source version; role/membership references must stay within the same organisation; sharing grants must identify exactly one recipient and cannot override revoked membership or account status.
4. The relationship summary in §31 is incomplete for approved project evidence cardinality and must be read with §33.3 and §34.2. It is a requirements-level one-to-many relationship; the physical keys/cardinality implementation remains open.
5. Section 25 lifecycle CHECK constraints, §26 RLS, triggers and index requirements are physical proposals. Product-approved state names/transitions do not approve PostgreSQL enum/CHECK/trigger/function choices. Security/Privacy approval is required for RLS/privilege policies; Technical Lead validation is required for key order, null semantics, cascade/delete actions, uniqueness, concurrency, indexes and trigger behavior.
6. Current 46-table inventory entries whose MVP necessity or approved policy is not established—such as MFA support, general candidate-sharing grants, invitation/role details, processing/retention tracking—remain conditional or future-supporting structures, not implied MVP feature approval. Do not add, remove or count a table differently without a traceable requirement, technical justification and authorized inventory decision.

### 34.4 Approval and readiness boundary

HF-SRS-001 v2.1 and HF-US-001 v2.2 are the current approved requirements baselines. This HF-DB-002 v1.5 is a requirements-aligned working document, not an approved physical schema. The following block final ERD/database approval: open PO-PACK-03 and PO-PACK-06–17 where they affect entity/relationship/attribute choice (especially PO-PACK-03/06/07/08/09/11/13), unresolved project evidence association, draft/challenge/offer/reconsideration persistence, notification preferences, Technical Lead validation of physical keys/constraints/indexes/transaction behavior, independent Security/Privacy review, and incomplete QA traceability. PO-PACK-01/02 policy is resolved, but enforcement and independent validation remain outstanding. D06 and other rendered diagrams remain proposals and must not be treated as validated physical ERDs. No DDL, migrations or implementation are authorized by this document.

**Revision note:** v1.5 carries forward the v1.4 schema without changing its 46-table list; adds explicit SRS/User Story traceability, conditional database decisions, physical gaps and approval boundaries; corrects requirements-facing statements for PO-PACK-01/02, organisation creation/initial role, project evidence cardinality, comparison and RLS status. PO-PACK-02 permits NULL application CV references only while awaiting evidence; every assessment requires an exact non-NULL validated CV version, with cross-row equality and concurrency subject to Technical Lead validation. No new table is selected and no Technical Lead approval is claimed.

**End of Document — HF-DB-002 v1.5**


