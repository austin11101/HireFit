# HF-MVP-023-R3 Database Architect review

Scope — Static design review, 21 December 2026. Disposition **Blocked — separate authorization** for execution and **Open** for final design review. This is not live schema verification or formal database approval.

## Baseline and evidence

The requested HF-MVP-023-DB-IMPLEMENTATION-PROPOSAL.md and R2 execution report were not found in the prototype inventory. No complete set of three implementation specifications was found. The Admin, Recruiter and Candidate decision packs are policy/design direction, and HF-MVP-IDENTITY-MAPPING-DESIGN.md is a candidate-only review draft. Review cannot approve an exact comprehensive physical proposal or migration sequence that has not been supplied.

HF-DB-002 v1.5 §§6.1, 7.1, 8.1–8.6 describes UUID users/profile and organisation-scoped roles, permissions and memberships. The prototype migration source backend/database/migrations/0001_01_01_000000_create_users_table.php uses Laravel id() and lacks an account status field. The default PostgreSQL mapping is bigint. The 2026_12_17_000001_create_prototype_domain.php and 2026_12_18_000001_extend_prototype_recruitment_workflows.php sources describe demo structures. None establishes a live canonical profile or platform grant. Actual deployed types and data are unknown. Confirm them only under separate authorization.

## Model findings

| Area | Finding and required design evidence |
| --- | --- |
| Admin | No durable platform permission grant model demonstrated. Separate platform from organisation roles. Define independently authorized grantor and recipient references, scope, expiry, revocation and audit retention. Specify uniqueness/concurrent renewal rules, indexed current-grant lookups and append-only audit integrity. No self-grant or automatic superuser. Policy approval supplies no grantor or permission catalogue. |
| Recruiter | Working design supports organisation-scoped membership, unique organisation/user and composite organisation/role reference. Runtime demo organisations and actors cannot establish membership. Define explicit initial ownership, creation authority, status and recovery, atomic assignment, membership uniqueness, role tenant FK, permission uniqueness, indexes and restricted deletion. Require lifecycle revocation checks and audit. Do not backfill from demo actors or grant creator ownership. |
| Candidate | PO-DEC-001 requires zero or one private profile per eligible verified active account, explicit onboarding and matching canonical key type. Unique non-null user FK with restrictive deletion supports cardinality. Serialize onboarding on account and handle uniqueness races by rereading only the authenticated owner's profile. Reject orphan and conflicting references. No email linking or automatic backfill. Account status and onboarding eligibility persistence are unresolved. |
| History | Candidate draft SQL does not map CV versions, applications or assessment snapshots. Define ownership and historical references separately, with immutable assessment input and no cascading update from current profile. Preserve approved retention and deletion boundaries. |

The draft identity mapping contains review-only SQL. Required first and last names are not justified by the account name alone. It omits status and onboarding entitlement. Treat it as unapproved and supersede with a complete reviewed specification before requesting authorization. Do not change the existing working inventory or generate migrations.

## Migration and recovery requirements

1. Inventory exact target objects and canonical key types under separately authorized inspection. Resolve naming collisions and identify existing data without assuming live state.
2. Specify additive changes in dependency order, with explicit constraints, indexes, preconditions, locking and bounded transaction impact. No implicit user status or entitlement backfill.
3. Document authorization and audit integration, transaction boundaries, concurrent creation and failure recovery. Specify test cases for FK, uniqueness, tenant references, expiry, revocation and historical preservation.
4. Require verified backup and isolated restore evidence before any authorized execution. Roll back application routing first. Destructive rollback is only potentially safe for verified unused empty objects without dependencies. Otherwise stop and use a reviewed forward recovery plan.
5. Obtain independent review of exact versioned objects and plans and separate Product Owner authorization. No SQL execution, database operations, migration generation or provisioning occurred.

## Review disposition

