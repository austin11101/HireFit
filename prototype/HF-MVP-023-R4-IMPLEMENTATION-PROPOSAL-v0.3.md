# HF-MVP-023 R4 implementation proposal

Version 0.3 · 21 December 2026 · Frozen review candidate

**BLOCKED / IN REVIEW. No implementation or execution authorised.** This supersedes R3 v0.2 for design review only. R3 evidence remains unchanged. PO-DEC-001 approves policy direction with conditions.

## Approved policy

Admin permissions are platform-scoped, independently granted, expiring, revocable and audited. Recruiter organisations and membership require controlled creation and explicit initial ownership. Candidate profiles are private and unique to active verified accounts explicitly entering onboarding. The canonical user key does not change. No automatic Super Admin, discovery, candidate invitations, ranking, comparison, unrestricted CV access or unapproved messaging.

## Design specification

- [Admin permission lifecycle](HF-MVP-023-R4-ADMIN-PERMISSION-LIFECYCLE.md) defines scoped read permissions, independent authority, expiry and revocation.
- [Recruiter ownership lifecycle](HF-MVP-023-R4-RECRUITER-OWNERSHIP-LIFECYCLE.md) defines scoped membership, ownership, recovery and tenant checks.
- [Candidate identity and onboarding](HF-MVP-023-R4-CANDIDATE-IDENTITY-AND-ONBOARDING.md) defines explicit onboarding and persistent private ownership.
- [Database physical design](HF-MVP-023-R4-DATABASE-PHYSICAL-DESIGN.md) defines proposed objects, references, lock ordering, receipts and non-executable migration sequence.
- [Security and audit design](HF-MVP-023-R4-SECURITY-AND-AUDIT-DESIGN.md) defines fail-closed enforcement, audit durability and redaction.
- [Platform and environment design](HF-MVP-023-R4-PLATFORM-AND-ENVIRONMENT-DESIGN.md) defines isolation and recovery gates.
- [QA acceptance plan](HF-MVP-023-R4-QA-ACCEPTANCE-PLAN.md) defines synthetic test oracles and execution layers.

## Integration and application scope

Extend Laravel account policies and session capabilities with live status and scoped authorization only after database and authority gates. Add scoped services for grants, organisation creation, membership lifecycle and ownership, and candidate onboarding. React consumes server-derived capabilities, clears private state and rejects stale responses. Existing demo identity paths remain separate. Mutations require CSRF and revision or idempotency controls as applicable.

Proposed routes require authenticated identity and current authority. Operator grant issue, renew and revoke require independently established grant_manage authority. Organisation creation requires org_create; recovery requires org_recover. Account status changes require account_status. Membership and ownership transfer require current same-tenant approved authority. Candidate onboarding requires active verified identity and explicit intent. GET and PUT profile resolve the owner from the session. No client role or owner claim is trusted. Unauthenticated requests return 401, forbidden actions 403, inaccessible resources 404, conflicts 409 and invalid input 422. Private responses are no-store.

## Database-dependent work

The physical design proposes additive users.account_status and operator_authorities, platform_permission_catalogue, platform_grants, organisations, organisation_roles, permissions, role_permissions, organisation_memberships, organisation_ownership_events, candidate_profiles, operation_receipts and audit_events. Reuse existing compatible objects only after authorised inventory. Do not change HF-DB-002 v1.5 or the canonical user key. No executable migration, write or provisioning is authorised. Exact target key, collisions, field mapping, migration budgets and operational runbook require separately authorised evidence.

## Gates and unresolved decisions

The Product Owner must designate independent trust-root operators and approve grant duration, permission catalogues, ownership recovery, account status classification and audit/receipt retention. No default authority or duration is invented. Keep routes disabled until these decisions and separate authorization exist. Historical CV/application/assessment ownership mapping remains outside this identity package and must be verified before enabling dependent workflows.

Static reviewer outcomes and conditions are recorded in the [findings register](HF-MVP-023-R4-FINDINGS-REGISTER.md) and six R4 review reports. No runtime or physical schema approval is claimed. The [separate authorization requests](HF-MVP-023-R4-IMPLEMENTATION-AUTHORIZATION-REQUEST.md) remain blocked until material findings and authority gaps are resolved. No database execution, provisioning, deployment or Git publication is permitted.

## Checksum and review control

The SHA-256 of this file is recorded in the execution report and review baseline to avoid a self-referential checksum. Supporting design files are part of the frozen baseline. Any material change requires a new version, new hashes and affected re-review.
