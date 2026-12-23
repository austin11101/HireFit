# HF-MVP-023 R3 implementation proposal

Version 0.1 · Review candidate · 21 December 2026

**Not authorised for implementation.** Policy authority is [PO-DEC-001](HF-MVP-023-PO-DEC-001-RECORD.md). All identifiers, endpoints, storage and lifecycle choices below are proposed. No executable migration or provisioning command is supplied.

## Scope and integration

Use Laravel session authentication and CSRF protection, React workspace navigation and server-side policies. Extend AccountWorkspacePolicy only after durable entitlements exist. SessionAuthController must return server-derived, currently valid capabilities and no private records. Keep DemoIdentity and demo file stores isolated from real accounts. Existing demo routes confer no account access.

Proposed permissions are platform.health.read and platform.audit.read_redacted. They cover aggregate health and redacted platform audit events only. Neither permits account management, grant issuance, provisioning, private records or organisation data. A separate independently authorised operator must issue grants. The authority, maximum duration and audit reviewer must be confirmed before implementation. Deny all grants until this authority exists. No self-grants. Renewal creates a new authorised grant and ends the previous grant atomically. Check expiry, revocation, account status and permission at each protected operation. Audit actor, subject, action, time, outcome and reason reference without secrets or private payloads.

Organisation creation requires a separately authorised operator. Create the organisation and explicitly assign its initial administrator in one transaction, with an audit record. The creator gains no implicit ownership. An authorised organisation administrator may manage only scoped recruiter memberships with a reviewed permission catalogue. Pending memberships confer no access. Suspension and revocation deny access immediately. Transfer and recovery require a separately authorised process and an audit trail. The identity of the creation and recovery authorities and exact recruiter permissions remain unresolved. No discovery, ranking, comparison, candidate invitations or unrestricted CV access.

Candidate onboarding requires an active, email-verified authenticated account and explicit onboarding. Resolve owner only from the authenticated account. Create zero or one private profile, using a unique non-null user reference matching the canonical user key. Lock the account during creation and handle uniqueness races by rereading the same owner's profile. Reject conflicts and orphans. No email linking, demo conversion or automatic backfill. Current profile changes never rewrite submitted applications, CV versions or assessment snapshots.

## Proposed API contract

These routes are proposed integration points, absent from the current account implementation. Require authenticated session, CSRF for mutations and current server-side authorization. Return 401 for missing authentication, 403 for insufficient authority, 404 for inaccessible resources where existence must be concealed, 409 for conflicting state and 422 for invalid input. Never accept client roles or owner IDs as authority.

| Method and path | Authorization and behavior |
| --- | --- |
| GET /api/v1/auth/me | Authenticated account, server-derived capabilities, no-store. |
| GET /api/v1/platform/health | Current platform.health.read grant, aggregate fields only. |
| GET /api/v1/platform/audit | Current platform.audit.read_redacted grant, redacted allowlist only. |
| POST /api/v1/operator/platform-grants | Independently authorised operator only, never a platform grant holder by default. Block until authority is defined. |
| POST /api/v1/operator/organisations | Separately authorised creation operator, explicit initial administrator and idempotency key. |
| POST /api/v1/organisations/{id}/memberships | Current organisation administrator with approved membership permission, explicit recipient and scoped role. |
| POST /api/v1/organisations/{id}/memberships/{id}/revoke | Current scoped administrator, forbid escalation and unsupported owner removal. |
| POST /api/v1/candidate/onboarding | Active verified account, explicit intent, idempotently return its private profile. |
| GET, PUT /api/v1/candidate/profile | Authenticated active verified owner, private response, revision-checked update. |

Grant revocation, renewal, organisation suspension, ownership transfer and recovery need exact operator contracts before approval. No endpoint becomes available through this document. Clear private client state on logout, expiry and failed revalidation. Workspace selection is navigation only. Recheck every protected resource including file access.

## Proposed physical model

Names below describe proposed runtime objects, not changes to the 46-table working inventory. Reconcile naming against HF-DB-002 v1.5 and the actual target under separate authorization. Do not assume the working schema is deployed.

| Object | Proposed keys, constraints and indexes |
| --- | --- |
| users | Retain canonical primary key. Add approved account status and lifecycle enforcement only after policy review. No default activation of existing accounts. |
| platform_permission_catalogue | Unique permission key, explicit allowlist. No organisation roles confer platform permissions. |
| platform_grants | User references for grantor and recipient, permission FK, start and expiry, revocation time and reason reference. Restrictive FKs, expiry after start, no self-grant, recipient/permission lookup index. Serialize changes per recipient and permission to prevent overlapping active grants. |
| organisations | Stable key, status and creation audit reference. Initial ownership explicitly recorded through scoped membership and ownership history. No creator default. |
| organisation_roles, permissions, role_permissions | Unique organisation/role key and permission key, role-permission uniqueness, scoped composite role references. Role capability catalogue requires review. |
| organisation_memberships | Account and organisation FKs, unique organisation/account, composite organisation/role FK, lifecycle status and timestamps. Index account and organisation/status. Ownership assignment must reference a membership in the same organisation. |
| organisation_ownership_events | Organisation and scoped membership references, actor, reason, timestamp, prior/new ownership. Lock organisation during assignment and transfer. Define recovery authority before use. |
| candidate_profiles | Unique non-null user FK with matching canonical key type and restricted deletion, private visibility. Profile key separate from user key. No inferred names. |
| audit_events | Actor and scoped resource references, action, outcome, timestamp and redacted metadata. Append-only access controls and retention policy require review. Index scope/time and actor/time. |

Exact field types, status transitions, permission catalogue and all composite constraints need Database Architect confirmation. Existing working CV, application and assessment objects must retain immutable version references. Their runtime mapping and historical retention require separate verification. This proposal does not authorize new schema objects.

## Migration and recovery specification

1. Under separate authorization confirm target identity, key types, existing objects, data and backup restoration. Abort on collisions or unclassified existing users.
2. Plan additive lifecycle and permission structures first, then organisation membership and ownership, candidate references and audit integration. Review lock duration and index creation against target size. Do not backfill from email or demo records.
3. Verify constraints, tenant references, authorization and concurrency in an isolated synthetic environment. Enable routes only after data and policy gates pass.
4. Roll back application access first. Remove only verified unused additive objects under an approved rollback plan. If data or dependencies exist, preserve them and use a reviewed forward recovery procedure. No destructive automatic rollback.

## Operational and test controls

Use isolated synthetic data, scoped temporary credentials, no protected connectivity, no secret logging and independent environment checks before execution. Audit privileged actions and denials with restricted access. Verify session invalidation, expiry, revocation, stale tabs, cross-tenant denial, concurrent onboarding and historical integrity. QA must reproduce results after separate authorization.

## Exclusions and open conditions

No production deployment, executable migrations, database writes, account provisioning, grants, organisation creation, real data, Git staging or history changes. Grantor and creation/recovery authorities, permission and duration policy, account lifecycle, audit retention, target schema compatibility and historical mapping need review. Any material change requires a new version, checksum and affected re-reviews.
