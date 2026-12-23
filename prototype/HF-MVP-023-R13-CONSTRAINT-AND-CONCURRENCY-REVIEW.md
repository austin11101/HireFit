# R13 constraint and concurrency review

Static proposed controls only. No migration or concurrency execution was performed. The R11 source has no visible business objects. R12's proposal uses bigint while HF-DB-002 v1.5 uses UUID. Select and document a consistent key strategy before approval, including Laravel model compatibility; do not change an existing canonical key.

| Invariant | Enforcement | Mechanism and concurrency |
| --- | --- | --- |
| One private profile per eligible user | Both | Non-null unique user FK; lock authenticated user, verify active and verified status, create or return profile atomically. Never link by email. |
| Suspension and reactivation | Both | Lock user, increment session generation on suspension; check generation and eligibility on every protected request. Fresh authentication does not restore revoked rights. |
| Membership and tenant integrity | Both | Composite organisation/role and organisation/membership FKs; lock users then organisation, check active membership and permission on every request and indirect file access. |
| Last owner and transfer | Both | Serialize on organisation after ordered user locks; recheck eligible owner and successor. Reject last-owner removal; suspension proceeds and suspends organisation access if necessary. Append ownership event and audit atomically. |
| Recovery | Both / unresolved policy | Bind case to organisation and successor, unique approval actors and authority purposes; require current independent mandates and unchanged evidence under locks. Evidence sources, freshness, adjudication and appeals remain open. |
| Active application uniqueness | Both | Partial unique (candidate_profile_id,vacancy_id) for SUBMITTED, UNDER_REVIEW, SHORTLISTED, OFFERED. Lock candidate/vacancy and recheck eligibility; private drafts excluded. |
| Lifecycle and reconsideration | Both | Append transition events; service checks graph, actor, confirmation/reason and deadlines under lock. Terminal originals unchanged; new linked application only under approved conditions. |
| CV and assessment provenance | Both | Composite ownership/version FKs plus validated-state checks under application lock. Immutable snapshots and new assessment versions; restrict update/delete rights. |
| Grant separation | Both | Unique request/actor and request/purpose; bind authority to actor and purpose. Lock involved users in stable order; recheck current independent mandates, requester/recipient exclusion and immutable hash. |
| Grant expiry, renewal and revocation | Both | Check duration positive and at most 60 minutes. Serialize recipient/scope operations and recheck server time on each use. Fresh dual approval for renewal; revoke applies on next check. |
| Audit and replay | Both | Unique actor/operation/scope/key receipt; mutation, receipt and success audit commit together. Reauthorize before replay and compare hash. Denial sink must survive rollback; fail closed and alert if unavailable. |
| Platform read scopes | Both / unresolved activation | Deny by default, exact projection and purpose only; both scopes disabled until separately authorized and verified. Never infer Super Admin authority. |
| Retention | Unresolved policy | Purpose-based framework approved; periods, disposal and hold-release authority remain pending Privacy/legal input. No automated deletion. |

## Lock protocol

Use READ COMMITTED and acquire all affected user rows in ascending key order, then organisation rows, then child rows in stable order. All writers including suspension, membership revocation and authority changes must comply. If discovery changes the lock set, restart with the complete set. Bound deadlock retries and preserve idempotency keys. A row lock on a missing profile cannot serialize creation; lock the existing user row and retain the unique FK. Cross-row eligibility, overlap and current authority are not ordinary CHECK constraints. Verify with independent concurrent connections after separate authorization.

## Nullable references

MATCH SIMPLE skips matching when any referencing column is null. For optional current-version pointers, mandatory owner keys plus a single nullable pointer permit absence safely. For paired nullable references use explicit all-null/all-present checks or MATCH FULL on wholly optional tuples. Composite FK targets require matching unique keys and types. Retention and deletion must preserve referenced history.
