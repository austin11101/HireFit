# R7 account identity verification

**Static source evidence only.** Current authenticated account to candidate-profile ownership is not reliably enforced. No runtime or database inspection was performed.

[PO-DEC-003](HF-MVP-023-PO-DEC-003-RECORD.md) D5 approves the target authenticated ownership direction with conditions. The deployed key and target schema require independent verification. Classification authority, evidence, existing-account classification, backfill and physical implementation remain gated. No account action is authorized.

The [R8 identity verification](HF-MVP-023-R8-CANDIDATE-IDENTITY-VERIFICATION.md) confirms the source-level mapping gap. Target state remains unverified.

## Current evidence

| Source | Observation |
| --- | --- |
| backend/app/Models/User.php | Laravel authenticatable user implements email verification. The model declares no profile relationship or lifecycle fields. |
| backend/database/migrations/0001_01_01_000000_create_users_table.php | Source declares Laravel id(), email uniqueness and verification timestamp. This does not establish the deployed key type or state. |
| backend/app/Http/Controllers/SessionAuthController.php | Session identity comes from request user. Account profile update changes name under lock and checks a revision. Registration verifies email separately. This does not create candidate ownership. |
| backend/app/Services/AccountWorkspacePolicy.php | Authentication and email verification grant no workspace capabilities. Public candidate registration is not membership. |
| backend/app/Http/Controllers/CandidateProfileController.php | Candidate profile operations resolve DemoActor and require candidate role. They do not resolve the authenticated user. |
| backend/app/Services/DemoActor.php and CandidateProfileStore.php | Demo actor ID and token hash select encrypted file storage under a local lock. This is not a user FK or durable multi-host ownership mapping. |
| backend/routes/web.php | Auth profile route updates account name. It does not establish candidate-profile ownership. |
| HF-DB-002 v1.5 and R6 physical design | Working UUID design and Laravel id() source differ. No live target key or ownership constraint is verified. |

## Proposed minimum model

Retain the actual canonical users key after authorized target verification. Add a unique non-null candidate profile user FK of matching type, private visibility, explicit onboarding timestamp and revision. Do not link by email, demo ID or role label. Existing accounts default to pending classification until an authorized classifier records verified evidence. Authentication alone never enables onboarding or workspace rights. No automatic backfill.

Resolve ownership exclusively from the authenticated session. Require current active verified account, explicit onboarding and current session generation. Lock the account before create-or-return to serialize concurrent onboarding. Scope every profile query to its owner. Check membership and tenant resource permissions separately on each recruiter request. Platform grants remain a distinct, current, explicitly approved path.

Suspension invalidates sessions by incrementing generation and denies protected actions. Reactivation requires fresh authentication and eligibility checks, and cannot restore revoked grants or memberships. Discard stale frontend responses after identity changes. Profile edits cannot rewrite submitted application, CV or assessment snapshots.

## Verification plan

| Scenario | Method and expected result |
| --- | --- |
| Same email on unrelated identity or demo actor | Auth feature test denies linkage and foreign profile access. |
| Concurrent explicit onboarding | Authorized isolated persistence test creates exactly one profile for the authenticated key. |
| Inactive or unverified account | Direct endpoint denies onboarding and profile mutation. |
| Cross-tenant recruiter or revoked membership | Direct resource and file tests deny without disclosure. |
| Revoked grant or stale session | Next protected request denies, including after reactivation. |
| Existing account lacks evidence | Remains pending with no workspace access. |
| Profile edit after submission | Snapshot comparison confirms unchanged historical references. |

The smallest viable proposal is the matching user FK and unique ownership plus lifecycle and session generation fields where absent. Classification authority and acceptable evidence need explicit approval. Target inventory, collision checks, existing profile migration and historical mapping require separate authorization. No schema, migration or account activation performed.
