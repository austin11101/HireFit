# R12 proposed entity relationships

Design view v1.0. All edges are proposed; optional domain structures require final mapping and approval. See [physical definitions](HF-MVP-023-R12-PHYSICAL-SCHEMA-DESIGN.md) and [domain design](HF-MVP-023-R12-CV-APPLICATION-ASSESSMENT-DESIGN.md) for keys and lifecycle rules.

```mermaid
erDiagram
    users ||--o| candidate_profiles : owns
    users ||--o{ operator_authorities : appointed
    organisations ||--o{ organisation_roles : defines
    organisations ||--o{ organisation_memberships : contains
    users ||--o{ organisation_memberships : holds
    organisation_roles ||--o{ organisation_memberships : scopes
    organisation_roles ||--o{ role_permissions : grants
    permissions ||--o{ role_permissions : identifies
    organisations ||--o{ recovery_cases : scopes
    organisation_memberships ||--o{ recovery_cases : successor
    recovery_cases ||--o{ recovery_approvals : reviewed
    operator_authorities ||--o{ recovery_approvals : authorizes
    organisations ||--o{ organisation_ownership_events : records
    organisation_memberships ||--o{ organisation_ownership_events : owner
    recovery_cases o|--o| organisation_ownership_events : supports
    platform_permission_catalogue ||--o{ grant_requests : scopes
    grant_requests ||--o{ grant_approvals : reviewed
    operator_authorities ||--o{ grant_approvals : authorizes
    grant_requests ||--o| platform_grants : issues
    users ||--o{ operation_receipts : requests
    users o|--o{ audit_events : acts
```

Membership, role, recovery and ownership edges require composite organisation keys. An ownership event may reference a recovery case only for recovery. Approvals bind actor and authority purpose with composite keys. Grant renewal creates a new request referencing the prior grant. Current eligibility and independent approval are service checks under locks.

```mermaid
erDiagram
    candidate_profiles ||--o{ candidate_cvs : owns
    candidate_cvs ||--o{ candidate_cv_versions : versions
    organisations ||--o{ vacancies : owns
    vacancies ||--o{ vacancy_versions : versions
    candidate_profiles ||--o{ applications : submits
    vacancies ||--o{ applications : receives
    applications ||--o{ application_events : records
    applications ||--o{ application_cv_evidence : binds
    candidate_cv_versions ||--o{ application_cv_evidence : supplies
    applications ||--o{ assessments : evaluates
    candidate_profiles ||--o{ application_drafts : owns
    vacancies ||--o{ application_drafts : concerns
    candidate_cv_versions o|--o{ application_drafts : selected
    vacancy_versions ||--o{ assessments : sources
    application_cv_evidence ||--o{ assessments : sources
    assessments ||--o{ assessment_challenges : challenged
    candidate_profiles ||--o{ project_experiences : owns
    project_experiences ||--o{ project_evidence : relates
```

Domain relationships are conceptual proposals pending complete composite-key and target mapping. Draft persistence and evidence association physical representation require approval. No automatic migration from demo actors or historical records is implied.
