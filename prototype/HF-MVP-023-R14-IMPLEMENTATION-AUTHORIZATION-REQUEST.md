# R14 local implementation decision · v1.0

**BLOCKED — TECHNICAL DESIGN.** Withhold execution. This scope would allow only the eight hashed files below to create 33 empty tables and their listed constraints, indexes and identity sequences. Any revised hash requires a new decision. Neither the working 46-table specification nor any other database is covered.

Target only hirefit_r11_dev, PostgreSQL 18.6, hirefit-r11-postgres e177fd5011add4043b91ab2e358012a808eca7904a95eb10fe1bc874160933c0, hirefit-r11-pgdata, loopback 61398, image sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583. Last baseline showed zero business relations. Recheck identity, empty schema and privileges before any execution.

## Exact proposed scope

- 2027_01_01_000000_create_canonical_users.php → users
- 2027_01_01_000001_add_account_lifecycle.php → users account status and session generation
- 2027_01_01_000002_create_identity_and_authority.php → candidate_profiles, operator_authorities, platform_permission_catalogue
- 2027_01_01_000003_create_organisation_boundaries.php → organisations, organisation_roles, permissions, role_permissions, organisation_memberships, recovery_cases, recovery_approvals
- 2027_01_01_000004_create_grant_lifecycle.php → grant_requests, grant_approvals, platform_grants
- 2027_01_01_000005_create_ownership_events_and_audit.php → organisation_ownership_events, operation_receipts, audit_events
- 2027_01_01_000006_create_cv_and_vacancy_versions.php → candidate_cvs, candidate_cv_versions, vacancies, vacancy_versions, project_experiences, project_evidence
- 2027_01_01_000007_create_application_and_assessment_history.php → applications, application_drafts, application_cv_evidence, application_events, assessments, assessment_challenges, job_descriptions, job_description_versions, job_description_authorizations, self_assessments

## SHA-256 manifest

~~~
63953C71895500DCDDA003DFC3F4AC9461223469CB5EF108A49C1585FEAA2AAB  2027_01_01_000000_create_canonical_users.php
E84D758B78C27F34D7097453773AF8EF2CCDB43257A2ADE06881E9E8E0CBB5C8  2027_01_01_000001_add_account_lifecycle.php
B2A7592FCD138568557EA3440F67B8FF424AFA515E39FD02F9F3043F64B8F242  2027_01_01_000002_create_identity_and_authority.php
40BA0DCA0578F3FEF4F00F8A26F23C7D39E76CC007932AEAAF3C5C4F643C6E8A  2027_01_01_000003_create_organisation_boundaries.php
6E0C33988B97F8FAABD905A605FC0DC1ECCD36375FDD759C679ACC09701B9DC5  2027_01_01_000004_create_grant_lifecycle.php
22E8968CBF0B0720876C75C8388372E70901E58401F04797BB88B69B08562548  2027_01_01_000005_create_ownership_events_and_audit.php
CBA41FCDDE26BDB8F179C8E1A47DBF2A4246E4C95B3717F0349A9E37EC3EA3CF  2027_01_01_000006_create_cv_and_vacancy_versions.php
5ABC74ED0FB2183D7824EA3A00A37793D96C830857F7202C69E8AE3F205AC1EE  2027_01_01_000007_create_application_and_assessment_history.php
2BCF77F4AA591F9424ECB15CA418095D6DF651A3B7B67E698E5C6B2E7B907239  HF-MVP-023-R14-46-TABLE-RECONCILIATION.md
7873E62751009D9611840C21CF33C07266BF9E22C6A5260BC0E361F26952E303  HF-MVP-023-R14-ERD.md
69C84FB0CAEB430F418BDA24626D9EEA55C92883DA70D8E9A47252D61B81AA8C  HF-MVP-023-R14-CONSTRAINT-AND-CONCURRENCY-MATRIX.md
EAE9F355E017484642CA5339CE0F5AE297232D49BB3270FDEE6845E5AE3E10C6  HF-MVP-023-R14-ASSESSMENT-DOMAIN-AND-VERSION-DESIGN.md
~~~

## Required controls

Use the [inventory](HF-MVP-023-R14-46-TABLE-RECONCILIATION.md), [ERD](HF-MVP-023-R14-ERD.md) and [constraint matrix](HF-MVP-023-R14-CONSTRAINT-AND-CONCURRENCY-MATRIX.md) bound above. Unique user ownership and composite membership keys require verified onboarding, current membership and scoped server reads. Preserve one active application per candidate/vacancy, private drafts and validated assessment inputs. Challenges bind the original version to its replacement. Private assessments require ownership or current JD authorization. Preserve all historical versions and revoke ordinary recruitment access after withdrawal and final rejection. Commit success audit atomically and record denials independently.

Resolve bigint compatibility, structured profile and submission version mapping, restricted privileges and transaction runner before sign-off. Require independent Database Architect, Technical Lead, QA, Security and Operations acceptance. The synthetic restore verified 100 rows, ownership and grants with recreated roles. Require target-specific recovery checkpoints, restricted secrets and network evidence. Use a distinct migration owner and the [transaction plan](HF-MVP-023-R14-MIGRATION-RECONCILIATION.md). No destructive rollback. Require separately authorized disposable synthetic testing of all T01–T15 before enabling services.

No seeds, data import, framework ledger, role provisioning, account classification, grants, recovery, disposal, automated ranking or deployment. Appointments, recovery evidence and appeals, classification authority, retention and disposal decisions remain open with Privacy and legal input. Both platform reads remain disabled. Decision, date and reference remain blank.
