# R14 proposed physical inventory v1.0

**33 distinct draft tables against 46 working concepts.** This scope covers the identity, authority, tenancy, application and assessment paths. The narrower scope leaves structured extraction, taxonomy, authentication support and governance gaps. It also adds separate authority, approval, history and replay records required by PO-DEC-002/003. It cannot supersede HF-DB-002 v1.5 without review.

R12 ERD nodes missing in source: none. New nodes since R12: job_description_authorizations, job_description_versions, job_descriptions, self_assessments. Each draft table appears in the [R14 ERD](HF-MVP-023-R14-ERD.md).

## Baseline disposition

B identifiers retain the §5 order. Exact names do not establish equivalent constraints. Column differences below compare names, including renames. Baseline types and relationships remain in the cited sections of [HF-DB-002 v1.5](../docs/HF-DB-002%20—%20Physical%20PostgreSQL%20Database%20Schema%20v1.5.md). The R14 bigint proposal diverges from baseline UUIDs. No deployed user key was observed in R12.

| ID | Baseline | Purpose | Draft disposition | Baseline columns absent by name |
|---|---|---|---|---|
| B01 | users §6.1 | Identity · shared account | Compare users | See type and key review |
| B02 | sessions §6.2 | Authentication session persistence | Outside draft · file sessions; no table | Entire relation |
| B03 | password_reset_tokens §6.3 | Password reset token persistence | Outside draft · not specified | Entire relation |
| B04 | email_verification_tokens §6.4 | Verification token persistence | Outside draft · not specified | Entire relation |
| B05 | user_mfa_methods §6.5 | MFA enrollment | Outside draft · not specified | Entire relation |
| B06 | user_recovery_codes §6.6 | MFA recovery | Outside draft · not specified | Entire relation |
| B07 | candidate_profiles §7.1 | Candidate-owned profile/capabilities | Compare candidate_profiles | first_name, last_name, phone_number, professional_title, location, profile_visibility |
| B08 | cv_skills §7.2 | Skills evidenced by a CV | Outside draft · not specified | Entire relation |
| B09 | cv_employment_history §7.3 | Structured employment | Outside draft · not specified | Entire relation |
| B10 | cv_education_history §7.4 | Structured education | Outside draft · not specified | Entire relation |
| B11 | candidate_projects §7.6 | Structured project experience | Compare project_experiences | project_type_id, project_name, project_description, candidate_role, contribution_description, complexity_level, project_start_date, project_end_date, is_ongoing, source_type, source_evidence_id, candidate_edited_at, confidence_score, created_at, updated_at |
| B12 | project_types §7.5 | Project taxonomy | Outside draft · not specified | Entire relation |
| B13 | organisations §8.1 | Employer tenant | Compare organisations | legal_name, registration_number, organisation_type, industry, website, contact_email, contact_phone, country_code, organisation_status, updated_at |
| B14 | permissions §8.2 | Permission catalogue | Compare permissions | id, name, slug, description, created_at, updated_at |
| B15 | organisation_roles §8.3 | Tenant-scoped roles | Compare organisation_roles | name, slug, description, is_system_role, created_at, updated_at |
| B16 | role_permissions §8.4 | Role/permission junction | Compare role_permissions | permission_id, created_at |
| B17 | organisation_memberships §8.5 | User membership and tenant role | Compare organisation_memberships | membership_status, invited_at, created_at, updated_at |
| B18 | organisation_invitations §8.6 | Organisation onboarding | Outside draft · not specified | Entire relation |
| B19 | cvs §9.1 | Candidate CV identity | Compare candidate_cvs | title, is_default, status |
| B20 | cv_versions §9.2 | Immutable CV file/input version | Compare candidate_cv_versions | version_number, original_filename, storage_disk, storage_path, mime_type, file_size_bytes, file_hash, uploaded_at, processing_status |
| B21 | cv_extractions §9.3 | Extraction run and provenance | Outside draft · not specified | Entire relation |
| B22 | cv_evidence §9.4 | Source evidence items | Outside draft · project_evidence only; general evidence missing | Entire relation |
| B23 | technologies §10.1 | Technology catalogue | Outside draft · not specified | Entire relation |
| B24 | candidate_project_technologies §10.2 | Project/technology junction | Outside draft · not specified | Entire relation |
| B25 | saved_job_descriptions §11.1 | Candidate-owned saved JD identity | Compare job_descriptions | user_id, title, source_name, source_url, status, updated_at |
| B26 | job_description_versions §11.2 | Immutable JD versions | Compare job_description_versions | saved_job_description_id, version_number, raw_description, normalised_description, content_hash |
| B27 | job_description_requirements §11.3 | Normalized JD requirements | Outside draft · not specified | Entire relation |
| B28 | vacancies §12.1 | Organisation vacancy identity | Compare vacancies | title, reference_code, created_by_user_id, published_at, closed_at, created_at, updated_at |
| B29 | vacancy_versions §12.2 | Immutable vacancy versions | Compare vacancy_versions | version_number, title, description, location, employment_type, workplace_type, salary_min, salary_max, currency_code, requirements_summary, published_at |
| B30 | vacancy_requirements §12.3 | Normalized vacancy requirements | Outside draft · vacancy snapshot only | Entire relation |
| B31 | applications §13.1 | Candidate application and submitted snapshots | Compare applications | submitted_vacancy_version_id, application_status, withdrawn_at, created_at, updated_at |
| B32 | application_status_history §13.2 | Append-only status history | Compare application_events | previous_status, new_status, changed_by_user_id, reason, changed_at |
| B33 | candidate_sharing_grants §14.1 | Explicit scoped sharing | Outside draft · not specified | Entire relation |
| B34 | assessments §15.1 | Assessment context and lifecycle | Compare assessments | cv_id, assessment_type, job_description_version_id, scoring_configuration_version_id, matching_engine_version, assessment_status, started_at, completed_at, updated_at |
| B35 | assessment_requirements §15.2 | Assessment requirement snapshot | Outside draft · not specified | Entire relation |
| B36 | assessment_evidence §15.3 | Requirement-to-evidence links | Outside draft · application_cv_evidence (partial; scoring evidence missing) | Entire relation |
| B37 | project_evaluations §15.4 | Project-level evaluation results | Outside draft · not specified | Entire relation |
| B38 | assessment_results §15.5 | Overall score/explanation/recommendations | Outside draft · assessments.result JSON (partial) | Entire relation |
| B39 | scoring_configurations §16.1 | Scoring configuration identity | Outside draft · not specified | Entire relation |
| B40 | scoring_configuration_versions §16.2 | Versioned scoring parameters | Outside draft · scoring_version string only; version catalogue missing | Entire relation |
| B41 | privacy_requests §17.1 | Data subject request tracking | Outside draft · not specified | Entire relation |
| B42 | processing_activity_records §17.2 | Processing governance records | Outside draft · not specified | Entire relation |
| B43 | retention_records §17.3 | Retention action tracking | Outside draft · not specified | Entire relation |
| B44 | ai_processing_jobs §18.1 | Async processing lifecycle | Outside draft · not specified | Entire relation |
| B45 | notifications §18.2 | User notification persistence | Outside draft · not specified | Entire relation |
| B46 | audit_logs §18.3 | Security and sensitive-action audit | Compare audit_events | actor_user_id, organisation_id, subject_type, subject_id, authentication_reference, ip_address, user_agent, metadata |

