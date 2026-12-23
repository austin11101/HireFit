# HF-MVP-023 R3 implementation proposal

Version 0.2 · 21 December 2026 · Review candidate

**IN REVIEW. No implementation or execution authorised.** This version supersedes [v0.1](HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.1.md) for design review only. It responds to the six static reviews. Exact authorities and operational approval remain outstanding. No live schema was inspected.

## Policy and boundaries

[PO-DEC-001](HF-MVP-023-PO-DEC-001-RECORD.md) approves expiring scoped platform grants, controlled organisation creation with explicit ownership and membership, and one private profile at most per active verified account explicitly entering onboarding. The Product Owner has withheld database implementation, migrations, writes, provisioning, Git publication and deployment.

Use Laravel session authentication, CSRF protection for mutations, React navigation and backend policies. Demo actors, files and routes remain isolated from account authorization. Keep platform grants separate from organisation roles. The working 46-table HF-DB-002 v1.5 is unchanged. Proposed runtime objects below require separate physical approval. No production schema or live state is asserted.

## Proposed permission and lifecycle contract

Platform permissions proposed for review are `platform.health.read` and `platform.audit.read_redacted`. Health contains aggregate service status only. Audit exposes an allowlist of action, time, outcome and opaque event reference. No private candidate, recruiter or organisation records. No platform grant confers grant issuance, account provisioning or Super Admin rights. An independently authorised operator is required for issuance and revocation. The identity of that authority, maximum grant duration and audit reviewer require explicit agreement before enabling any operation. Deny issuance when authority is absent.

Use half-open grant intervals from start inclusive to expiry exclusive, measured by server time. Serialize grant changes by locking the existing recipient user row, even when no grant exists. Under that lock recheck grantor eligibility, reject self-grant and overlapping unrevoked intervals for the same permission, and atomically record grant and audit. Renewal revokes the old grant and creates a new grant in the same transaction. Revocation and sensitive operations recheck current authority and grant under the same serialization protocol. On failure roll back mutation and audit together. Status changes use the account lock and invalidate protected sessions through live status checks on every request. Previously returned data cannot be recalled.

Controlled organisation creation requires a separately authorised operator, whose authority is not conferred by the platform grant. Creation and explicit initial owner membership occur atomically. Require active verified recipient accounts and an approved scoped role. The creator gains no implicit membership. Only current authorised organisation administrators can manage permitted memberships. Lock the organisation row, recheck actor authority and status inside the transaction, then change membership and append audit. Serialize ownership transfer on the same row and require an explicit authorised successor. Reject removal of the last active owner. Recovery of an ownerless organisation requires a separately authorised recovery operator and an audited decision. Creation and recovery authority and role capabilities remain policy inputs. No discovery, candidate invitations, ranking, comparison, unrestricted CV access or unapproved messaging. PO-PACK-08/09 remain in force.

Candidate onboarding requires explicit action by an active email-verified account. Lock the account, recheck eligibility and find or create its single private profile. A uniqueness conflict may only be resolved by rereading the same authenticated owner's profile. Reject orphan or conflicting references. Store onboarding completion on the profile; it supplies no recruiter or platform rights. No email matching, demo conversion, automatic backfill or invented name components. Preserve submitted application, CV version and assessment snapshots independently of mutable profile data.

## Proposed data specification

Types below use `account-key` for the canonical users primary-key type and `key` for a generated identifier of the same type unless stated otherwise. Source Laravel id() suggests PostgreSQL bigint, while HF-DB-002 v1.5 uses UUID. Confirm target identity and type under separate authorization. Match all references to their parent type. No change to the existing user key solely for this feature. All timestamps are timezone-aware. Proposed names require collision review.

| Object | Proposed columns and constraints |
| --- | --- |
| users (additive) | account_status varchar(20), constrained to pending/active/suspended/closed. Existing rows remain pending until separately classified. Email verification continues to use email_verified_at. Status changes require separately authorised operators. |
| platform_permission_catalogue | permission_key varchar(100) primary key, description text not null. Seed only an approved catalogue under separate authorization. |
| platform_grants | id key primary key, recipient_id and grantor_id account-key non-null restrictive user FKs, permission_key restrictive catalogue FK, starts_at and expires_at timestamps non-null, revoked_at nullable, reason_ref varchar(160) non-null. Check grantor differs from recipient, expiry after start and revocation at or after start. Index recipient_id/permission_key/expires_at. Serialize overlap checks on recipient row. |
| organisations | id key primary key, name varchar(255) non-null, status varchar(20) constrained active/suspended/closed, created_by account-key restrictive FK, created_at timestamp non-null. No implicit owner. |
| organisation_roles | id key primary key, organisation_id restrictive FK, role_key varchar(100) non-null. Unique organisation_id/role_key and organisation_id/id. |
| permissions | permission_key varchar(100) primary key. Catalogue requires approved capabilities. |
| role_permissions | organisation_id and role_id composite restrictive FK to organisation_roles, permission_key restrictive FK to permissions. Primary key organisation_id/role_id/permission_key. |
| organisation_memberships | id key primary key, organisation_id restrictive FK, user_id account-key restrictive FK, role_id key, status varchar(20) constrained pending/active/suspended/revoked, activated_at and revoked_at nullable. Composite organisation_id/role_id restrictive FK to organisation_roles. Unique organisation_id/user_id and organisation_id/id. Index user_id/status and organisation_id/status. |
| organisation_ownership_events | id key primary key, organisation_id, membership_id, actor_id, event_type varchar(20), reason_ref varchar(160), created_at. Composite restrictive organisation_id/membership_id FK to memberships, actor_id restrictive user FK. Event type initial/transfer/recovery. Lock organisation and validate current owner and successor before append. Current owner must be determinable from ordered events; add an organisation-scoped monotonic sequence with unique organisation_id/sequence. |
| candidate_profiles | id key primary key, user_id account-key non-null unique restrictive user FK, visibility varchar(20) non-null default private constrained to private, onboarded_at timestamp non-null, revision bigint non-null default 1, profile fields only as separately mapped approved fields, created_at and updated_at. |
| operation_receipts | id key primary key, actor_id restrictive user FK, operation varchar(100), scope_ref varchar(160), idempotency_key varchar(100), request_hash char(64), result_ref varchar(160), created_at. Unique actor_id/operation/scope_ref/idempotency_key. Lock actor for creation of absent receipt, recheck authorization on replay, reject hash mismatch with 409. Avoid lock inversion with organisation and recipient locks by acquiring account locks in ascending key order before organisation locks. |
| audit_events | id key primary key, actor_id restrictive user FK, action varchar(100), scope_ref varchar(160), outcome varchar(20), occurred_at timestamp, reason_ref varchar(160) nullable. Index scope_ref/occurred_at and actor_id/occurred_at. Restrict mutation to append-only service; deny update/delete to application role. Denials recorded without private payloads or credentials. Retention and audit reader require approval. |

