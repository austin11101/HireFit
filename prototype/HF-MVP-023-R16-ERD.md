# R16 proposed physical ERD v1.2

Each edge identifies a declared reference by its child columns. Optional edges include partial nullable composite pointers. Authorization and current eligibility require separate checks. Repeated nodes connect domain views. See the [inventory](HF-MVP-023-R16-46-TABLE-RECONCILIATION.md) for exact tuples.

## Identity

~~~mermaid
erDiagram
    users
    candidate_profiles
    users ||--o| candidate_profiles : "user_id"
    candidate_cvs |o--o| candidate_profiles : "id, selected_cv_id"
~~~

## Grants

~~~mermaid
erDiagram
    operator_authorities
    users ||--o{ operator_authorities : "user_id"
    platform_permission_catalogue
    grant_requests
    users ||--o{ grant_requests : "requester_id"
    users ||--o{ grant_requests : "recipient_id"
    platform_permission_catalogue ||--o{ grant_requests : "permission_key"
    platform_grants |o--o{ grant_requests : "prior_grant_id"
    grant_approvals
    grant_requests ||--o{ grant_approvals : "request_id"
    users ||--o{ grant_approvals : "approver_id"
    operator_authorities ||--o{ grant_approvals : "authority_id, approver_id, authority_purpose"
    grant_requests ||--o{ grant_approvals : "request_id, approved_hash"
    platform_grants
    grant_requests ||--o| platform_grants : "request_id"
    users |o--o{ platform_grants : "revoked_by"
    operator_authorities |o--o{ platform_grants : "revocation_authority_id, revoked_by, revocation_purpose"
~~~

## Tenant

~~~mermaid
erDiagram
    organisations
    users ||--o{ organisations : "created_by"
    organisation_roles
    organisations ||--o{ organisation_roles : "organisation_id"
    permissions
    role_permissions
    permissions ||--o{ role_permissions : "permission_key"
    organisation_roles ||--o{ role_permissions : "organisation_id, role_id"
    organisation_memberships
    organisations ||--o{ organisation_memberships : "organisation_id"
    users ||--o{ organisation_memberships : "user_id"
    organisation_roles ||--o{ organisation_memberships : "organisation_id, role_id"
    recovery_cases
    organisations ||--o{ recovery_cases : "organisation_id"
    users ||--o{ recovery_cases : "requester_id"
    organisation_memberships ||--o{ recovery_cases : "organisation_id, successor_membership_id"
    recovery_approvals
    recovery_cases ||--o{ recovery_approvals : "case_id"
    users ||--o{ recovery_approvals : "approver_id"
    operator_authorities ||--o{ recovery_approvals : "authority_id, approver_id, authority_purpose"
    organisation_ownership_events
    organisations ||--o{ organisation_ownership_events : "organisation_id"
    users ||--o{ organisation_ownership_events : "actor_id"
    organisation_memberships ||--o{ organisation_ownership_events : "organisation_id, membership_id"
    recovery_cases |o--o| organisation_ownership_events : "organisation_id, recovery_case_id, membership_id"
~~~

## Controls

~~~mermaid
erDiagram
    operation_receipts
    users ||--o{ operation_receipts : "actor_id"
    audit_events
    users |o--o{ audit_events : "actor_id"
~~~

## CV

~~~mermaid
erDiagram
    candidate_cvs
    candidate_profiles ||--o{ candidate_cvs : "candidate_profile_id"
    candidate_cv_versions |o--o| candidate_cvs : "candidate_profile_id, id, current_version_id"
    candidate_cv_versions
    candidate_cvs ||--o{ candidate_cv_versions : "candidate_profile_id, cv_id"
    project_experiences
    candidate_cv_versions ||--o{ project_experiences : "candidate_profile_id, cv_version_id"
    project_evidence
    project_experiences ||--o{ project_evidence : "candidate_profile_id, cv_version_id, project_id"
~~~

## Vacancy

~~~mermaid
erDiagram
    vacancies
    organisations ||--o{ vacancies : "organisation_id"
    vacancy_versions |o--o| vacancies : "organisation_id, id, current_version_id"
    vacancy_versions
    vacancies ||--o{ vacancy_versions : "organisation_id, vacancy_id"
~~~

## Application

~~~mermaid
erDiagram
    applications
    candidate_profiles ||--o{ applications : "candidate_profile_id"
    users |o--o{ applications : "reconsideration_authorizer_id"
    vacancies ||--o{ applications : "organisation_id, vacancy_id"
    applications |o--o{ applications : "candidate_profile_id, vacancy_id, reconsideration_of_id"
    application_drafts
    candidate_profiles ||--o{ application_drafts : "candidate_profile_id"
    vacancies ||--o{ application_drafts : "organisation_id, vacancy_id"
    candidate_cv_versions |o--o{ application_drafts : "candidate_profile_id, cv_version_id"
    application_cv_evidence
    applications ||--o{ application_cv_evidence : "candidate_profile_id, application_id"
    candidate_cv_versions ||--o{ application_cv_evidence : "candidate_profile_id, cv_version_id"
    application_events
    applications ||--o{ application_events : "application_id"
    users |o--o{ application_events : "actor_id"
~~~

## Assessment

~~~mermaid
erDiagram
    assessments
    assessments |o--o| assessments : "application_id, previous_assessment_id, previous_version"
    assessments |o--o| assessments : "application_id, previous_assessment_id"
    application_cv_evidence ||--o{ assessments : "application_id, candidate_profile_id, cv_version_id"
    vacancy_versions ||--o{ assessments : "organisation_id, vacancy_id, vacancy_version_id"
    applications ||--o{ assessments : "organisation_id, vacancy_id, candidate_profile_id, application_id"
    assessment_challenges |o--o| assessments : "previous_assessment_id, source_challenge_id"
    assessment_challenges
    assessments ||--o{ assessment_challenges : "assessment_id"
    users ||--o{ assessment_challenges : "actor_id"
    users |o--o{ assessment_challenges : "reviewer_id"
~~~

## Self assessment

~~~mermaid
erDiagram
    job_descriptions
    candidate_profiles ||--o{ job_descriptions : "owner_profile_id"
    job_description_versions
    job_descriptions ||--o{ job_description_versions : "job_description_id"
    job_description_authorizations
    candidate_profiles ||--o{ job_description_authorizations : "candidate_profile_id"
    job_description_versions ||--o{ job_description_authorizations : "jd_version_id"
    self_assessments
    candidate_profiles ||--o{ self_assessments : "candidate_profile_id"
    job_description_versions |o--o{ self_assessments : "jd_version_id"
    candidate_cv_versions ||--o{ self_assessments : "candidate_profile_id, cv_version_id"
    job_description_authorizations |o--o{ self_assessments : "candidate_profile_id, jd_version_id, authorization_id"
    vacancy_versions |o--o{ self_assessments : "organisation_id, vacancy_id, vacancy_version_id"
~~~


## Additional version bindings

~~~mermaid
erDiagram
    vacancy_versions ||--o{ applications : submitted_version
    job_descriptions ||--o{ job_description_versions : owner_pair
    job_description_versions |o--o{ self_assessments : owned_version
    assessment_challenges |o--o| assessments : eligible_outcome
~~~

These additional keys constrain existing relationships. The challenge outcome must permit a change. Ownership is mandatory for a saved description without a sharing authorization.

## Approval bindings

Each pair of review edges requires both distinct purposes for one request or recovery case. Recovery references apply only to recovery events.

~~~mermaid
erDiagram
    recovery_cases ||--o{ recovery_approvals : "case_id, case_hash"
    grant_requests ||--o{ grant_approvals : "request_id, requester_id, recipient_id"
    grant_requests ||--o| platform_grants : "request_id, starts_at, expires_at, required_status"
    grant_approvals ||--o| platform_grants : "request_id, authorizer"
    grant_approvals ||--o| platform_grants : "request_id, second_review"
    recovery_cases |o--o| organisation_ownership_events : "recovery_case_id, required_status"
    recovery_approvals |o--o| organisation_ownership_events : "recovery_case_id, recovery_authorizer"
    recovery_approvals |o--o| organisation_ownership_events : "recovery_case_id, second_review"
~~~