## Review findings

The initial identity uses bigint throughout. The working specification uses UUID and several baseline catalogues use surrogate keys where this draft uses text. Do not combine these definitions without explicit key review. File sessions, file cache and synchronous queue configuration explain why infrastructure tables cannot be inferred from Laravel defaults. CandidateProfileStore and DemoActor use prototype identity. The candidate profile row represents ownership and cannot alone persist editable sections. Application and scoring snapshots require explicit review of exact submission-time versions and immutable configuration. No separate baseline proposal is approved for removal.

The profile selection and CV current-version references, vacancy current-version pointer, grant renewal and previous-assessment challenge link require later FK installation after both targets exist. The two predecessor FKs overlap. Keep the version-aware triple when reviewing simplification. Nullable job-description permission must be backed by server verification of ownership or current sharing. No omitted catalogue or permission defaults to enabled.

## Draft dictionary

For every D entry, Database Architect and Technical Lead design review and independent QA/Security approval remain pending. PHP references identify affected components, including demo paths. They do not prove integration. Each definition gives types, nullable columns (absence of NOT NULL except primary keys), key targets, checks and indexes. PostgreSQL supplies unique and primary key indexes. Dependencies follow REFERENCES, with ALTER operations after target creation. No undeclared constraint is assumed.

### D01 · users

Identity; shared account · Identity · PO-DEC-003 D5. Account-private · pending to explicit eligibility · audit status and ownership changes. Related code in User.php / SessionAuthController / CandidateProfileStore.

[Migration 000000](verification/r14-migrations/2027_01_01_000000_create_canonical_users.php) Also 000001 lifecycle.

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, name varchar(255) NOT NULL, email varchar(255) NOT NULL UNIQUE CHECK(email=lower(btrim(email))), last_login_at timestamptz, email_verified_at timestamptz, password varchar(255) NOT NULL, remember_token varchar(100), created_at timestamptz NOT NULL, updated_at timestamptz NOT NULL
ALTER TABLE users ADD COLUMN account_status varchar(20) NOT NULL DEFAULT 'pending', ADD COLUMN session_generation bigint NOT NULL DEFAULT 0 CHECK (session_generation >= 0), ADD CONSTRAINT users_status_check CHECK (account_status IN ('pending','active','suspended','closed'))
~~~

### D02 · candidate_profiles

Candidate-owned profile/capabilities · Identity · PO-DEC-003 D5. Account-private · pending to explicit eligibility · audit status and ownership changes. Related code in User.php / SessionAuthController / CandidateProfileStore.

[Migration 000002](verification/r14-migrations/2027_01_01_000002_create_identity_and_authority.php) Also 000006 selected CV pointer.

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, user_id bigint NOT NULL UNIQUE REFERENCES users(id) ON DELETE RESTRICT ON UPDATE RESTRICT, visibility varchar(20) NOT NULL DEFAULT 'private' CHECK (visibility = 'private'), onboarded_at timestamptz NOT NULL, professional_summary text, contact_phone varchar(40), revision bigint NOT NULL DEFAULT 1 CHECK (revision > 0), created_at timestamptz NOT NULL, updated_at timestamptz NOT NULL
ALTER TABLE candidate_profiles ADD COLUMN selected_cv_id bigint, ADD FOREIGN KEY(id,selected_cv_id) REFERENCES candidate_cvs(candidate_profile_id,id)
~~~

