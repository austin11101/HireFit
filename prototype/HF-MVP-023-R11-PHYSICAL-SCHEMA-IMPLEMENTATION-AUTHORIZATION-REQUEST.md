# R11 physical schema implementation authorization request

**Pending separate authorization.** This is a design request. No migration or schema execution is authorized.

## Target and evidence

Target is the dedicated local PostgreSQL development instance only, subject to verified identity and connection evidence in the R11 provisioning and connection reports. If those checks are unavailable, obtain them before authorizing execution. No existing or protected database is in scope. Current physical object inventory remains unverified by this static review.

## Proposed scope

Use HF-MVP-023 R6 Database Physical Design as the proposed design, constrained by PO-DEC-002/003. The working HF-DB-002 v1.5 is not production approval. Review exact target collisions and canonical user key type before finalizing types. Laravel users migration proposes bigint identity, which is source evidence only.

The R6 object definitions provide proposed columns, types, keys and indexes for account lifecycle, candidate profiles, organisation roles and memberships, authority appointments, permission catalogue, grant requests, approvals, grants, recovery cases and approvals, ownership events, receipts and audit events. Scope requires a unique non-null candidate user FK matching the canonical user key, private visibility, tenant-composite membership and role FKs, separate authority and approval identities, bounded grant expiry, revocation and purpose-bound audit references. Current membership, independence and authorization require service checks under ordered locks.

Prepare additive migrations in dependency order after target review. Resolve cyclic grant references in a separately reviewed step. No executable migration has been created under R11. Specify lock budgets, preconditions, backups and forward recovery before approval. Disable affected routes on failure; preserve history. Do not automatically backfill or restore privileges.

## Verification and exclusions

### Proposed inventory

The target is the newly provisioned `hirefit_r11_dev` in `hirefit-r11-postgres`, image digest and identity recorded in the [provisioning report](HF-MVP-023-R11-POSTGRES-PROVISIONING-REPORT.md). R11 created no business tables. No catalog inventory or collision inspection was performed. Confirm actual collisions and user key type before implementation.

The versioned proposal is [R6 physical design](HF-MVP-023-R6-DATABASE-PHYSICAL-DESIGN.md). Its object specification defines the proposed columns, types, checks, keys and indexes for `users` lifecycle additions, `operator_authorities`, `platform_permission_catalogue`, `grant_requests`, `grant_approvals`, `platform_grants`, `organisations`, `organisation_roles`, `permissions`, `role_permissions`, `organisation_memberships`, `recovery_cases`, `recovery_approvals`, `organisation_ownership_events`, `candidate_profiles`, `operation_receipts` and `audit_events`. These are proposals, subject to collision and compatibility review. Any required existing Laravel framework tables must be separately enumerated in the final migration scope.

Request only additive, reviewed migrations for this target. First confirm the canonical user key and lifecycle fields, then catalogues and authority, organisation and membership, grant and recovery structures, profiles, receipts and audit. Resolve the grant/request foreign-key cycle in a later migration step. No automatic backfill or privilege activation. Require bounded locks, synthetic rollback and replay tests, a verified backup/restore plan and a reviewed forward-recovery procedure. Final migration filenames, checksums and exact collision resolutions remain pending.

Database Architect must review object inventory and constraint mappings. Technical Lead must review transaction and lock protocol. Security/Privacy must review access controls, appointments and audit. QA must verify synthetic concurrent onboarding, cross-account denial, tenant boundaries, grant expiry and revocation, rollback, replay and immutable history in a separately authorized environment. Platform must verify backup and recovery procedures.

Exclude demo actor ownership linking, real account provisioning, permission activation, grant issuance, recovery, data backfill, automated deletion, production deployment and any modification of protected databases. Historical CV and assessment ownership mapping needs further design before enabling dependent routes. Unapproved read scopes, policy periods and authority appointments remain gated.

## Approval fields

Target identity and verified inventory reference, final versioned object specification, migration and rollback review, independent reviewer sign-offs, approver, date and authorization reference are pending. Request explicit approval for the final scoped migration set and the named target before any execution.
