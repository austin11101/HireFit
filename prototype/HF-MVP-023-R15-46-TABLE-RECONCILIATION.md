# R15 scope register v1.1

46 baseline names, 33 proposed tables, 12 identical names, 34 baseline-only names and 21 draft-only names. Identical names do not imply parity. No change to HF-DB-002. The [R14 comparison](HF-MVP-023-R14-46-TABLE-RECONCILIATION.md) retains the source sections, omitted columns and business trace. The rows below settle the proposed local scope only.

| Baseline | Decision | Boundary |
|---|---|---|
| B01, B07 | Retain users and private profiles | Bigint local keys match Laravel. Require explicit names at onboarding and never split display names. Profile visibility stays private. No UUID conversion or existing-account import. |
| B02–06 | Defer provider-specific tables | R11 file sessions, no reset, MFA or token persistence approval implied |
| B08–10, B12, B21–24 | Defer normalized extraction and taxonomy | No general CV evidence or structured history parity. Project evidence references alone cannot replace extraction. |
| B11, B19–20 | project_experiences, candidate_cvs, candidate_cv_versions | project_evidence adds multiple owner/version-bound associations. Profile selection replaces default flag. |
| B13–17 | Retain tenant tables with reduced metadata and key-based permissions | Explicit membership only. No invitations (B18). |
| B25–26, B28–29 | job_descriptions, job_description_versions, vacancies, vacancy_versions | Immutable snapshots. Defer B27/B30 normalized requirements. Version authorization is limited to JD use and cannot replace B33 candidate sharing, which stays excluded. |
| B31–32 | applications and application_events | Separate application_drafts and application_cv_evidence distinguish private drafts, optional submission and later evidence. Submission pins vacancy version. |
| B34–38 | assessments and self_assessments separate purposes, assessment_challenges records disputes | JSON source, evidence and result snapshots partially cover B35–38. No normalized evaluation or comparison. |
| B39–40 | Defer catalogue | Record exact scoring version and complete configuration in immutable snapshot. No weight changes. |
| B41–45 | Defer governance, jobs and notifications | No disposal, worker or notification capability follows. |
| B46 | audit_events | Minimal references. No unrestricted audit reads. |

Technical additions implement PO-DEC-002/003. operator_authorities and platform_permission_catalogue separate mandates from permissions. grant_requests, grant_approvals and platform_grants separate intent, independent review and effective access. recovery_cases, recovery_approvals and organisation_ownership_events preserve independently authorized succession. operation_receipts binds retries to the authorized operation. job_description_authorizations binds private sharing evidence. No role or scope activation.

## Exact draft scope

### 2027_01_01_000000_create_canonical_users.php

users

[Exact definitions and dependencies](verification/r15-migrations/2027_01_01_000000_create_canonical_users.php)

### 2027_01_01_000001_add_account_lifecycle.php

Alter users lifecycle

[Exact definitions and dependencies](verification/r15-migrations/2027_01_01_000001_add_account_lifecycle.php)

### 2027_01_01_000002_create_identity_and_authority.php

candidate_profiles, operator_authorities, platform_permission_catalogue

[Exact definitions and dependencies](verification/r15-migrations/2027_01_01_000002_create_identity_and_authority.php)

### 2027_01_01_000003_create_organisation_boundaries.php

organisations, organisation_roles, permissions, role_permissions, organisation_memberships, recovery_cases, recovery_approvals

[Exact definitions and dependencies](verification/r15-migrations/2027_01_01_000003_create_organisation_boundaries.php)

### 2027_01_01_000004_create_grant_lifecycle.php

grant_requests, grant_approvals, platform_grants

[Exact definitions and dependencies](verification/r15-migrations/2027_01_01_000004_create_grant_lifecycle.php)

### 2027_01_01_000005_create_ownership_events_and_audit.php

organisation_ownership_events, operation_receipts, audit_events

[Exact definitions and dependencies](verification/r15-migrations/2027_01_01_000005_create_ownership_events_and_audit.php)

### 2027_01_01_000006_create_cv_and_vacancy_versions.php

candidate_cvs, candidate_cv_versions, vacancies, vacancy_versions, project_experiences, project_evidence

[Exact definitions and dependencies](verification/r15-migrations/2027_01_01_000006_create_cv_and_vacancy_versions.php)

### 2027_01_01_000007_create_application_and_assessment_history.php

applications, application_drafts, application_cv_evidence, application_events, assessments, assessment_challenges, job_descriptions, job_description_versions, job_description_authorizations, self_assessments

[Exact definitions and dependencies](verification/r15-migrations/2027_01_01_000007_create_application_and_assessment_history.php)
