# R11 candidate ownership verification

**Blocked by unapproved physical ownership schema.** Static inspection only. No database or account was accessed for this assessment.

User.php authenticates Laravel users and supports email verification. SessionAuthController uses the authenticated account for account-profile updates and rechecks verification under a lock. This does not establish ownership of the separate candidate profile.

CandidateProfileController and CandidateProfileStore use demo actor identity and encrypted local files. The store hashes actor ID and identity hash to select a file and locks that file. This does not establish a canonical authenticated-user foreign key or durable relational ownership. No cross-account persistence denial or concurrent onboarding test was executed.

The users migration defines a numeric id. The prototype domain migration defines demo_actors and references from demo CVs and applications; those IDs cannot be treated as authenticated user IDs. The subsequent workflow migration extends demo structures and includes updates to fictional records. These are prototype artifacts and are not approved for R11 execution. Framework cache, queue and session migrations do not establish candidate ownership.

The PO-DEC-003 D5 target is explicit authenticated onboarding, a unique non-null user relationship, private default and preserved historical evidence. The R6 physical design proposes a candidate_profiles user FK with matching canonical key and uniqueness. The actual target constraints and any existing data remain unverified. No email matching, demo identity linking, backfill or provisioning is authorized.

After separate schema authorization, verify concurrent onboarding, direct foreign-ID denial, suspension and reactivation, session generation checks, and immutable submission and assessment snapshots using synthetic accounts in an authorized isolated environment. Until then, do not claim authenticated candidate ownership, historical isolation or tenant enforcement.
