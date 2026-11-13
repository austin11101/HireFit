# HireFit — Database Integrity, Constraints and Tenant Isolation Specification

| Document Information | Details |
|---|---|
| Document ID | HF-DB-003 |
| Version | 1.0 |
| Status | Approved by Product Owner — Technical Lead and Security / Privacy Review Pending |
| Product | HireFit — AI-Powered CV & Job Matching Platform |
| Database | PostgreSQL 18 |
| Related Documents | HF-DB-001, HF-DB-002, HF-ARCH-001, HF-SEC-001, HF-ME-001 |
| Scope | Dual-sided MVP — Job Seekers and Recruiters |

---

## 1. Purpose

This specification defines the database-level integrity and isolation controls required to implement the approved HireFit physical database schema.

Its objectives are to ensure that:

- Records cannot reference unrelated or inconsistent entities.
- Recruiters cannot access another organisation's information.
- Candidate information remains private unless access is authorised.
- Applications preserve the exact CV and vacancy versions submitted.
- Assessment results remain traceable to their original evidence.
- Revoked memberships and sharing grants cannot authorise future access.
- Historical records cannot be silently altered.
- Database permissions and PostgreSQL Row-Level Security provide additional protection against application errors.

This document supplements HF-DB-002. It does not introduce a new product scope.

## 2. Integrity Enforcement Principles

HireFit will use multiple layers of enforcement.

| Layer | Responsibility |
|---|---|
| PostgreSQL constraints | Prevent invalid relationships and values |
| Foreign keys | Enforce referential integrity |
| Composite foreign keys | Enforce ownership and relationship consistency |
| Check constraints | Enforce valid states and combinations |
| Unique constraints | Prevent duplicate relationships |
| Database triggers | Enforce complex rules that declarative constraints cannot express |
| Row-Level Security | Restrict database row access |
| Laravel policies | Enforce application authorisation |
| Service-layer validation | Enforce workflow and business rules |
| Automated tests | Verify expected and prohibited behaviour |

No single layer is considered sufficient for all security requirements.

## 3. Primary Key and Relationship Standards

### 3.1 UUID primary keys

All primary keys must use PostgreSQL `UUID`.

Example:

```sql
CREATE TABLE example_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

UUIDs are identifiers, not authorisation credentials.

Knowing a UUID must never grant access to a record.

### 3.2 Composite uniqueness

Tables referenced through composite foreign keys must declare matching unique constraints.

For example:

```sql
ALTER TABLE organisation_roles
ADD CONSTRAINT uq_organisation_roles_org_id
UNIQUE (organisation_id, id);

ALTER TABLE cvs
ADD CONSTRAINT uq_cvs_id_candidate
UNIQUE (id, candidate_profile_id);

ALTER TABLE cv_versions
ADD CONSTRAINT uq_cv_versions_id_cv
UNIQUE (id, cv_id);

ALTER TABLE cv_extractions
ADD CONSTRAINT uq_cv_extractions_id_version
UNIQUE (id, cv_version_id);

ALTER TABLE vacancies
ADD CONSTRAINT uq_vacancies_id_org
UNIQUE (id, organisation_id);

