# R12 migration implementation plan

Planning filenames only. No migration files are created or executable under R12. All steps require separate authorization for `hirefit_r11_dev` and a verified target inventory. Names and ordering are proposed.

| Proposed filename | Scope and dependency | Classification |
| --- | --- | --- |
| 2027_01_01_000000_create_canonical_users.php | Create canonical Laravel-compatible users on confirmed empty target; bigint id, unique email, verification timestamp and password fields. No records | Approved for proposed implementation |
| 2027_01_01_000001_add_account_lifecycle.php | Add pending status and session generation to canonical users after key verification | Approved for proposed implementation |
| 2027_01_01_000002_create_identity_and_authority.php | Private candidate ownership, authority appointments and permission catalogue; depends on users | Approved for proposed implementation |
| 2027_01_01_000003_create_organisation_boundaries.php | Organisations, roles, permissions, membership, recovery cases and approvals; authority dependency from step 2 | Approved for proposed implementation |
| 2027_01_01_000004_create_grant_lifecycle.php | Requests, approvals, grants and deferred prior-grant FK | Approved for proposed implementation |
| 2027_01_01_000005_create_ownership_events_and_audit.php | Ownership events, receipts and append-only audit permissions; depends on membership and recovery | Approved for proposed implementation |
| 2027_01_01_000006_create_cv_and_vacancy_versions.php | CV library, versions, vacancies, versions and project evidence; install current-version FKs after respective versions exist | Blocked by unresolved technical design |
| 2027_01_01_000007_create_application_and_assessment_history.php | Drafts, applications, events, CV evidence, assessment versions and challenges | Blocked by unresolved technical design |

Approved for proposed implementation means eligible for the authorization request only. All executions remain unauthorized. Authority appointments, recovery evidence policy, retention schedules and permission activation remain separately gated. No data backfill, seeders or operational grants.

The target currently lacks users. The initial identity migration is a new proposed definition. Do not run the existing prototype migration set. If users already exists at preflight, stop and review compatibility before choosing an alternate sequence. Existing canonical identity must never be replaced.

Before each step verify target identity, collision inventory, canonical key, privileges, reviewed migration checksum, lock/statement budgets and tested backup restoration. Use a dedicated migration owner, never the application role. Establish additive DDL and transactional boundaries where PostgreSQL permits. Resolve cyclic grant references after both tables exist. Validate exact FK targets, uniqueness, checks and indexes after each step.

Verification queries in the authorized implementation phase should compare catalog constraints and indexes to the design, check invalid constraints and test synthetic cross-tenant, ownership, expiry and rollback cases. Use a separately authorized isolated test database for writes.

On failure stop deployment and disable affected routes. Roll back the current transaction where possible. Never drop populated history as a routine rollback. Preserve evidence, assess changes and use a reviewed forward fix or verified restore with explicit authorization. Document recovery checkpoints and expected data impact before release.

## Step preconditions and postconditions

| Step | Preconditions | Postcondition and failure handling |
| --- | --- | --- |
| 000000 | Empty target, no users collision, approved key choice | Canonical users definition and unique email. Abort on collision. |
| 000001 | Canonical users key verified | Pending default and nonnegative generation. Roll back additive changes on failure. |
| 000002 | Users and migration role verified | Unique private profile ownership, authority and catalogue keys. No accounts or authority rows inserted. |
| 000003 | Authority and users available | Tenant composite keys and recovery case/approval references exist. Reject cross-tenant references. |
| 000004 | Authority and catalogue definitions reviewed | Bound approvals and grants, expiry checks and prior-grant FK installed after both tables. |
| 000005 | Membership and recovery keys present | Ownership event binding, receipt uniqueness and restricted audit grants verified. |
| 000006 | Domain mapping and inventory approved | CV and vacancy versions and project evidence references bind owners; install nullable current pointers after versions. |
| 000007 | Domain keys and lifecycle checks approved | Private drafts, active application uniqueness, evidence and assessment history references verified. |

Each step requires a separately reviewed artifact and checksum. No data migration is proposed. Use a dedicated migration owner with narrowly scoped target privileges and a reviewed grant plan for application access. The application role cannot run these steps. Verify catalog keys, checks, index predicates and privileges after each step. Test negative cases with synthetic data only in an independently authorized test environment.

All steps use the same abort-on-drift and recovery rules above. Exact lock and statement budgets, backup checkpoints and maintenance windows require operational approval. Step labels indicate proposed eligibility only and carry no execution authority.
