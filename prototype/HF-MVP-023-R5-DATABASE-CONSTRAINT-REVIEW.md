# R5 database constraint review

Static proposed constraints only. R4 physical design and DB-R3-01–06 remain unapproved. No live target or SQL was accessed.

## Proposed integrity contract

Use U for canonical users.id type and bigint for new generated keys. All FK types match their targets, with restrictive update/delete. Mandatory columns are non-null. Confirm target types and collisions under separate authorization.

| Object | Proposed constraints |
| --- | --- |
| users | Add status pending/active/suspended/closed; final non-null default pending. Existing users require explicit classification. Add session generation counter non-null default 0 for revocation, checked against session generation on every protected request. No automatic activation. |
| operator_authorities | bigint PK, user_id U FK users, purpose restricted to approved operator purposes, approved_by_ref, starts_at, expires_at, revoked_at nullable. Unique (id,user_id,purpose). Expiry after start, revocation no earlier than start. Index user_id/purpose/expiry. Allow multiple historical grants, serialize current overlaps on user. External independent approval required. |
| platform_grants | bigint PK, recipient_id U FK users, grantor_id U FK users, permission_key FK catalogue, authority_id bigint, authority_purpose constant grant_manage. Composite FK (authority_id,grantor_id,authority_purpose) references operator_authorities (id,user_id,purpose). Check grantor differs from recipient and expiry > start. Revoked timestamp nullable, no earlier than start. Index recipient/permission/start and authority_id. Check current authority and interval overlap in locked transaction. |
| platform_permission_catalogue | permission_key PK, description non-null. Approved values only. |
| organisations | bigint PK, name, status constrained active/suspended/closed, created_by U FK users, created_at. Index created_by. |
| organisation_roles | bigint PK, organisation_id FK organisations, role_key. Unique organisation_id/id and organisation_id/role_key. |
| permissions | permission_key PK, approved capabilities only. |
| role_permissions | Composite PK organisation_id/role_id/permission_key, composite FK organisation_id/role_id to roles, FK permission_key to permissions. Index permission_key. |
| organisation_memberships | bigint PK, organisation_id FK organisations, user_id U FK users, role_id bigint, status pending/active/suspended/revoked, activated_at and revoked_at nullable. Composite FK organisation_id/role_id to roles. Unique organisation_id/user_id and organisation_id/id. Index user_id/status and organisation_id/status and organisation_id/role_id. Active requires activated_at and revoked_at null; revoked requires revoked_at. Define suspension/reactivation transition timestamps in audited service; no revoked-to-active mutation without explicit reauthorization. |
| organisation_ownership_events | bigint PK, organisation_id, sequence positive bigint, membership_id, actor_id U FK users, event_type initial/transfer/recovery, reason_ref, occurred_at. Composite FK organisation_id/membership_id to memberships; unique organisation_id/sequence. Index organisation_id/membership_id and actor_id. Append under organisation lock, reject invalid owner transitions. |
| candidate_profiles | bigint PK, user_id U unique FK users, visibility private only, onboarded_at, revision positive bigint, created_at and updated_at. One account zero or one profile, one profile exactly one account. |
| operation_receipts | bigint PK, actor_id U FK users, operation, scope_ref, idempotency_key, request_hash, result_ref, created_at. Unique actor/operation/scope/key. Persist with mutation and audit, reauthorize on replay. Retention and replay expiry need approval. |
| audit_events | bigint PK, nullable actor_id U FK users, action, scope_ref, outcome, occurred_at, nullable reason_ref, correlation_id. Index scope/time and actor/time. App insert only, restricted redacted reader, independent retention authority. Separate durable denial sink after rollback. |

## Enforcement limits

FKs cannot prove active status, current authority, legitimate independent approval or non-overlap of time ranges. Lock all involved account rows in canonical order before organisation and child rows, recheck authority and effective intervals, then atomically mutate and audit. Ownership events define current owner by latest sequence, subject to eligible membership checks. Account suspension must revoke access even if it leaves no eligible owner. No implicit owner promotion.

## Dependencies

Verify exact target types, existing objects, nullability and indexes only with separate authorization. Independent operator trust root, expiry policy, role catalogue, retention and recovery remain Product Owner decisions. Migration ordering follows users status and catalogues, organisations, roles, memberships, ownership events, grants, profiles, receipts and audit before enabling routes. Validate all constraints before use. Require bounded locks, verified restore and forward recovery for populated objects. Historical CV/application/assessment mappings remain disabled pending separate review. No executable migrations or schema changes are authorized.
