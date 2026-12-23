# R16 independent source comparison

Recomputed from [HF-DB-002 v1.5](../docs/HF-DB-002%20—%20Physical%20PostgreSQL%20Database%20Schema%20v1.5.md) and [eight drafts](verification/r16-migrations) using [offline checks](verification/r16-review.py), independently of the R15 counts. This is a second analysis by the drafting operator. Separate reviewer sign-off is outstanding.

12 same names + 6 renamed functional counterparts + 28 deferred relations = 46. The 18 counterparts plus 15 additions give 33. Missing names include aliases and fields potentially embedded in JSON. No equivalence of keys, types, constraints or behavior follows. Deferred means absent from this proposal only.

| ID | Baseline | Proposed counterpart | Baseline column names absent |
|---|---|---|---|
| B01 | users §6.1 | users | No name gap |
| B02 | sessions §6.2 | Deferred | Entire relation |
| B03 | password_reset_tokens §6.3 | Deferred | Entire relation |
| B04 | email_verification_tokens §6.4 | Deferred | Entire relation |
| B05 | user_mfa_methods §6.5 | Deferred | Entire relation |
| B06 | user_recovery_codes §6.6 | Deferred | Entire relation |
| B07 | candidate_profiles §7.1 | candidate_profiles | profile_visibility |
| B08 | cv_skills §7.2 | Deferred | Entire relation |
| B09 | cv_employment_history §7.3 | Deferred | Entire relation |
| B10 | cv_education_history §7.4 | Deferred | Entire relation |
| B11 | candidate_projects §7.6 | project_experiences | project_type_id, candidate_role, contribution_description, complexity_level, project_start_date, project_end_date, is_ongoing, source_type, source_evidence_id, candidate_edited_at, confidence_score, created_at, updated_at |
| B12 | project_types §7.5 | Deferred | Entire relation |
| B13 | organisations §8.1 | organisations | legal_name, registration_number, organisation_type, industry, website, contact_email, contact_phone, country_code, organisation_status, updated_at |
| B14 | permissions §8.2 | permissions | id, name, slug, description, created_at, updated_at |
| B15 | organisation_roles §8.3 | organisation_roles | name, slug, description, is_system_role, created_at, updated_at |
| B16 | role_permissions §8.4 | role_permissions | id, permission_id, created_at |
| B17 | organisation_memberships §8.5 | organisation_memberships | membership_status, invited_at, created_at, updated_at |
| B18 | organisation_invitations §8.6 | Deferred | Entire relation |
| B19 | cvs §9.1 | candidate_cvs | title, is_default, status |
| B20 | cv_versions §9.2 | candidate_cv_versions | version_number, original_filename, storage_disk, storage_path, mime_type, file_size_bytes, file_hash, uploaded_at, processing_status |
| B21 | cv_extractions §9.3 | Deferred | Entire relation |
| B22 | cv_evidence §9.4 | Deferred | Entire relation |
| B23 | technologies §10.1 | Deferred | Entire relation |
| B24 | candidate_project_technologies §10.2 | Deferred | Entire relation |
| B25 | saved_job_descriptions §11.1 | job_descriptions | user_id, title, source_name, source_url, status, updated_at |
| B26 | job_description_versions §11.2 | job_description_versions | saved_job_description_id, version_number, raw_description, normalised_description, content_hash |
| B27 | job_description_requirements §11.3 | Deferred | Entire relation |
| B28 | vacancies §12.1 | vacancies | title, reference_code, vacancy_status, created_by_user_id, published_at, closed_at, created_at, updated_at |
| B29 | vacancy_versions §12.2 | vacancy_versions | version_number, title, description, location, employment_type, workplace_type, salary_min, salary_max, currency_code, requirements_summary, published_at |
| B30 | vacancy_requirements §12.3 | Deferred | Entire relation |
| B31 | applications §13.1 | applications | application_status, withdrawn_at, created_at, updated_at |
| B32 | application_status_history §13.2 | application_events | previous_status, new_status, changed_by_user_id, reason, changed_at |
| B33 | candidate_sharing_grants §14.1 | Deferred | Entire relation |
| B34 | assessments §15.1 | assessments | assessment_type, job_description_version_id, scoring_configuration_version_id, matching_engine_version, assessment_status, started_at, completed_at, updated_at |
| B35 | assessment_requirements §15.2 | Deferred | Entire relation |
| B36 | assessment_evidence §15.3 | Deferred | Entire relation |
| B37 | project_evaluations §15.4 | Deferred | Entire relation |
| B38 | assessment_results §15.5 | Deferred | Entire relation |
| B39 | scoring_configurations §16.1 | Deferred | Entire relation |
| B40 | scoring_configuration_versions §16.2 | Deferred | Entire relation |
| B41 | privacy_requests §17.1 | Deferred | Entire relation |
| B42 | processing_activity_records §17.2 | Deferred | Entire relation |
| B43 | retention_records §17.3 | Deferred | Entire relation |
| B44 | ai_processing_jobs §18.1 | Deferred | Entire relation |
| B45 | notifications §18.2 | Deferred | Entire relation |
| B46 | audit_logs §18.3 | audit_events | actor_user_id, organisation_id, subject_type, subject_id, authentication_reference, ip_address, user_agent, metadata |

Additional structures: application_cv_evidence, application_drafts, assessment_challenges, grant_approvals, grant_requests, job_description_authorizations, operation_receipts, operator_authorities, organisation_ownership_events, platform_grants, platform_permission_catalogue, project_evidence, recovery_approvals, recovery_cases, self_assessments

## Release impact

- B01–07. UUID to bigint is incompatible with direct import. Email width 254 vs 255 and lifecycle width 30 vs 20 need contract acceptance. Explicit names and private visibility do not supply MFA or token storage. No account migration.
- B08–24. Profile selection replaces a default flag. Project evidence allows many references per project within CV ownership. No general extraction store. Permission keys replace numeric role links. Membership remains organisation scoped. No invitation or structured CV parity.
- B25–33. Drafts and submitted versions stay separate. Application CV evidence permits late supply. Enforce validation under lock before assessment. JSON vacancy versions need a versioned field contract. JD authorization cannot authorize candidate sharing. Keep rejection and withdrawal access checks on every read.
- B34–40. Private self-assessment and challenges add paths. Snapshots need explicit scoring configuration, source, evidence and result validation before use. No normalized requirement coverage or scoring catalogue. Preserve prior results.
- B41–46. Audit references and replay receipts cannot implement privacy cases, retention, durable workers or delivery. Keep these paths disabled. No disposal.
- Authority additions separate appointments, catalogue, requests, approvals and grants. Recovery cases, approvals and ownership events preserve succession. Neither domain confers authority through record existence. See [R16 release gates](HF-MVP-023-R16-MIGRATION-APPROVAL.md).