ALTER TABLE vacancy_versions
ADD CONSTRAINT uq_vacancy_versions_id_vacancy
UNIQUE (id, vacancy_id);
```

These constraints enable PostgreSQL to enforce ownership relationships rather than relying exclusively on Laravel.

## 4. Organisation Membership Integrity

### 4.1 Membership role ownership

An organisation membership must reference a role belonging to the same organisation.

```sql
ALTER TABLE organisation_memberships
ADD CONSTRAINT fk_membership_organisation_role
FOREIGN KEY (organisation_id, role_id)
REFERENCES organisation_roles (organisation_id, id);
```

This prevents a membership in Organisation A from using a role belonging to Organisation B.

### 4.2 Membership uniqueness

```sql
ALTER TABLE organisation_memberships
ADD CONSTRAINT uq_membership_org_user
UNIQUE (organisation_id, user_id);
```

A user can have memberships in multiple organisations but cannot have duplicate membership records within the same organisation.

### 4.3 Membership status

```sql
ALTER TABLE organisation_memberships
ADD CONSTRAINT chk_membership_status
CHECK (
    membership_status IN (
        'invited',
        'active',
        'suspended',
        'revoked'
    )
);
```

Additional rules:

- Only active memberships authorise normal organisation access.
- Suspended and revoked memberships cannot access recruiter workspaces.
- Membership changes must be audited.
- Removing a membership must not automatically erase historical application or audit records.

## 5. Candidate and CV Ownership Integrity

### 5.1 CV ownership

A CV must belong to one candidate profile.

```sql
ALTER TABLE cvs
ADD CONSTRAINT fk_cvs_candidate
FOREIGN KEY (candidate_profile_id)
REFERENCES candidate_profiles (id);
```

The composite unique key on `(id, candidate_profile_id)` must be available for downstream ownership validation.

### 5.2 CV version ownership

```sql
ALTER TABLE cv_versions
ADD CONSTRAINT fk_cv_version_cv
FOREIGN KEY (cv_id)
REFERENCES cvs (id);
```

Version numbers must be unique per CV:

```sql
ALTER TABLE cv_versions
ADD CONSTRAINT uq_cv_version_number
UNIQUE (cv_id, version_number);
```

A CV version must not be reassigned to another candidate or CV.

### 5.3 Extraction ownership

Each extraction must reference an existing CV version.

```sql
ALTER TABLE cv_extractions
ADD CONSTRAINT fk_extraction_cv_version
FOREIGN KEY (cv_version_id)
REFERENCES cv_versions (id);
```

For evidence-level integrity, the extraction table must expose the composite unique key:

```sql
ALTER TABLE cv_extractions
ADD CONSTRAINT uq_extraction_id_cv_version
UNIQUE (id, cv_version_id);
```

The evidence table should include `cv_version_id` as a controlled ownership reference.

```sql
ALTER TABLE cv_evidence
ADD COLUMN cv_version_id UUID;

ALTER TABLE cv_evidence
ADD CONSTRAINT fk_evidence_extraction_version
FOREIGN KEY (cv_extraction_id, cv_version_id)
REFERENCES cv_extractions (id, cv_version_id);
```

The migration must populate this column from the referenced extraction before making it `NOT NULL`.

This prevents evidence from claiming an extraction belonging to a different CV version.

### 5.4 CV immutability

Uploaded CV versions must be immutable after successful processing.

Permitted changes include operational status updates and retention-related actions under controlled workflows.

The following must not be silently changed:

- Original file identity.
- File hash.
- Version number.
- Original upload metadata.
- Ownership.
- Extraction provenance.

Corrections must create a new CV version or a new extraction record as appropriate.

## 6. Application Snapshot Integrity

### 6.1 Application organisation ownership

An application must reference the organisation that owns its vacancy.

```sql
ALTER TABLE applications
ADD CONSTRAINT fk_application_vacancy_org
FOREIGN KEY (vacancy_id, organisation_id)
REFERENCES vacancies (id, organisation_id);
```

### 6.2 Vacancy version ownership

An application must reference a vacancy version belonging to the same vacancy.

```sql
ALTER TABLE applications
ADD CONSTRAINT fk_application_vacancy_version
FOREIGN KEY (submitted_vacancy_version_id, vacancy_id)
REFERENCES vacancy_versions (id, vacancy_id);
```

### 6.3 Submitted CV ownership

HF-DB-002 must be refined to include `submitted_cv_id` in `applications`.

This enables two linked constraints:

```sql
ALTER TABLE applications
ADD CONSTRAINT fk_application_cv
FOREIGN KEY (submitted_cv_id, candidate_profile_id)
REFERENCES cvs (id, candidate_profile_id);

