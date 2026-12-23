# R8 candidate identity verification

**IN REVIEW — source inspection only.** PO-DEC-003 D5 approves the target direction. No physical implementation or account classification is authorized.

| Source | Evidence and limit |
| --- | --- |
| backend/app/Models/User.php | Laravel authenticatable and email verification; no candidate relationship or lifecycle generation declared. |
| backend/database/migrations/0001_01_01_000000_create_users_table.php | Source declares users.id via id() and nullable sessions.user_id. Actual deployed key and constraints remain unverified. |
| backend/app/Http/Controllers/SessionAuthController.php | Account name update resolves request user, locks the user row and checks revision. Login regenerates session and logout invalidates it. These controls do not establish candidate ownership or suspension generation. |
| backend/app/Services/AccountWorkspacePolicy.php | Verified authentication grants no workspace roles. |
| backend/app/Http/Controllers/CandidateProfileController.php | Candidate profile uses DemoActor, not authenticated user ownership. |
| backend/app/Services/DemoActor.php and CandidateProfileStore.php | Demo identity selects encrypted local file storage with locking. No authenticated ownership FK or concurrent authenticated onboarding guarantee. |
| HF-DB-002 v1.5 and R6 physical design | Working UUID design differs from Laravel id() source. Actual target compatibility is unknown. |

The authenticated account-to-candidate mapping is not established by these sources. Email, demo identifiers and role labels cannot establish ownership. Current source does not demonstrate suspension/reactivation generation checks or historical ownership constraints. Profile storage is separate from historical evidence, but immutability across all write paths remains unverified.

## Approved direction and verification

Use the authenticated user key with a matching unique non-null profile FK, private visibility and explicit onboarding. Require active verified status and current session generation on every protected request. Lock the account and create-or-return under the unique constraint. Existing unclassified accounts remain pending. Reactivation requires fresh authentication and eligibility without restoring revoked grants or memberships. Scope recruiter access to current tenant membership separately.

Under separately authorized isolated testing, verify concurrent onboarding creates one profile, foreign ownership and matching email cannot link accounts, stale sessions remain denied after reactivation, revoked memberships and grants stay revoked, and profile edits leave submitted CV, application and assessment snapshots unchanged. No runtime result is claimed.

Request independent target key and constraint evidence, classification authority and evidence rules, existing-data collision assessment and historical ownership mapping before physical approval. See the R8 database review. No database access, migration, backfill or account activation occurred.
