# R10 target-schema authorization request

**BLOCKED — separate authorization required.** No instance identity has been verified. The target owner must supply the exact isolated environment name, database name, endpoint identifier, instance identifier and owner approval reference before this request can be activated. Production, recovery, forensic and existing development databases are excluded. Prefer an owner-supplied independently verified sanitized metadata export.

## Requested scope

Metadata only, read-only, for the named target. Identify existing object names and proposed-name collisions for users, sessions, candidate profiles, organisations, organisation roles, memberships, permissions, role permissions, operator authorities, platform permission catalogue, grant requests, approvals, grants, recovery cases, recovery approvals, ownership events, receipts, audit events and application/CV/assessment references.

Proposed inspection interfaces after separate approval are PostgreSQL information_schema.tables, columns, table_constraints, key_column_usage, referential_constraints and check_constraints, plus pg_catalog.pg_namespace, pg_class, pg_attribute, pg_constraint and pg_index for scoped object and index metadata. Restrict results to approved schema/object names and proposed-name collisions. Review index and constraint definitions for sensitive literals before retaining them. Do not inspect row contents, defaults containing secrets, function bodies, role passwords or connection strings.

Confirm canonical user key type and matching profile FK, unique profile-per-user, account/profile lifecycle, organisation ownership, membership lifecycle and tenant binding, grant representation, distinct actor/purpose bindings for grantor and approver, permission scope, expiry/revocation fields and audit references. Metadata alone cannot establish runtime independence, concurrency, durability or enforcement.

## Safeguards and evidence

Target owner and Security must independently verify instance identity and network isolation before access. Use a temporary scoped metadata-only identity with no table-data privileges, write privileges, object ownership or elevated roles. Confirm effective permissions and metadata visibility; where metadata cannot be seen without broader rights, obtain an owner-supplied sanitized export instead. Abort on identity mismatch, excess privileges, protected data exposure or unexpected side effects.

Use only reviewed catalog metadata reads in a read-only session/transaction, with bounded timeouts. No application routines, data queries, writes, migrations, DDL, seeders, provisioning, backfill, grant changes or recovery actions. Catalog reads can consume resources and acquire ordinary metadata locks. Target owner must assess operational impact and set approved limits. No synthetic records are required.

Record sanitized object inventory, key types, nullability, key and index relationships, constraint coverage, collisions and limitations. Do not retain credentials or row contents. Database Architect compares against R6 physical proposal and R9 dependencies, with independent Security verification of scope and reviewer challenge of conclusions. End the session and revoke temporary access, retaining redacted audit evidence. Owner confirms backup/recovery responsibility without initiating backup or restore.

## Approval fields

| Field | Required value |
| --- | --- |
| Target identity and environment | Pending target owner |
| Approved schema/object allowlist and expiry | Pending target owner |
| Read-only operator and independent verifier | Pending appointments |
| Network and effective privilege evidence | Pending Security and Platform |
| Authorization reference, authority and date | Pending explicit approval |

This request confers no access or implementation authority. The earlier PostgreSQL 18 fixture v1.0 authorization covers only its reviewed synthetic database-level tests and does not authorize target inspection. No database was connected or inspected in R10 preparation.