ALTER TABLE applications
ADD CONSTRAINT fk_application_cv_version
FOREIGN KEY (submitted_cv_version_id, submitted_cv_id)
REFERENCES cv_versions (id, cv_id);
```

These constraints establish the relationship:

`Application → Candidate Profile → CV → Exact CV Version`

A candidate cannot submit another candidate's CV version through a manipulated request.

### 6.4 Application snapshot immutability

After submission, the following fields must be immutable:

- `candidate_profile_id`
- `organisation_id`
- `vacancy_id`
- `submitted_cv_id`
- `submitted_cv_version_id`
- `submitted_vacancy_version_id`
- `submitted_at`

Application status, withdrawal and other authorised lifecycle changes remain permitted.

If an application must be corrected because of a genuine operational error, the correction must follow a controlled and audited process.

### 6.5 Duplicate application policy

No database-level uniqueness rule for active applications is approved yet.

The following decisions remain open:

- Whether a candidate may submit multiple applications to the same vacancy.
- Whether withdrawal permits resubmission.
- Whether an organisation may reopen a previously closed application.
- Whether duplicate submissions should be blocked or flagged for review.

A unique partial index must not be introduced until these rules are approved.

## 7. Assessment Integrity

### 7.1 Assessment context validation

The shared `assessments` table must enforce mutually exclusive assessment contexts.

Illustrative PostgreSQL constraint:

```sql
ALTER TABLE assessments
ADD CONSTRAINT chk_assessment_context
CHECK (
    (
        assessment_context = 'candidate_self'
        AND job_description_version_id IS NOT NULL
        AND application_id IS NULL
        AND vacancy_version_id IS NULL
    )
    OR
    (
        assessment_context = 'recruiter_application'
        AND job_description_version_id IS NULL
        AND application_id IS NOT NULL
        AND vacancy_version_id IS NOT NULL
    )
);
```

This constraint validates reference combinations. It does not, by itself, prove that the referenced records belong to the same candidate or application.

### 7.2 Assessment-to-application consistency

For recruiter assessments, the database must ensure that:

- The assessment candidate is the candidate on the application.
- The assessment CV version is the submitted CV version.
- The vacancy version is the submitted vacancy version.
- The organisation is the organisation that owns the application.

The application table should expose an appropriate composite unique key:

```sql
ALTER TABLE applications
ADD CONSTRAINT uq_application_assessment_context
UNIQUE (
    id,
    candidate_profile_id,
    submitted_cv_version_id,
    submitted_vacancy_version_id,
    organisation_id
);
```

The recruiter assessment context should then reference this relationship through a composite foreign key.

The assessment schema must include `organisation_id` for recruiter assessments if this composite relationship is used. It must be `NULL` for candidate self-assessments.

This is a deliberate schema refinement to HF-DB-002.

### 7.3 Assessment requirement ownership

Every assessment requirement must belong to exactly one assessment.

```sql
ALTER TABLE assessment_requirements
ADD CONSTRAINT uq_requirement_id_assessment
UNIQUE (id, assessment_id);
```

Assessment requirement records must not be moved between assessments.

### 7.4 Assessment evidence integrity

Assessment evidence must satisfy all of the following:

1. The requirement belongs to the assessment.
2. The evidence belongs to the CV version used by that assessment.
3. The evidence is traceable to a valid extraction.
4. The evidence relationship is classified as direct or related.
5. Duplicate requirement/evidence relationships are rejected.

Recommended schema refinement:

- Add `assessment_id` and `cv_version_id` to `assessment_evidence`.
- Add a composite unique key to `assessment_requirements` on `(id, assessment_id)`.
- Add a composite unique key to `assessments` on `(id, cv_version_id)`.
- Add a composite foreign key from assessment evidence to the corresponding assessment requirement.
- Add a composite foreign key from assessment evidence to the assessment's CV version.
- Add a composite foreign key from assessment evidence to the CV evidence's CV version.

Illustrative duplicate prevention:

```sql
ALTER TABLE assessment_evidence
ADD CONSTRAINT uq_assessment_requirement_evidence
UNIQUE (assessment_requirement_id, cv_evidence_id);
```

The same provenance requirements apply to `project_evaluations`.

### 7.5 Project double-counting prevention

Project evaluations must prevent a single evidence item from being counted repeatedly for the same required project type in one assessment.

A suitable uniqueness rule should be implemented using a normalised required-project-type identifier.

If project types are free text in the initial implementation, normalisation must occur before persistence and duplicate evaluation checks must be performed transactionally.

Direct and related evidence must remain distinguishable.

### 7.6 Assessment immutability

Completed assessments must preserve:

- CV version.
- Vacancy or job-description version.
- Matching-engine version.
- Scoring-configuration version.
- Requirement snapshots.
- Evidence links.
- Category score breakdown.
- Overall score.
- Coverage and explanation data.

A new assessment must be created when a new version or scoring configuration is evaluated.

Completed assessment results must not be overwritten by later runs.

## 8. Sharing Grant Integrity

A sharing grant must specify exactly one recipient.

```sql
ALTER TABLE candidate_sharing_grants
ADD CONSTRAINT chk_sharing_single_recipient
CHECK (
    (
        recipient_organisation_id IS NOT NULL
        AND recipient_user_id IS NULL
    )
    OR
    (
        recipient_organisation_id IS NULL
        AND recipient_user_id IS NOT NULL
    )
);
```

Expiry validation:

```sql
ALTER TABLE candidate_sharing_grants
ADD CONSTRAINT chk_sharing_expiry
CHECK (
    expires_at IS NULL
    OR expires_at > granted_at
);
```

Additional controls:

- A grant must belong to the candidate who owns the referenced CV version.
- A grant must have a documented purpose and defined scope.
- An expired or revoked grant must not authorise future access.
- Revocation must be audited.
- A grant cannot override a suspended user account or revoked organisation membership.
- Access to an application must not automatically create a separate general-purpose sharing grant.

The backend must check grant status and expiry on every relevant access request.

## 9. PostgreSQL Row-Level Security

### 9.1 Purpose

PostgreSQL Row-Level Security (RLS) is recommended as defence in depth for organisation-owned data.

It supplements Laravel authorisation policies and helps prevent accidental cross-tenant queries.

RLS must not be treated as a replacement for server-side authentication and authorisation.

### 9.2 Tables considered for RLS

| Table | Isolation requirement |
|---|---|
| `vacancies` | Organisation-owned |
| `vacancy_versions` | Inherited from vacancy |
| `applications` | Organisation-scoped recruiter access and candidate-scoped access |
| `application_status_history` | Inherited from application |
| `organisation_memberships` | Organisation-scoped |
| `organisation_roles` | Organisation-scoped |
| `organisation_invitations` | Organisation-scoped |
| `candidate_sharing_grants` | Candidate and recipient-scoped |
| `assessments` | Candidate or authorised recruiter context |
| `assessment_requirements` | Inherited from assessment |
| `assessment_evidence` | Inherited from assessment |
| `project_evaluations` | Inherited from assessment |

Not every table should receive the same policy. Candidate-owned and organisation-owned records have different access paths.

### 9.3 Tenant context

The Laravel backend must establish tenant context only after authentication and organisation authorisation.

Illustrative transaction-local context:

```sql
SELECT set_config(
    'app.organisation_id',
    :authorised_organisation_id,
    true
);
```

The final argument makes the setting transaction-local.

Important requirements:

- Set tenant context inside a database transaction.
- Set it after verifying active membership and permissions.
- Do not use a client-supplied organisation ID as the authoritative value.
- Ensure every tenant-sensitive query executes within the correct transaction context.
- Reset or allow automatic transaction cleanup before connection reuse.
- Test connection pooling and rollback behaviour.

A custom PostgreSQL setting is not a cryptographically trusted identity. A database role that can execute arbitrary SQL can generally change a custom setting itself. Consequently, this RLS approach primarily protects against omitted tenant filters and ordinary application mistakes; it is not sufficient against compromise of the application database credentials or arbitrary SQL execution.

Stronger isolation against those threats would require additional database authorisation architecture and must be evaluated separately.

### 9.4 Example RLS policy

Illustrative policy for `vacancies`:

```sql
ALTER TABLE vacancies ENABLE ROW LEVEL SECURITY;

