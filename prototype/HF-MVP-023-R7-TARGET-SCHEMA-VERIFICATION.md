# R7 target-schema verification

**Static evidence only.** HF-DB-002 v1.5 is a working design, R6 physical design is a proposal, and prototype migration source is not proof of deployed inventory. No database was contacted. No invariant is runtime verified.

## Object inventory

| Proposed object | Documented or prototype evidence | Remaining gap |
| --- | --- | --- |
| users lifecycle fields | Laravel users migration has id, name, email, verification and timestamps | Status, generation, classification authority and target key unverified |
| candidate_profiles | R6 proposal. Prototype profile storage uses encrypted local files keyed to demo actors | No demonstrated authenticated ownership FK or unique constraint |
| organisations, organisation_roles, permissions, role_permissions, organisation_memberships | R6 proposal. Prototype domain migration describes demo structures | Verify target identities, unique keys, tenant composite FKs and active status |
| operator_authorities, platform_permission_catalogue | R6 proposed trust roots and scoped read catalogue | No approved live appointments or activated permissions |
| grant_requests, grant_approvals, platform_grants | R6 proposed immutable requests, bound approvals and expiring grants | Verify matching FKs, overlap handling, actor separation and revocation |
| recovery_cases, recovery_approvals, organisation_ownership_events | R6 proposed scoped successor and dual approval history | Verify case binding, current authority and suspension transitions |
| operation_receipts, audit_events | R6 proposed atomic receipts and append-only audit | Verify transaction, durable denial sink and restricted access |

No object in this proposal is assumed to be deployed. Consult R6 physical design for proposed columns and constraints. Exact target inventory, conflicting names, canonical key type, existing data and dependency mapping require separately authorized inspection.

## Invariant verification matrix

All rows require isolated synthetic target testing under separate authorization. Status is **UNVERIFIED** for every row. No SQL or provisioning is permitted under R7.

| Invariant | Proposed enforcement | Verification method and synthetic data | Expected result |
| --- | --- | --- | --- |
| Canonical identity | Preserve existing users key and matching FK types | Authorized target inventory and two users | No key conversion or orphan |
| Candidate ownership | Unique non-null user FK and explicit onboarding | Concurrent onboarding and foreign profile requests | One owned profile, foreign access denied |
| Membership | Composite organisation and role FK, unique org/user | Two organisations and mismatched role | Cross-tenant association rejected |
| Permission scope | Exact approved catalogue and live checks | Two scopes, wrong tenant and revoked grant | Only individually approved current projection returned |
| Grant approval | Actor/purpose composite FK, distinct approvers and immutable request hash | Self, duplicate, stale and changed approvals | No grant issued |
| Grant expiry | Server-time exclusive boundary and max 60 minutes | Synthetic clock boundary and overlong request | At expiry denied, overlong rejected |
| Revocation | Bound current authority and live recheck | Concurrent revocation and renewal | Subsequent access denied, no stale replay |
| Recovery | Same-tenant successor, case hash and dual independent approval | Conflicting evidence, requester approval, revoked authority | No ownership change, suspended access |
| Audit integrity | Append-only role, atomic success audit and durable denial sink | Failed append, rollback and restricted mutation | No partial success or unauthorized audit change |
| Tenant isolation | Composite references and current membership checks on every resource | Cross-tenant API and file requests | No disclosure or mutation |
| Uniqueness | Unique user/profile, organisation/user, request/approver and receipt keys | Duplicate synthetic identities, memberships and approval attempts | Duplicate records rejected without partial state |
| Concurrency | Ordered account and organisation locks, idempotency receipt | Concurrent duplicate requests, altered replay | Single outcome, conflict for changed payload |

The application-level checks cannot be proven by constraints alone. Require independently reviewed transaction tests for current eligibility, authority, lock completeness, time and replay. Historical CV and assessment ownership mappings remain unverified and dependent routes disabled.

Earlier PostgreSQL fixture authorization covers only the independently reviewed v1.0 disposable test fixture and its approved database-level scenarios. It does not authorize inspection or execution of the target application schema. Verify any new target-specific authorization before proceeding.

## Static technical cross-review

The R7 ownership evidence gates align with R6 composite organisation/successor references and unique ownership sequence. A unique recovery case reference on the ownership event is needed for single consumption. Enforce event-type/reference pairing and bind approvals to the same immutable case hash. Recheck authority, requester/successor separation and current membership under ordered locks. The proposed evidence provenance checks are service controls, not proven by foreign keys. Exact accepted sources, freshness thresholds and dispute authority remain policy decisions.

The two proposed read projections can be filtered by exact permission, purpose and server-side field allowlists. The catalogue FK alone cannot establish approved fields, aggregate-only health, or designated audit-reader authority. Specify a separately verifiable reviewer designation and its current status, bind it to the audit purpose and revalidate it at read time. No tenant or private payload may enter either projection. Confirm actual source resource separation and query filtering under separately authorized tests. Neither permission is approved for activation.