Existing organisation and permission working definitions are in HF-DB-002 §§8.1–8.6. Reuse compatible target objects where verified, with no duplicate role structures. Index all referencing FKs where not covered by leading unique indexes. Enforce same-tenant membership references for ownership events. No cascade deletion of history. Exact existing CV/application/assessment references are outside this identity package until independently mapped. Disable dependent operations until mapping proves ownership and immutable snapshot references. Current profile edits never update historical evidence.

## Proposed API and authorization

All routes are proposals. Require session authentication and CSRF on mutations. No-store responses for private data. 401 for unauthenticated, 403 for forbidden operations, 404 for inaccessible resource identities, 409 for conflicts, 422 for validation. Recheck current account, grants and scoped membership server-side. Never trust client role or owner.

| Route | Required authority and outcome |
| --- | --- |
| GET /api/v1/auth/me | Authenticated account, current server-derived capabilities only. |
| GET /api/v1/platform/health | Active platform.health.read grant, aggregate allowlist. |
| GET /api/v1/platform/audit | Active platform.audit.read_redacted grant, allowlisted projection only. |
| POST /api/v1/operator/platform-grants | Independently authorised grant operator, recipient, permission, expiry and reason. Reject self-grant and overlap. |
| POST /api/v1/operator/platform-grants/{id}/renew | Independently authorised grant operator, atomically replace eligible grant. |
| POST /api/v1/operator/platform-grants/{id}/revoke | Independently authorised grant operator, idempotent revocation. |
| POST /api/v1/operator/organisations | Authorised creation operator, explicit initial owner, idempotency key. |
| POST /api/v1/organisations/{id}/memberships | Active scoped membership management permission, explicit recipient and approved role. No self-escalation. |
| POST /api/v1/organisations/{id}/memberships/{member}/activate | Authorised scoped activation after recipient verification. Pending membership has no access. |
| POST /api/v1/organisations/{id}/memberships/{member}/suspend or /revoke | Authorised scoped management, reject last-owner removal. |
| POST /api/v1/organisations/{id}/ownership-transfer | Authorised scoped owner transfer to active member, atomically record event. |
| POST /api/v1/operator/organisations/{id}/recover | Separately authorised recovery operator, reviewed recovery evidence required. |
| POST /api/v1/candidate/onboarding | Active verified account, explicit intent, return own profile idempotently. |
| GET, PUT /api/v1/candidate/profile | Active verified account with own profile, revision check on update. |

The operator authority, permission catalogue, duration limit and recovery approval remain unresolved. Until defined, operator endpoints must not be enabled. Recheck authorization before replaying a stored receipt. Hash canonical request content, scope and actor, and reject key reuse with different content. Never return another actor's result. Lock account rows in stable order before organisation rows. On deadlock abort or bounded retry with the same receipt key. No frontend-only authorization. Clear private state on logout, expiry and failed revalidation and ignore stale responses.

## Non-executable migration and recovery sequence

1. Obtain separate authorization for target identity and inventory inspection. Confirm key types, object collisions, existing data, backup and independently tested restore. Abort on unclassified accounts or incompatible keys.
2. Specify additive account lifecycle and permission catalogue changes first. Do not activate existing accounts automatically. Review bounded lock and statement timeouts for the target and transaction boundaries before approval.
3. Specify organisation, role, membership and ownership structures in dependency order, then platform grants, profiles, receipts and audit. Validate constraints and indexes before enabling routes. No demo backfill.
4. Verify synthetic foreign keys, tenant references, concurrency, replay, revocation and snapshot integrity in independently authorised isolation. Enable application routes only after review and verification.
5. Disable routes first on failure. Roll back only verified empty unused additive objects under separate approval. Preserve populated data and use reviewed forward recovery. Record restore and cleanup evidence.

## Review and operational gates

Proposed environment must be disposable, explicitly identified, isolated from protected systems and use restricted temporary credentials and synthetic data. Platform and Security must independently verify preflight, secret handling, monitoring, audit access, cleanup and production denial before execution. QA must reproduce the linked acceptance cases and browser journeys after authorization. No live verification is implied.

Required reviews include architecture, security/privacy, database, QA, platform and independent challenge of this exact version. Any material change requires new checksums and affected re-review. Authority, maximum duration, permissions, audit retention, target type and exact migration budgets remain open. No executable migrations, database writes, provisioning, Git staging or production deployment are permitted.