### D03 · operator_authorities

Time-bounded external appointments · Grants · PO-DEC-002 D1–3 and PO-DEC-003 D1–2. Restricted platform · request, dual approval, expiry and revocation · audit attempts. Related code in AccountWorkspacePolicy.

[Migration 000002](verification/r14-migrations/2027_01_01_000002_create_identity_and_authority.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, user_id bigint NOT NULL REFERENCES users(id) ON DELETE RESTRICT ON UPDATE RESTRICT, purpose varchar(40) NOT NULL CHECK (purpose IN ('grant_authorize','grant_approve','emergency_revoke','org_create','org_recover','recovery_approve','account_status')), external_approval_ref varchar(160) NOT NULL, starts_at timestamptz NOT NULL, expires_at timestamptz NOT NULL, revoked_at timestamptz, UNIQUE (id,user_id,purpose), CHECK (expires_at > starts_at), CHECK (revoked_at IS NULL OR revoked_at >= starts_at)
CREATE INDEX operator_authority_lookup ON operator_authorities(user_id,purpose,expires_at)
~~~

### D04 · platform_permission_catalogue

Explicit disabled platform scopes · Grants · PO-DEC-002 D1–3 and PO-DEC-003 D1–2. Restricted platform · request, dual approval, expiry and revocation · audit attempts. Related code in AccountWorkspacePolicy.

[Migration 000002](verification/r14-migrations/2027_01_01_000002_create_identity_and_authority.php)

~~~sql
permission_key varchar(100) PRIMARY KEY, purpose varchar(255) NOT NULL, resource_scope varchar(100) NOT NULL
ALTER TABLE platform_permission_catalogue ADD CHECK(permission_key IN ('platform.health.read','platform.audit.read_redacted'))
~~~

### D12 · grant_requests

Immutable request and renewal binding · Grants · PO-DEC-002 D1–3 and PO-DEC-003 D1–2. Restricted platform · request, dual approval, expiry and revocation · audit attempts. Related code in AccountWorkspacePolicy.

[Migration 000004](verification/r14-migrations/2027_01_01_000004_create_grant_lifecycle.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, requester_id bigint NOT NULL REFERENCES users(id), recipient_id bigint NOT NULL REFERENCES users(id), permission_key varchar(100) NOT NULL REFERENCES platform_permission_catalogue(permission_key), scope_ref varchar(160) NOT NULL, requested_at timestamptz NOT NULL, requested_start timestamptz NOT NULL, requested_expiry timestamptz NOT NULL, reason_ref varchar(160) NOT NULL, request_hash char(64) NOT NULL, prior_grant_id bigint, status varchar(20) NOT NULL CHECK(status IN ('pending','issued','cancelled')), CHECK(requested_expiry > requested_start AND requested_expiry <= requested_start + interval '60 minutes')
ALTER TABLE grant_requests ADD FOREIGN KEY(prior_grant_id) REFERENCES platform_grants(id)
CREATE INDEX recipient_permissions ON grant_requests(recipient_id,permission_key)
CREATE INDEX grant_requester ON grant_requests(requester_id)
CREATE INDEX grant_prior ON grant_requests(prior_grant_id)
ALTER TABLE grant_requests ADD UNIQUE(id,request_hash)
~~~

### D13 · grant_approvals

Separate mandate approvals · Grants · PO-DEC-002 D1–3 and PO-DEC-003 D1–2. Restricted platform · request, dual approval, expiry and revocation · audit attempts. Related code in AccountWorkspacePolicy.

[Migration 000004](verification/r14-migrations/2027_01_01_000004_create_grant_lifecycle.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, request_id bigint NOT NULL REFERENCES grant_requests(id), approver_id bigint NOT NULL REFERENCES users(id), authority_id bigint NOT NULL, authority_purpose varchar(40) NOT NULL CHECK(authority_purpose IN ('grant_authorize','grant_approve')), approved_hash char(64) NOT NULL, approved_at timestamptz NOT NULL, UNIQUE(request_id,approver_id), UNIQUE(request_id,authority_purpose), FOREIGN KEY(authority_id,approver_id,authority_purpose) REFERENCES operator_authorities(id,user_id,purpose)
CREATE INDEX grant_authority ON grant_approvals(authority_id,approver_id,authority_purpose)
ALTER TABLE grant_approvals ADD FOREIGN KEY(request_id,approved_hash) REFERENCES grant_requests(id,request_hash)
~~~

### D14 · platform_grants

Issued interval and revocation record · Grants · PO-DEC-002 D1–3 and PO-DEC-003 D1–2. Restricted platform · request, dual approval, expiry and revocation · audit attempts. Related code in AccountWorkspacePolicy.

[Migration 000004](verification/r14-migrations/2027_01_01_000004_create_grant_lifecycle.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, request_id bigint NOT NULL UNIQUE REFERENCES grant_requests(id), starts_at timestamptz NOT NULL, expires_at timestamptz NOT NULL, revoked_at timestamptz, revoked_by bigint REFERENCES users(id), revocation_authority_id bigint, revocation_purpose varchar(40) CHECK(revocation_purpose IN ('emergency_revoke','grant_authorize')), FOREIGN KEY(revocation_authority_id,revoked_by,revocation_purpose) REFERENCES operator_authorities(id,user_id,purpose) MATCH FULL, CHECK(expires_at > starts_at AND expires_at <= starts_at + interval '60 minutes'), CHECK((revoked_at IS NULL) = (revoked_by IS NULL)), CHECK(revoked_at IS NULL OR revoked_at >= starts_at)
CREATE INDEX grant_expiry ON platform_grants(expires_at)
~~~

### D05 · organisations

Employer tenant · Tenant · PO-DEC-002 D4 and NFR-013. Organisation confidential · active membership checked on use · audit changes and disputes. Related code in ApplicationAccess / RecruitmentController.

[Migration 000003](verification/r14-migrations/2027_01_01_000003_create_organisation_boundaries.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, name varchar(255) NOT NULL, status varchar(20) NOT NULL CHECK(status IN ('active','suspended','closed')), created_by bigint NOT NULL REFERENCES users(id), created_at timestamptz NOT NULL
CREATE INDEX org_creator ON organisations(created_by)
~~~

### D06 · organisation_roles

Tenant-scoped roles · Tenant · PO-DEC-002 D4 and NFR-013. Organisation confidential · active membership checked on use · audit changes and disputes. Related code in ApplicationAccess / RecruitmentController.

[Migration 000003](verification/r14-migrations/2027_01_01_000003_create_organisation_boundaries.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, organisation_id bigint NOT NULL REFERENCES organisations(id), role_key varchar(100) NOT NULL, UNIQUE(organisation_id,id), UNIQUE(organisation_id,role_key)
~~~

### D07 · permissions

Permission catalogue · Tenant · PO-DEC-002 D4 and NFR-013. Organisation confidential · active membership checked on use · audit changes and disputes. Related code in ApplicationAccess / RecruitmentController.

[Migration 000003](verification/r14-migrations/2027_01_01_000003_create_organisation_boundaries.php)

~~~sql
permission_key varchar(100) PRIMARY KEY
~~~

### D08 · role_permissions

Role/permission junction · Tenant · PO-DEC-002 D4 and NFR-013. Organisation confidential · active membership checked on use · audit changes and disputes. Related code in ApplicationAccess / RecruitmentController.

[Migration 000003](verification/r14-migrations/2027_01_01_000003_create_organisation_boundaries.php)

~~~sql
organisation_id bigint NOT NULL, role_id bigint NOT NULL, permission_key varchar(100) NOT NULL REFERENCES permissions(permission_key), PRIMARY KEY(organisation_id,role_id,permission_key), FOREIGN KEY(organisation_id,role_id) REFERENCES organisation_roles(organisation_id,id)
CREATE INDEX permission_roles ON role_permissions(permission_key)
~~~

### D09 · organisation_memberships

User membership and tenant role · Tenant · PO-DEC-002 D4 and NFR-013. Organisation confidential · active membership checked on use · audit changes and disputes. Related code in ApplicationAccess / RecruitmentController.

[Migration 000003](verification/r14-migrations/2027_01_01_000003_create_organisation_boundaries.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, organisation_id bigint NOT NULL REFERENCES organisations(id), user_id bigint NOT NULL REFERENCES users(id), role_id bigint NOT NULL, status varchar(20) NOT NULL CHECK(status IN ('pending','active','suspended','revoked')), activated_at timestamptz, revoked_at timestamptz, UNIQUE(organisation_id,id), UNIQUE(organisation_id,user_id), FOREIGN KEY(organisation_id,role_id) REFERENCES organisation_roles(organisation_id,id), CHECK(status <> 'active' OR (activated_at IS NOT NULL AND revoked_at IS NULL)), CHECK(status <> 'revoked' OR revoked_at IS NOT NULL)
CREATE INDEX membership_user_status ON organisation_memberships(user_id,status)
CREATE INDEX membership_org_status ON organisation_memberships(organisation_id,status)
CREATE INDEX membership_role ON organisation_memberships(organisation_id,role_id)
~~~

### D10 · recovery_cases

Successor and evidence binding · Tenant · PO-DEC-002 D4 and NFR-013. Organisation confidential · active membership checked on use · audit changes and disputes. Related code in ApplicationAccess / RecruitmentController.

[Migration 000003](verification/r14-migrations/2027_01_01_000003_create_organisation_boundaries.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, organisation_id bigint NOT NULL REFERENCES organisations(id), requester_id bigint NOT NULL REFERENCES users(id), successor_membership_id bigint NOT NULL, reason_ref varchar(160) NOT NULL, evidence_ref varchar(160) NOT NULL, case_hash char(64) NOT NULL, status varchar(20) NOT NULL CHECK(status IN ('pending','approved','disputed','rejected')), created_at timestamptz NOT NULL, UNIQUE(organisation_id,id,successor_membership_id), FOREIGN KEY(organisation_id,successor_membership_id) REFERENCES organisation_memberships(organisation_id,id)
CREATE INDEX recovery_successor ON recovery_cases(organisation_id,successor_membership_id)
CREATE INDEX recovery_requester ON recovery_cases(requester_id)
~~~

### D11 · recovery_approvals

Independent recovery decisions · Tenant · PO-DEC-002 D4 and NFR-013. Organisation confidential · active membership checked on use · audit changes and disputes. Related code in ApplicationAccess / RecruitmentController.

[Migration 000003](verification/r14-migrations/2027_01_01_000003_create_organisation_boundaries.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, case_id bigint NOT NULL REFERENCES recovery_cases(id), approver_id bigint NOT NULL REFERENCES users(id), authority_id bigint NOT NULL, authority_purpose varchar(40) NOT NULL CHECK(authority_purpose IN ('org_recover','recovery_approve')), case_hash char(64) NOT NULL, approved_at timestamptz NOT NULL, UNIQUE(case_id,approver_id), UNIQUE(case_id,authority_purpose), FOREIGN KEY(authority_id,approver_id,authority_purpose) REFERENCES operator_authorities(id,user_id,purpose)
CREATE INDEX recovery_approval_authority ON recovery_approvals(authority_id,approver_id,authority_purpose)
~~~

### D15 · organisation_ownership_events

Ordered owner history · Tenant · PO-DEC-002 D4 and NFR-013. Organisation confidential · active membership checked on use · audit changes and disputes. Related code in ApplicationAccess / RecruitmentController.

[Migration 000005](verification/r14-migrations/2027_01_01_000005_create_ownership_events_and_audit.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, organisation_id bigint NOT NULL REFERENCES organisations(id), sequence bigint NOT NULL CHECK(sequence > 0), membership_id bigint NOT NULL, actor_id bigint NOT NULL REFERENCES users(id), event_type varchar(20) NOT NULL CHECK(event_type IN ('initial','transfer','recovery')), reason_ref varchar(160) NOT NULL, occurred_at timestamptz NOT NULL, recovery_case_id bigint UNIQUE, UNIQUE(organisation_id,sequence), FOREIGN KEY(organisation_id,membership_id) REFERENCES organisation_memberships(organisation_id,id), FOREIGN KEY(organisation_id,recovery_case_id,membership_id) REFERENCES recovery_cases(organisation_id,id,successor_membership_id), CHECK((event_type = 'recovery') = (recovery_case_id IS NOT NULL))
CREATE INDEX owner_member ON organisation_ownership_events(organisation_id,membership_id)
CREATE INDEX owner_actor ON organisation_ownership_events(actor_id)
~~~

### D16 · operation_receipts

Atomic replay detection · Controls · PO-DEC-002 D6 and NFR-008. Restricted security history · append, retain and restrict readers · audit access. Related code in SessionAuthController.

[Migration 000005](verification/r14-migrations/2027_01_01_000005_create_ownership_events_and_audit.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, actor_id bigint NOT NULL REFERENCES users(id), operation varchar(100) NOT NULL, scope_ref varchar(160) NOT NULL, idempotency_key varchar(100) NOT NULL, request_hash char(64) NOT NULL, result_ref varchar(160) NOT NULL, created_at timestamptz NOT NULL, UNIQUE(actor_id,operation,scope_ref,idempotency_key)
~~~

### D17 · audit_events

Security and sensitive-action audit · Controls · PO-DEC-002 D6 and NFR-008. Restricted security history · append, retain and restrict readers · audit access. Related code in SessionAuthController.

[Migration 000005](verification/r14-migrations/2027_01_01_000005_create_ownership_events_and_audit.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, actor_id bigint REFERENCES users(id), action varchar(100) NOT NULL, scope_ref varchar(160) NOT NULL, outcome varchar(20) NOT NULL, occurred_at timestamptz NOT NULL, reason_ref varchar(160), correlation_id varchar(100) NOT NULL, purpose varchar(40) NOT NULL
CREATE INDEX audit_scope_time ON audit_events(scope_ref,occurred_at)
CREATE INDEX audit_actor_time ON audit_events(actor_id,occurred_at)
CREATE INDEX audit_correlation ON audit_events(correlation_id)
~~~

### D18 · candidate_cvs

Candidate CV identity · CV · FR-109/139 and DB2-OD-030. Candidate private · validate and freeze versions · audit selection and disclosure. Related code in CandidateCvLibrary.

[Migration 000006](verification/r14-migrations/2027_01_01_000006_create_cv_and_vacancy_versions.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, candidate_profile_id bigint NOT NULL REFERENCES candidate_profiles(id), name varchar(255) NOT NULL, current_version_id bigint, created_at timestamptz NOT NULL, updated_at timestamptz NOT NULL, UNIQUE(candidate_profile_id,id)
ALTER TABLE candidate_cvs ADD FOREIGN KEY(candidate_profile_id,id,current_version_id) REFERENCES candidate_cv_versions(candidate_profile_id,cv_id,id)
~~~

### D19 · candidate_cv_versions

Immutable CV file/input version · CV · FR-109/139 and DB2-OD-030. Candidate private · validate and freeze versions · audit selection and disclosure. Related code in CandidateCvLibrary.

[Migration 000006](verification/r14-migrations/2027_01_01_000006_create_cv_and_vacancy_versions.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, candidate_profile_id bigint NOT NULL, cv_id bigint NOT NULL, version integer NOT NULL CHECK(version > 0), validation_state varchar(20) NOT NULL, validated_at timestamptz, storage_ref varchar(255) NOT NULL, content_hash char(64) NOT NULL, created_at timestamptz NOT NULL, FOREIGN KEY(candidate_profile_id,cv_id) REFERENCES candidate_cvs(candidate_profile_id,id), UNIQUE(cv_id,version), UNIQUE(candidate_profile_id,id), UNIQUE(candidate_profile_id,cv_id,id)
ALTER TABLE candidate_cv_versions ADD CHECK(validation_state IN ('pending','validated','invalid')), ADD CHECK((validation_state='validated')=(validated_at IS NOT NULL))
CREATE INDEX cv_status ON candidate_cv_versions(candidate_profile_id,validation_state)
~~~

### D22 · project_experiences

Structured project experience · CV · FR-109/139 and DB2-OD-030. Candidate private · validate and freeze versions · audit selection and disclosure. Related code in CandidateCvLibrary.

[Migration 000006](verification/r14-migrations/2027_01_01_000006_create_cv_and_vacancy_versions.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, candidate_profile_id bigint NOT NULL, cv_version_id bigint NOT NULL, name varchar(255), description text, FOREIGN KEY(candidate_profile_id,cv_version_id) REFERENCES candidate_cv_versions(candidate_profile_id,id), UNIQUE(candidate_profile_id,cv_version_id,id)
~~~

### D23 · project_evidence

Multiple evidence references per project · CV · FR-109/139 and DB2-OD-030. Candidate private · validate and freeze versions · audit selection and disclosure. Related code in CandidateCvLibrary.

[Migration 000006](verification/r14-migrations/2027_01_01_000006_create_cv_and_vacancy_versions.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, candidate_profile_id bigint NOT NULL, cv_version_id bigint NOT NULL, project_id bigint NOT NULL, evidence_ref varchar(255) NOT NULL, provenance_ref varchar(160) NOT NULL, FOREIGN KEY(candidate_profile_id,cv_version_id,project_id) REFERENCES project_experiences(candidate_profile_id,cv_version_id,id), UNIQUE(project_id,evidence_ref)
CREATE INDEX project_owner ON project_evidence(candidate_profile_id,cv_version_id,project_id)
~~~

### D20 · vacancies

Organisation vacancy identity · Vacancy · FR-093–097. Organisation controlled · publish immutable versions · audit publication. Related code in RecruitmentController.

[Migration 000006](verification/r14-migrations/2027_01_01_000006_create_cv_and_vacancy_versions.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, organisation_id bigint NOT NULL REFERENCES organisations(id), status varchar(20) NOT NULL, current_version_id bigint, UNIQUE(organisation_id,id)
ALTER TABLE vacancies ADD FOREIGN KEY(organisation_id,id,current_version_id) REFERENCES vacancy_versions(organisation_id,vacancy_id,id)
CREATE INDEX vacancy_status ON vacancies(organisation_id,status)
~~~

### D21 · vacancy_versions

Immutable vacancy versions · Vacancy · FR-093–097. Organisation controlled · publish immutable versions · audit publication. Related code in RecruitmentController.

[Migration 000006](verification/r14-migrations/2027_01_01_000006_create_cv_and_vacancy_versions.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, organisation_id bigint NOT NULL, vacancy_id bigint NOT NULL, version integer NOT NULL CHECK(version > 0), snapshot jsonb NOT NULL, created_at timestamptz NOT NULL, FOREIGN KEY(organisation_id,vacancy_id) REFERENCES vacancies(organisation_id,id), UNIQUE(vacancy_id,version), UNIQUE(organisation_id,vacancy_id,id)
~~~

### D24 · applications

Candidate application and submitted snapshots · Application · FR-108–117 and §5.6. Candidate private drafts · tenant access only after submission under lifecycle checks · audit transitions. Related code in ApplicationLifecycle / ApplicationAccess.

[Migration 000007](verification/r14-migrations/2027_01_01_000007_create_application_and_assessment_history.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, candidate_profile_id bigint NOT NULL REFERENCES candidate_profiles(id), organisation_id bigint NOT NULL, vacancy_id bigint NOT NULL, status varchar(30) NOT NULL CHECK(status IN ('SUBMITTED','UNDER_REVIEW','SHORTLISTED','OFFERED','ACCEPTED','DECLINED','REJECTED','OFFER_EXPIRED','WITHDRAWN','CANCELLED')), submitted_at timestamptz NOT NULL, submission_snapshot jsonb NOT NULL, reconsideration_of_id bigint, reconsideration_authorizer_id bigint REFERENCES users(id), reconsideration_reason_ref varchar(160), reconsideration_authorized_at timestamptz, CHECK(num_nonnulls(reconsideration_of_id,reconsideration_authorizer_id,reconsideration_reason_ref,reconsideration_authorized_at) IN (0,4)), CHECK(reconsideration_of_id<>id), FOREIGN KEY(organisation_id,vacancy_id) REFERENCES vacancies(organisation_id,id), UNIQUE(candidate_profile_id,id), UNIQUE(candidate_profile_id,vacancy_id,id), UNIQUE(organisation_id,vacancy_id,candidate_profile_id,id), FOREIGN KEY(candidate_profile_id,vacancy_id,reconsideration_of_id) REFERENCES applications(candidate_profile_id,vacancy_id,id)
CREATE UNIQUE INDEX active_application ON applications(candidate_profile_id,vacancy_id) WHERE status IN ('SUBMITTED','UNDER_REVIEW','SHORTLISTED','OFFERED
CREATE INDEX application_org ON applications(organisation_id,vacancy_id,status)
~~~

### D25 · application_drafts

Private resumable submission · Application · FR-108–117 and §5.6. Candidate private drafts · tenant access only after submission under lifecycle checks · audit transitions. Related code in ApplicationLifecycle / ApplicationAccess.

[Migration 000007](verification/r14-migrations/2027_01_01_000007_create_application_and_assessment_history.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, candidate_profile_id bigint NOT NULL REFERENCES candidate_profiles(id), organisation_id bigint NOT NULL, vacancy_id bigint NOT NULL, cv_version_id bigint, draft_content jsonb NOT NULL, revision bigint NOT NULL CHECK(revision > 0), updated_at timestamptz NOT NULL, FOREIGN KEY(organisation_id,vacancy_id) REFERENCES vacancies(organisation_id,id), FOREIGN KEY(candidate_profile_id,cv_version_id) REFERENCES candidate_cv_versions(candidate_profile_id,id)
CREATE INDEX draft_owner ON application_drafts(candidate_profile_id,vacancy_id)
~~~

### D26 · application_cv_evidence

Append supplied versions after optional submission · Application · FR-108–117 and §5.6. Candidate private drafts · tenant access only after submission under lifecycle checks · audit transitions. Related code in ApplicationLifecycle / ApplicationAccess.

[Migration 000007](verification/r14-migrations/2027_01_01_000007_create_application_and_assessment_history.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, application_id bigint NOT NULL, candidate_profile_id bigint NOT NULL, cv_version_id bigint NOT NULL, supplied_at timestamptz NOT NULL, FOREIGN KEY(candidate_profile_id,application_id) REFERENCES applications(candidate_profile_id,id), FOREIGN KEY(candidate_profile_id,cv_version_id) REFERENCES candidate_cv_versions(candidate_profile_id,id), UNIQUE(application_id,candidate_profile_id,cv_version_id)
CREATE INDEX supplied_cv ON application_cv_evidence(candidate_profile_id,cv_version_id)
~~~

### D27 · application_events

Append-only status history · Application · FR-108–117 and §5.6. Candidate private drafts · tenant access only after submission under lifecycle checks · audit transitions. Related code in ApplicationLifecycle / ApplicationAccess.

[Migration 000007](verification/r14-migrations/2027_01_01_000007_create_application_and_assessment_history.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, application_id bigint NOT NULL REFERENCES applications(id), event_type varchar(30) NOT NULL, previous_state varchar(30), next_state varchar(30) NOT NULL, actor_id bigint REFERENCES users(id), reason_ref varchar(160), offer_deadline timestamptz, previous_deadline timestamptz, occurred_at timestamptz NOT NULL, sequence bigint NOT NULL CHECK(sequence > 0), UNIQUE(application_id,sequence)
ALTER TABLE application_events ADD CHECK(actor_id IS NOT NULL OR next_state='OFFER_EXPIRED'), ADD CHECK(next_state <> 'CANCELLED' OR (reason_ref IS NOT NULL AND previous_state IS NOT NULL)), ADD CHECK(next_state <> 'OFFERED' OR (offer_deadline IS NOT NULL AND offer_deadline>occurred_at)), ADD CHECK(previous_deadline IS NULL OR (offer_deadline IS NOT NULL AND previous_deadline>occurred_at AND offer_deadline>previous_deadline AND reason_ref IS NOT NULL))
CREATE INDEX event_time ON application_events(application_id,occurred_at)
~~~

### D28 · assessments

Assessment context and lifecycle · Assessment · FR-128/139/150 and §5.7. Application restricted · freeze history · audit challenges and reads. Related code in AssessmentInputSnapshot.

[Migration 000007](verification/r14-migrations/2027_01_01_000007_create_application_and_assessment_history.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, application_id bigint NOT NULL, candidate_profile_id bigint NOT NULL, organisation_id bigint NOT NULL, vacancy_id bigint NOT NULL, cv_version_id bigint NOT NULL, vacancy_version_id bigint NOT NULL, source_challenge_id bigint UNIQUE, previous_assessment_id bigint, CHECK(source_challenge_id IS NULL OR previous_assessment_id IS NOT NULL), CHECK((assessment_version=1)=(previous_assessment_id IS NULL)), previous_version integer GENERATED ALWAYS AS (assessment_version - 1) STORED, UNIQUE(application_id,id,assessment_version), FOREIGN KEY(application_id,previous_assessment_id,previous_version) REFERENCES assessments(application_id,id,assessment_version), supporting_evidence jsonb NOT NULL, validation_snapshot jsonb NOT NULL, assessment_version integer NOT NULL CHECK(assessment_version > 0), scoring_version varchar(100) NOT NULL, engine_version varchar(100) NOT NULL, source_snapshot jsonb NOT NULL, result jsonb NOT NULL, created_at timestamptz NOT NULL, UNIQUE(application_id,assessment_version), UNIQUE(application_id,id), FOREIGN KEY(application_id,previous_assessment_id) REFERENCES assessments(application_id,id), FOREIGN KEY(application_id,candidate_profile_id,cv_version_id) REFERENCES application_cv_evidence(application_id,candidate_profile_id,cv_version_id), FOREIGN KEY(organisation_id,vacancy_id,vacancy_version_id) REFERENCES vacancy_versions(organisation_id,vacancy_id,id), FOREIGN KEY(organisation_id,vacancy_id,candidate_profile_id,application_id) REFERENCES applications(organisation_id,vacancy_id,candidate_profile_id,id)
ALTER TABLE assessments ADD FOREIGN KEY(previous_assessment_id,source_challenge_id) REFERENCES assessment_challenges(assessment_id,id)
CREATE INDEX assessment_source ON assessments(organisation_id,vacancy_id,vacancy_version_id)
CREATE INDEX assessment_cv ON assessments(application_id,candidate_profile_id,cv_version_id)
~~~

### D29 · assessment_challenges

Dispute and review history · Assessment · FR-128/139/150 and §5.7. Application restricted · freeze history · audit challenges and reads. Related code in AssessmentInputSnapshot.

[Migration 000007](verification/r14-migrations/2027_01_01_000007_create_application_and_assessment_history.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, assessment_id bigint NOT NULL REFERENCES assessments(id), actor_id bigint NOT NULL REFERENCES users(id), reason_ref varchar(160) NOT NULL, outcome varchar(30) CHECK(outcome IN ('upheld','corrected','reassessment_requested')), recorded_at timestamptz NOT NULL, reviewer_id bigint REFERENCES users(id), decided_at timestamptz, CHECK(num_nonnulls(outcome,reviewer_id,decided_at) IN (0,3)), CHECK(decided_at>=recorded_at), UNIQUE(assessment_id,id)
~~~

### D30 · job_descriptions

Candidate-owned saved JD identity · Self assessment · FR-032/107/127 and DB2-OD-020. Candidate private · verify ownership or sharing on each use · audit grants and reads. Related code in CandidateAssessmentController.

[Migration 000007](verification/r14-migrations/2027_01_01_000007_create_application_and_assessment_history.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, owner_profile_id bigint NOT NULL REFERENCES candidate_profiles(id), created_at timestamptz NOT NULL
CREATE INDEX jd_owner ON job_descriptions(owner_profile_id)
~~~

### D31 · job_description_versions

Immutable JD versions · Self assessment · FR-032/107/127 and DB2-OD-020. Candidate private · verify ownership or sharing on each use · audit grants and reads. Related code in CandidateAssessmentController.

[Migration 000007](verification/r14-migrations/2027_01_01_000007_create_application_and_assessment_history.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, job_description_id bigint NOT NULL REFERENCES job_descriptions(id), version integer NOT NULL CHECK(version>0), snapshot jsonb NOT NULL, created_at timestamptz NOT NULL, UNIQUE(job_description_id,version)
~~~

### D32 · job_description_authorizations

Explicit owner-approved sharing evidence · Self assessment · FR-032/107/127 and DB2-OD-020. Candidate private · verify ownership or sharing on each use · audit grants and reads. Related code in CandidateAssessmentController.

[Migration 000007](verification/r14-migrations/2027_01_01_000007_create_application_and_assessment_history.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, candidate_profile_id bigint NOT NULL REFERENCES candidate_profiles(id), jd_version_id bigint NOT NULL REFERENCES job_description_versions(id), authority_ref varchar(160) NOT NULL, authorized_at timestamptz NOT NULL, revoked_at timestamptz, CHECK(revoked_at>=authorized_at), UNIQUE(candidate_profile_id,jd_version_id,id)
CREATE INDEX jd_grant_version ON job_description_authorizations(jd_version_id)
~~~

### D33 · self_assessments

Private independent CV evaluation · Self assessment · FR-032/107/127 and DB2-OD-020. Candidate private · verify ownership or sharing on each use · audit grants and reads. Related code in CandidateAssessmentController.

[Migration 000007](verification/r14-migrations/2027_01_01_000007_create_application_and_assessment_history.php)

~~~sql
id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, candidate_profile_id bigint NOT NULL REFERENCES candidate_profiles(id), cv_version_id bigint NOT NULL, jd_version_id bigint REFERENCES job_description_versions(id), authorization_id bigint, organisation_id bigint, vacancy_id bigint, vacancy_version_id bigint, CHECK((jd_version_id IS NOT NULL AND num_nonnulls(organisation_id,vacancy_id,vacancy_version_id)=0) OR (jd_version_id IS NULL AND authorization_id IS NULL AND num_nonnulls(organisation_id,vacancy_id,vacancy_version_id)=3)), FOREIGN KEY(candidate_profile_id,cv_version_id) REFERENCES candidate_cv_versions(candidate_profile_id,id), FOREIGN KEY(candidate_profile_id,jd_version_id,authorization_id) REFERENCES job_description_authorizations(candidate_profile_id,jd_version_id,id), FOREIGN KEY(organisation_id,vacancy_id,vacancy_version_id) REFERENCES vacancy_versions(organisation_id,vacancy_id,id), scoring_version varchar(100) NOT NULL, engine_version varchar(100) NOT NULL, source_snapshot jsonb NOT NULL, supporting_evidence jsonb NOT NULL, result jsonb NOT NULL, created_at timestamptz NOT NULL
CREATE INDEX self_cv ON self_assessments(candidate_profile_id,cv_version_id)
CREATE INDEX self_jd ON self_assessments(jd_version_id)
~~~
