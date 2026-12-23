# PostgreSQL 18 test schema approval investigation

## Disposition — NO APPROVED SCHEMA EXISTS

No separately approved executable PostgreSQL 18 test schema or authorised provisioning procedure was found in the repository approval records. This is a conclusion about the available records. Verification remains blocked.

## Evidence

| Requested evidence | Result |
|---|---|
| Schema name and version | No approved executable test schema identified. HF-DB-002 v1.5 is a 46-table working design. |
| Approval authority and date | No test-schema approval reference, approver or date found. The 17 November 2026 Phase 7B Technical Lead follow-up covers its documented specification scope. |
| Versioned source | docs/HF-DB-002 — Physical PostgreSQL Database Schema v1.5.md is a design document. The prototype migrations under prototype/backend/database/migrations are demo schema code, not approved test artifacts. |
| Provisioning | No authorised procedure found. prototype/compose.yaml defines a PostgreSQL 17 testdb and invokes application tests. prototype/backend/Dockerfile runs migrations and seeding on default startup. Neither is authorised for this workstream. |
| PostgreSQL 18 compatibility | Target is PostgreSQL 18. The working design names that target. No executed compatibility evidence or approved executable fixture was found. |
| Schema mutation | The two prototype domain migrations create or alter demo objects and the second updates demo records. Feature tests use RefreshDatabase and seed data. These paths can modify schema and data. |
| Test coverage | The demo migration defines a partial active-application index, while the first migration uses an unconditional uniqueness rule later replaced by the second. Neither establishes approved production constraints, tenant policies or durable worker replay. Locking, rollback, isolation and replay remain unverified. |
| Missing approvals | Separate approval of a versioned executable test artifact, its exact provisioning method and scope of synthetic test writes. Physical schema/ERD and production approval remain separate. |

## Approval references

- docs/DOCUMENT-REGISTER.md, HF-DB-002/003/004 rows — working physical design, later review and no migration execution approval.
- docs/phase-7b/HF-DB-Phase-7B-Validation-and-Readiness-Report.md, 17 November amendment and readiness conclusion — scoped follow-up approval, physical choices remain open.
- docs/Database Migration and Seeding Strategy.md, document status and execution gates — planning draft, not approved for execution.
- prototype/CANDIDATE-DATABASE-DESIGN-IMPACT-REVIEW.md, scope and separately gated migration design — design-only review.
- prototype/CANDIDATE-DELEGATED-REMEDIATION-AND-GATE-REGISTER.md, preflight — separate test schema required.

## Independent challenge

Database Architect confirmed the working design and demo migrations lack separate approval. QA confirmed RefreshDatabase and seeding are unsuitable and that test coverage cannot be established from source alone. Independent assurance confirmed the scoped Phase 7B approval does not authorise provisioning. Technical compatibility and security isolation cannot be established by static inspection alone. No environment was provisioned or connected.

## Product Owner authorization package

Request a separate decision identifying the exact versioned test schema artifact, checksum, approval owner and date; permitted provisioning method and schema-creation authority; isolated PostgreSQL 18 runtime, synthetic credentials and network/storage boundaries; permitted synthetic DML and teardown scope; and independent QA, Security/Privacy and Database Architect verification.

The package must map the approved artifact to concurrent submissions across all four active states, lock ordering, rollback, CV/version integrity, tenant isolation and worker replay. If any case requires a new object or change outside the approved artifact, obtain separate approval first. No provisioning command is authorised by this proposal.

Until a decision and independent verification are recorded, do not execute migrations, RefreshDatabase, database connections or containers. No PostgreSQL verification, database readiness or production readiness is claimed.