ALTER TABLE vacancies FORCE ROW LEVEL SECURITY;

CREATE POLICY vacancies_tenant_policy
ON vacancies
USING (
    organisation_id =
    NULLIF(
        current_setting('app.organisation_id', true),
        ''
    )::UUID
)
WITH CHECK (
    organisation_id =
    NULLIF(
        current_setting('app.organisation_id', true),
        ''
    )::UUID
);
```

When the tenant context is absent, the expression evaluates to `NULL`, and access is denied.

This policy is suitable for organisation-owned vacancy access. It must not be copied unchanged to candidate-owned tables or tables with multiple authorised access paths.

### 9.5 RLS role separation

The database must use separate roles for:

- Application runtime.
- Schema migrations.
- Database administration.
- Backup and recovery operations.
- Read-only monitoring where required.

The normal application runtime role must:

- Not own protected tables.
- Not have `BYPASSRLS`.
- Not have superuser privileges.
- Have only the permissions required for application operations.

Migration and administrative access must be restricted and audited.

## 10. Candidate Privacy and Access Enforcement

Candidate data requires a separate authorisation model from organisation-owned records.

### 10.1 Candidate-owned access

A candidate may access their own:

- Profile.
- CV records and versions.
- Extraction results intended for candidate use.
- Saved job descriptions.
- Self-assessments.
- Application history.

A candidate must not access another candidate's private records.

### 10.2 Recruiter access

A recruiter may access candidate information only when all applicable conditions are satisfied:

1. The recruiter is authenticated.
2. The organisation membership is active.
3. The required permission is present.
4. The application belongs to the organisation.
5. The candidate information is within the application's authorised scope.
6. No applicable restriction, withdrawal or revocation prevents the requested access.

Explicit sharing must be checked independently when access is based on a sharing grant.

### 10.3 Access revocation

When an application is withdrawn, a sharing grant is revoked or an organisation membership is removed:

- Future access must be recalculated immediately.
- Previously issued download links must expire or be invalidated where technically possible.
- Cached data must not remain available indefinitely.
- Existing records must be retained or deleted according to applicable retention requirements.
- Historical audit records must remain available to authorised personnel.

Withdrawal or revocation does not automatically mean that every record must be immediately deleted.

## 11. Check Constraints and Allowed Values

The following constraints must be implemented where relevant.

| Table | Field | Validation |
|---|---|---|
| `users` | `account_status` | Approved account statuses only |
| `candidate_profiles` | `profile_visibility` | `private` or approved visibility values |
| `organisation_memberships` | `membership_status` | Approved membership states |
| `cv_versions` | `version_number` | Greater than zero |
| `cv_versions` | `file_size_bytes` | Greater than zero and within configured upload limit |
| `cv_extractions` | `confidence_score` | Between 0 and 1 |
| `cv_evidence` | `confidence_score` | Between 0 and 1 |
| `vacancy_versions` | `salary_min` / `salary_max` | Minimum cannot exceed maximum |
| `applications` | `application_status` | Approved application states |
| `assessments` | `total_score` | Between 0 and 100 |
| `assessments` | `coverage_score` | Between 0 and 100 |
| `assessment_requirements` | `importance` | Mandatory, preferred or optional |
| `assessment_requirements` | `match_value` | Between 0 and 1 |
| `assessment_evidence` | `relevance_score` | Between 0 and 1 |
| `project_evaluations` | Component scores | Between 0 and 1 |

Application and assessment status transitions must additionally be enforced by the relevant Laravel domain services.

## 12. Indexing and Query Performance

The database must support the access patterns specified in HF-DB-002.

Additional rules:

- Index foreign-key columns where queries and joins require them.
- Use composite indexes that reflect real query filters and sort orders.
- Use partial indexes only where their predicates match stable, well-defined access patterns.
- Avoid unnecessary indexes on frequently updated columns.
- Evaluate JSONB indexes only for fields actually queried.
- Review `EXPLAIN ANALYZE` output for representative recruiter and candidate queries.
- Use pagination for large result sets.
- Avoid unbounded audit and application history queries.

Full-text search can initially use PostgreSQL facilities. A separate search service is not required for the initial database baseline.

## 13. Audit and Historical Record Integrity

Audit records must be append-only for normal application operations.

### 13.1 Audit restrictions

- The application runtime must not have permission to delete audit records.
- The application runtime must not update historical audit event content.
- Audit records must not contain passwords, tokens or complete CV contents.
- Sensitive read operations must be recorded.
- Support access must include a purpose and an auditable authorisation reference.

### 13.2 Database protection

Use restricted privileges and, where appropriate, triggers to reject ordinary updates and deletes to append-only records.

Database owners and privileged administrators remain technically capable of changing database records. Protection against privileged tampering requires additional operational controls, including restricted administration, monitoring and protected external audit retention.

## 14. Transaction and Concurrency Requirements

Critical workflows must execute within database transactions.

| Workflow | Transaction requirements |
|---|---|
| Application submission | Validate ownership, snapshot versions and create application |
| Application status change | Validate transition and append history |
| CV version creation | Create version and persist upload metadata consistently |
| Assessment persistence | Save assessment, requirements, evidence and results consistently |
| Sharing grant creation | Validate ownership and persist grant |
| Sharing revocation | Revoke grant and record audit event |
| Membership revocation | Change membership status and audit access removal |

Use appropriate locking or concurrency controls where simultaneous operations could create invalid states.

Examples include:

- Duplicate application submissions.
- Concurrent CV version creation.
- Simultaneous membership changes.
- Duplicate assessment processing.
- Concurrent status transitions.

External AI calls and object-storage uploads must not be held open inside long-running database transactions. Use asynchronous processing and controlled state transitions.

## 15. Database Security Requirements

The following controls are mandatory:

1. Application database credentials must be stored outside source control.
2. Production database access must use encrypted connections.
3. Database roles must follow least privilege.
4. Administrative credentials must not be used by the normal application runtime.
5. Production schema changes must use reviewed migrations.
6. Database backups must be encrypted and access-controlled.
7. Backup restoration must be tested.
8. Database logs must not expose sensitive personal information.
9. RLS policy changes must be covered by automated tests.
10. Security-relevant database access must be auditable.

## 16. Automated Integrity and Isolation Tests

### 16.1 Referential integrity

Tests must verify that:

- A membership cannot reference another organisation's role.
- A CV version cannot reference another CV.
- An extraction cannot reference a nonexistent CV version.
- CV evidence cannot reference an unrelated extraction version.
- An application cannot reference a vacancy owned by another organisation.
- An application cannot reference another candidate's CV.
- An application cannot reference a vacancy version from another vacancy.
- A recruiter assessment cannot reference an unrelated application.
- Assessment evidence cannot reference evidence from an unrelated CV version.

### 16.2 Tenant isolation

Tests must verify that:

- Organisation A cannot read Organisation B's vacancies.
- Organisation A cannot access Organisation B's applications.
- Organisation A cannot modify Organisation B's records.
- A suspended membership cannot access organisation data.
- A revoked membership cannot access organisation data.
- Missing tenant context denies protected access.
- Tenant context cannot leak between database transactions.
- A recruiter cannot gain access by manipulating organisation or resource UUIDs.

### 16.3 Candidate privacy

Tests must verify that:

- Candidate A cannot access Candidate B's private CV.
- A recruiter without an application or valid sharing grant cannot access private candidate data.
- A revoked sharing grant cannot authorise future access.
- A candidate cannot modify another candidate's assessment.
- Application withdrawal applies the approved access policy.
- Historical retention requirements remain enforced after access revocation.

### 16.4 Assessment integrity

Tests must verify that:

- Completed assessment results cannot be silently overwritten.
- Assessment versions retain the original scoring configuration.
- Direct and related evidence remain distinguishable.
- Duplicate project evidence is not counted twice.
- Not-assessable requirements are excluded according to the matching rules.
- Evidence provenance can be traced to a specific CV version.

## 17. Required Schema Refinements to HF-DB-002

The following changes are required before implementation.

| ID | Refinement | Reason |
|---|---|---|
| DB3-001 | Add composite unique key to `organisation_roles` | Enforce organisation-owned roles |
| DB3-002 | Add `submitted_cv_id` to `applications` | Enforce CV and candidate ownership |
| DB3-003 | Add composite unique keys to CV and extraction tables | Support provenance constraints |
| DB3-004 | Add `cv_version_id` to `cv_evidence` | Enforce extraction-to-version consistency |
| DB3-005 | Add composite application assessment context key | Enforce recruiter assessment consistency |
| DB3-006 | Add `organisation_id` to recruiter assessment context | Support organisation ownership validation |
| DB3-007 | Add `assessment_id` and `cv_version_id` to assessment evidence | Enforce evidence ownership |
| DB3-008 | Add corresponding provenance constraints to project evaluations | Prevent unrelated project evidence |
| DB3-009 | Add composite candidate ownership constraints to sharing grants | Prevent sharing another candidate's CV |
| DB3-010 | Define transaction-local tenant context | Support RLS implementation |

These refinements do not change the approved product direction. They make the physical schema more enforceable.

## 18. Implementation and Migration Order

Recommended implementation sequence:

| Phase | Work |
|---|---|
| 1 | Add composite unique constraints to foundational tables |
| 2 | Implement organisation and membership integrity |
| 3 | Implement CV ownership and extraction provenance |
| 4 | Implement application snapshot integrity |
| 5 | Implement assessment and evidence integrity |
| 6 | Implement sharing grant constraints |
| 7 | Establish application database roles and privileges |
| 8 | Implement tenant-context transaction handling |
| 9 | Introduce RLS policies for approved tables |
| 10 | Implement audit protections |
| 11 | Execute integrity, security and concurrency tests |
| 12 | Validate performance using representative queries |

RLS must be enabled only after the application transaction and connection lifecycle have been tested.

## 19. Outstanding Decisions

| ID | Decision | Recommendation |
|---|---|---|
| DB3-OD-001 | RLS coverage | Apply to organisation-owned records first, then assess candidate-access policies |
| DB3-OD-002 | RLS threat model | Treat RLS as defence in depth, not a defence against compromised application credentials |
| DB3-OD-003 | Candidate access through RLS | Use separate candidate and recruiter policies or controlled database functions |
| DB3-OD-004 | Audit tamper resistance | Restrict runtime access and consider external protected audit retention |
| DB3-OD-005 | Database partitioning | Defer until volume and query requirements justify it |
| DB3-OD-006 | Advanced search indexes | Begin with PostgreSQL native indexing and measure before adding complexity |
| DB3-OD-007 | Application resubmission | Resolve product rules before adding uniqueness constraints |

## 20. Approval Criteria

HF-DB-003 may be approved when:

- Composite relationships are validated.
- Application and assessment ownership is enforceable.
- Candidate and recruiter access paths are clearly defined.
- RLS coverage and limitations are understood.
- Runtime database permissions are defined.
- Audit and historical record protections are accepted.
- Integrity and isolation tests are specified.
- Required HF-DB-002 refinements are accepted.

## 21. Approval and Sign-Off

| Role | Name | Decision | Date |
|---|---|---|---|
| Product Owner | Austin Baloyi | Approved | 12 November 2026 |
| Technical Lead | Pending | Pending | Pending |
| Security / Privacy Reviewer | Pending | Pending | Pending |

**Document status:** Approved by Product Owner — Technical Lead and Security / Privacy Review Pending.