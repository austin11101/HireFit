# R4 physical design proposal

Design only for v0.3. The target is a separately authorised disposable PostgreSQL environment. Actual schema is unknown. The working HF-DB-002 v1.5 inventory remains unchanged. Reuse compatible target objects only after authorised inventory and collision review. No SQL or migration files are supplied.

## Types and conventions

U means the exact canonical users.id type, inferred bigint from Laravel id() source, UUID in the working design. Never change users.id for this feature. G means generated bigint identity primary key. T means timestamptz. Unless marked nullable, proposed columns are NOT NULL. All FKs use matching types, ON UPDATE RESTRICT and ON DELETE RESTRICT. Text lengths below are maximums. Timestamp order checks are required. All names are proposed and collision checks are mandatory.

## Object inventory

| Object | Columns and constraints | Indexes and cardinality |
| --- | --- | --- |
| users, altered | account_status varchar(20) pending/active/suspended/closed, default pending; existing email_verified_at remains nullable. Existing users require authorised classification. | Existing PK and email unique retained. No automatic activation. |
| operator_authorities, new | id G, user_id U FK users, purpose varchar(40) grant_manage/org_create/org_recover/account_status/owner_transfer, approved_by_ref varchar(160), starts_at T, expires_at T, revoked_at T nullable. Check expiry > start. Independent approval outside this grant model required. | Unique user_id/purpose, indexed current authority by purpose/expiry. No authority granted through platform grants. Revocation and reapproval require separately designated authority. |
| platform_permission_catalogue, new | permission_key varchar(100) PK, description varchar(255). Only approved catalogue entries. | PK lookup. |
| platform_grants, new | id G, recipient_id U and grantor_id U FKs users, permission_key FK catalogue, starts_at T, expires_at T, revoked_at T nullable, reason_ref varchar(160), authority_id bigint FK operator_authorities. Check grantor differs from recipient, expiry after start, revocation >= start. | Index recipient_id/permission_key/starts_at and grantor_id. Serialize overlap checks on recipient. Multiple non-overlapping grants allowed. |
| organisations, new | id G, name varchar(255), status varchar(20) active/suspended/closed, created_by U FK users, created_at T. | PK, created_by index. |
| organisation_roles, new | id G, organisation_id bigint FK organisations, role_key varchar(100). | Unique organisation_id/role_key and organisation_id/id. |
| permissions, new or reuse | permission_key varchar(100) PK. Only separately approved recruiter capabilities. | PK. |
| role_permissions, new or reuse | organisation_id bigint, role_id bigint, permission_key FK permissions. Composite FK organisation_id/role_id to organisation_roles. | PK organisation_id/role_id/permission_key, permission_key index. |
| organisation_memberships, new | id G, organisation_id bigint FK organisations, user_id U FK users, role_id bigint, status varchar(20) pending/active/suspended/revoked, activated_at T nullable, revoked_at T nullable. Composite FK organisation_id/role_id to organisation_roles. Active requires activated_at and no revoked_at; revoked requires revoked_at. | Unique organisation_id/user_id and organisation_id/id. Index user_id/status, organisation_id/status and organisation_id/role_id. |
| organisation_ownership_events, new | id G, organisation_id bigint, sequence bigint > 0, membership_id bigint, actor_id U FK users, event_type varchar(20) initial/transfer/recovery, reason_ref varchar(160), occurred_at T. Composite FK organisation_id/membership_id to memberships. | Unique organisation_id/sequence, index organisation_id/membership_id and actor_id. Latest sequence defines owner. Append under organisation lock. |
| candidate_profiles, new | id G, user_id U FK users unique, visibility varchar(20) private only, onboarded_at T, revision bigint default 1 > 0, created_at T, updated_at T. Approved profile fields need separate mapping. | Unique user_id supplies lookup. Each profile exactly one user, user zero or one profile. |
| operation_receipts, new | id G, actor_id U FK users, operation varchar(100), scope_ref varchar(160), idempotency_key varchar(100), request_hash char(64), result_ref varchar(160), created_at T. | Unique actor_id/operation/scope_ref/idempotency_key. Receipt and mutation commit together. |
| audit_events, new or reuse | id G, actor_id U FK users nullable for unauthenticated denials, action varchar(100), scope_ref varchar(160), outcome varchar(20), occurred_at T, reason_ref varchar(160) nullable, correlation_id varchar(100). | Index scope_ref/occurred_at and actor_id/occurred_at. App role insert only; separate redacted reader. Retention and deletion require independent governed process. |

Operator authorities are an independently approved trust root, with evidence retained outside routine grant management. Do not bootstrap them from platform grants. The owner of approval, lifecycle, expiry and recovery policy remains unresolved. A revoked authority cannot authorise new actions. If the trust root cannot be verified, deny. No operator-authority provisioning is authorised.

## Transactions and integrity

Lock all involved users in ascending canonical key order, then organisations in ascending id order, then child rows. Recheck current authority, account status and membership after locking. Protected reads materialise authorised results under the same locks. No external side effects before commit. Bounded retry on deadlock with the same receipt key. Revocation and status changes use the same order. Any returned data predating revocation cannot be recalled.

Grant interval is [start, min(expiry, revocation)), with no effective interval after revocation. Reject overlap with existing effective intervals for the same recipient/permission under recipient lock. Renewal revokes old and creates new atomically after fresh authority check. Membership and ownership changes lock organisation, validate same tenant and append audit. Ownership transfer increments sequence under lock. Account suspension denies access immediately and triggers organisation suspension if it removes the last eligible owner. Recovery requires independent authority.

Onboarding locks the authenticated account, checks active and verified, and inserts or returns only that account's profile. Unique FK prevents duplicates. Receipt replay checks current authority and request hash, returning 409 on mismatch. Canonical hash is SHA-256 of deterministic UTF-8 JSON with sorted keys, operation, scope and actor, excluding credentials. Receipt retention needs approval; never reuse expired keys as fresh requests without an approved policy.

Successful mutation and audit append commit together. Denials require a separate durable restricted sink after rollback. If unavailable, deny and alert through an independent failure channel. No private payload. Append-only privileges and retention require separate operational review.

## Non-executable migration and recovery specification

1. Separately authorise target inventory and backup/restore verification. Abort on identity, type or object collision. Establish target-specific lock and statement budgets before approval.
2. Add nullable lifecycle support, classify existing users explicitly, then enforce approved non-null status. Never mark all users active. No demo backfill. Provision operator authority only under its separate approval.
3. Create or reconcile catalogues and organisations, roles, memberships, ownership events, grants, profiles, receipts and audit in FK dependency order. Validate constraints and indexes before enabling routes. Reconcile pre-existing records explicitly.
4. Test integrity, rollback and concurrency in isolated authorised synthetic infrastructure. Disable routes on failure. Remove only proven empty unused additive objects under separate approval. Preserve populated data and recover forward using verified backups and reviewed procedures.

Existing CV, application and assessment historical references are outside this identity package. Disable dependent operations until their exact owner/tenant/version mapping is reviewed. Do not cascade changes into snapshots. No change to the 46-table working inventory is authorised.