Physical design remains incomplete. Existing schema support is inferred from source only. Application authorization, eligibility enforcement and audit handling require application work and verification. New persisted grants, membership and profile support require separately authorized physical design and implementation. Refer unresolved grantor, recovery and lifecycle policy to the Product Owner where technical review cannot determine them. A separate reviewer must verify any material finding closure.

## Review of version 0.1

Reviewed HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.1.md, SHA-256 E3D879B943ACB7B6B853AD54E8C65ED524BEA240AEC7134EE27F5467334A948B. The earlier absence finding is superseded for this proposal version. Static disposition remains open.

| Finding | Severity | Required action |
| --- | --- | --- |
| DB-R3-01 | High | Physical model lists objects and general keys but leaves exact types, status constraints, composite keys and FK delete actions unspecified. Supply a complete object/column/constraint/index inventory distinguishing existing working objects from proposed runtime objects. Include ownership membership same-tenant FK and audit reference deletion semantics. |
| DB-R3-02 | High | Platform grant serialization alone lacks specified lock target and overlap definition. Specify locking on a stable existing parent, transaction isolation, uniqueness/overlap enforcement, idempotent renewal and revoke races. Grantor authority and expiry policy remain unresolved. |
| DB-R3-03 | High | Candidate status and onboarding entitlement persistence are unspecified. Define status transitions and eligibility source, matching user FK type and uniqueness, concurrency and rollback. No automatic activation or email backfill. |
| DB-R3-04 | High | Migration ordering is high level. Supply numbered non-executable migration specifications with dependency graph, lock/transaction strategy, data preconditions, collision handling, backup/restore and recovery checks. Resolve target canonical key from source and defer live confirmation to separate authorization. |
| DB-R3-05 | High | Historical CV/application/assessment mapping is deferred. Specify immutable references and tenant/owner constraints against the target inventory or explicitly exclude dependent operations until reviewed. No cascading updates to historical evidence. |
| DB-R3-06 | Medium | Define idempotency key uniqueness and scope for organisation creation, atomic initial ownership, invitation consumption where applicable, and index coverage for foreign keys and active membership lookups. |

Required disposition — revise the proposal with these details, calculate a new checksum and reopen Database Architect and affected security, technical, QA and platform reviews. No finding is verified closed. Database authorization remains separate. No SQL, database connection or migration was executed.

## Re-review of version 0.2

Artifact HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.2.md, SHA-256 7BC20B76531F94DBB636A8148B757BBE0BB035C262FFE2CA49E5B9E8EB5E05C5. Static review only.

| Finding | Evidence and disposition |
| --- | --- |
| DB-R3-01 | Improved proposed data specification supplies keys, constraints, indexes and restrictive references. Open — ownership event sequence is described in prose only. Specify its non-null column and unique constraint, membership composite FK target and all required nullability/status transition constraints in the inventory. |
| DB-R3-02 | Recipient row lock and half-open overlap protocol address absent grants and renewal. Open — specify common lock order across grantor, recipient and revocation, exact overlap predicate including revoked intervals, and grantor authority representation. Independent authority and duration remain policy gates. |
| DB-R3-03 | Status and onboarding timestamp, unique restrictive FK and lock/recheck address core concerns. Open — specify status nullability/default and classification procedure, and explicit onboarding authorization evidence before provisioning. |
| DB-R3-04 | Sequenced non-executable recovery plan improves safety. Open — specify per-object dependencies, lock/transaction budgets and rollback preconditions for the exact target, following separately authorized inventory. |
| DB-R3-05 | Dependent operations explicitly disabled until historical mapping is verified. Open for wider workflow readiness — document exact immutable references and ownership constraints before enabling those operations. Identity-only scope can remain conditional. |
| DB-R3-06 | Receipt unique scope, request hash, replay authorization and stable locking address core concern. Open — specify receipt result retention and atomic creation with organisation/membership/audit mutations, including failure and replay tests. |

Version 0.2 is suitable for further design review, with conditions. No finding is independently verified closed. Final physical approval and execution authorization remain separate. No database or migration operations occurred.
