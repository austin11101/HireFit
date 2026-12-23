# R4 candidate identity and onboarding

Proposal under PO-DEC-001 §4. Authentication establishes a user identity. Persistent profile ownership is a separate relation and confers no recruiter or platform authority.

## Eligibility and transaction

Require authenticated active account, verified email and explicit onboarding intent. GET /api/v1/candidate/profile never creates a profile. POST /api/v1/candidate/onboarding locks the authenticated user, rechecks status and verification, then returns its existing private profile or creates one with a unique non-null user FK. Persist onboarding time and audit in the same transaction. Concurrent calls serialize on the account; a uniqueness conflict can only be resolved by rereading that same authenticated owner's profile. Reject orphan or conflicting references. Never link by email, demo actor ID or client-supplied owner.

Use the existing canonical users.id type. Laravel id() implies bigint for PostgreSQL in migration source. HF-DB-002 v1.5 specifies UUID in its working model. Verify the actual target only under separate authorisation. Do not change users.id solely for this relationship. Stop on mismatch and reconcile the target mapping before implementation.

## Access and lifecycle

GET and PUT resolve by authenticated user ID only. Require active verified status and existing profile on every request. PUT uses a revision check under account and profile locks, returning 409 for stale revisions. Visibility remains private. No inferred name components or automatic backfill. No private data in logs or browser caches. Logout and status change invalidate protected access and clear client state. Suspended and closed accounts cannot access profiles. Reactivation requires separate authorised status review and does not restore privileges automatically.

Keep CV library, immutable CV versions, applications and assessment snapshots separate. Profile edits never update submitted or assessed evidence. Historical workflows remain disabled for this account path until exact ownership and snapshot mappings are independently reviewed. Restrict deletion while historical references exist and apply separately approved retention rules.
