# HireFit MVP candidate security review

## Scope

Static inspection of DemoIdentity, DemoActor, ApplicationAccess, candidate CV library and assessment controllers, DemoController and API routes. No runtime tests, database access or formal approval were performed.

## Findings

| Area | Evidence and risk | Application action |
|---|---|---|
| Identity | DemoIdentity accepts seeded bearer tokens in local/testing. DemoActor rechecks token hash and actor identity. Environment restriction reduces accidental exposure but does not provide production sessions, expiry, recovery or abuse controls. | Keep demo restricted to isolated synthetic use. Specify verified identity and session revocation before real accounts. |
| Ownership | CandidateAssessmentController scopes CV lookup to candidate ID and records to actor identity. ApplicationAccess checks candidate ownership or recruiter organisation, capability and state. DemoController joins CV by candidate as well as ID. | Retain server checks on every path. Exercise cross-candidate and cross-tenant requests, nested IDs and permission changes during transactions. |
| CV handling | CandidateCvLibraryController stores uploaded bytes in a quarantined record and refuses selection until validated. No scanner is configured. | Keep quarantine inaccessible; review storage permissions, scanning, resource limits and digest binding before release. Validate file inspection against malformed input independently. |
| Assessment | CandidateAssessmentController checks owned JD and validated owned CV and stores input provenance. In-platform result access is owner scoped. | Verify immutable input versions and evidence references, sensitive output filtering and challenge history with independent tests. |
| Disclosure | Candidate CV and assessment responses use no-store. Workspace contains broader demo projections. | Review each response and logs for nested sensitive values; use purpose specific projections and no-store on sensitive responses. |
| Revocation | DemoActor refreshes identity on checks. Authorization can change after a check and before a write or delivery. | Coordinate sensitive operations with current authority at commit and delivery. Test revocation races and independent sharing grants. |

## Policy boundaries

Withdrawal revokes ordinary recruiter review immediately. Final rejection separately ends ordinary assessment and evidence access. Cancellation access remains open. Consent grants no discovery or CV access. CV submission is optional and validated CV is required before assessment. Comparison and ranking remain paused.

## Evidence needed

QA needs isolated negative access, revoked session, unsafe file, concurrent mutation and stale delivery tests. Security and Privacy need independent review of storage, retention, purpose limitation and audit coverage. Production identity, operational isolation and legal compliance remain unverified. No formal approval is recorded.

## Identity mapping design challenge

Static review of HF-MVP-IDENTITY-MAPPING-DESIGN.md. No SQL execution or live schema inspection occurred.

- The unique non-null user foreign key establishes one profile per account, with restrictive deletion. It does not establish verified identity, candidate entitlement or suspension. Require authenticated server identity, verified email and approved onboarding entitlement before creation. Reject supplied owner IDs.
- The proposed bigint key diverges from the UUID working design. Confirm actual users.id type and naming in an authorised environment. No migration from demo actors or email matching is safe without explicit ownership evidence.
- The private-only check prevents accidental public visibility in this proposal. It does not authorize reads. Enforce owner checks on every query and update, prevent mass assignment of user_id and visibility, and avoid revealing other accounts through errors.
- Required first and last names need an approved onboarding rule. Never infer them from a full name. Minimise contact details and summaries in logs and shared projections.
- Account locking and uniqueness address duplicate creation. Recheck onboarding entitlement under the lock. PostgreSQL uniqueness violations abort the transaction, so retry by rolling back and re-reading the authenticated owner's record in a fresh transaction.
- The proposal lacks account suspension enforcement, session revocation and revision storage. Specify the application enforcement and separate approved design dependencies before claiming lifecycle protection.
- Rollback locking and the empty-table check protect against concurrent inserts. Dependency failures should stop rollback. Confirm backups and access restrictions and plan forward recovery once data exists. Limit DDL to the reviewed privileged deployment identity.

The proposal remains dependent on approved entitlement, required fields, key type and lifecycle decisions. Independent QA should verify cross-account denial, concurrent onboarding, revoked accounts and rollback failure handling. No formal approval is recorded.
