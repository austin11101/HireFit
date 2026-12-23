# R9 database dependencies

Static source review only. No database access, SQL, migrations or schema changes.

| Invariant | Source evidence | Remaining dependency |
| --- | --- | --- |
| Canonical identity | Laravel users migration declares id(); HF-DB-002 v1.5 proposes UUID | Deployed key type unknown. Match foreign keys to verified canonical type. |
| Candidate ownership | CandidateProfileController resolves DemoActor; CandidateProfileStore uses encrypted local files | No authenticated user/profile FK demonstrated. Explicit onboarding and unique non-null matching user FK require target verification and separately authorized implementation. Never link by email. |
| Tenant isolation | ApplicationAccess checks demo role, organisation and reviewable state | Verify current membership, composite role/organisation constraints and direct resource checks. Source gating cannot prove deployed constraints. |
| Concurrency | SessionAuthController locks user for profile update; revision checked under lock | Verify all writers, unique profile creation, grant serialization and idempotency under authorized synthetic transactions. |
| Authority and grants | R6 physical proposal binds actor/purpose and approvals | No appointed authorities or active permissions. Verify matching constraints, immutable request binding, expiry and revocation under locks. |
| History and recovery | AssessmentInputSnapshot captures version references; R6 proposes scoped recovery case references | Verify immutable ownership/version mapping, unique case consumption and same-tenant successor binding. |
| Audit | Application logs contain profile-change metadata | Durable append-only audit, atomic success receipts and separate denial sink remain unverified. No disposal authorized. |

Source migrations describe intended structures only. Prior PostgreSQL fixture v1.0 authorization covers its own synthetic database scenarios, not the target application schema. No database authorization was exercised in R9. See the [target request](HF-MVP-023-R9-TARGET-SCHEMA-AUTHORIZATION-REQUEST.md).
