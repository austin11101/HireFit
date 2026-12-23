# R13 proposed migration manifest

**Unexecuted, unapproved.** Source files live in `prototype/verification/r13-migrations`, outside Laravel's automatically discovered migration directory. SHA-256 values are in [the checksum manifest](HF-MVP-023-R13-MIGRATION-CHECKSUMS.txt). Do not execute or copy into the live migration path without separate authorization.

| Order | Filename | Expected changes |
| --- | --- | --- |
| 0 | 2027_01_01_000000_create_canonical_users.php | Empty-target canonical users |
| 1 | 2027_01_01_000001_add_account_lifecycle.php | Pending account status and session generation |
| 2 | 2027_01_01_000002_create_identity_and_authority.php | Candidate ownership, authority and platform catalogue |
| 3 | 2027_01_01_000003_create_organisation_boundaries.php | Tenant roles, membership, recovery cases and approvals |
| 4 | 2027_01_01_000004_create_grant_lifecycle.php | Requests, approvals, grants and prior-grant FK |
| 5 | 2027_01_01_000005_create_ownership_events_and_audit.php | Ownership history, receipts, audit |
| 6 | 2027_01_01_000006_create_cv_and_vacancy_versions.php | CVs, versions, vacancies, project evidence |
| 7 | 2027_01_01_000007_create_application_and_assessment_history.php | Applications, drafts, evidence, events, assessments and challenges |

Preconditions are the verified empty R11 target, reviewed migration-owner privileges, no existing conflicting objects, approved inventory and tested backup. Foreign-key cycles are installed after target creation. Review all catalog constraints and indexes after each step. Each migration uses PostgreSQL transactional DDL under Laravel's migration transaction support. Set reviewed lock and statement budgets before execution.

Every down method fails closed. Roll back a failed transaction; preserve committed history, disable affected routes and use an explicitly approved forward fix or isolated restore. No data migration, seeding, account creation, grant activation or existing prototype import is included.

## Outstanding review

These are draft artifacts. Application-level authorization, locking, temporal eligibility and audit durability require service implementation and separately authorized tests. Review exact state checks, referencing indexes, application privileges, challenge-to-reassessment linkage, authorised reconsideration metadata, and the full 46-table inventory before approval. The proposed subset does not establish a complete HF-DB-002 implementation. No migration has been executed or tested against PostgreSQL.
