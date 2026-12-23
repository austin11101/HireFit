# R12 candidate ownership design

**Proposed physical implementation.** PO-DEC-003 D5 approves the direction with conditions. Authentication alone grants no workspace. Account classification and backfill remain gated.

Use `users.id` as the central authenticated key U. R11's empty database has no users table, so the Laravel migration's bigint identity is a proposal for initial creation, not an observed deployed key. Confirm collision-free creation under separate authorization. Never change an existing canonical key to suit a foreign key.

Propose `candidate_profiles.user_id U NOT NULL UNIQUE REFERENCES users(id)` with private-only visibility, onboarding timestamp and positive revision. Zero or one profile per user. A distinct explicit onboarding action locks the active, verified, eligible user row, checks classification and creates or returns the profile in one transaction with a success audit. Concurrent requests converge on the unique key. Account status defaults pending; session generation invalidates old sessions on suspension or revocation. Reactivation requires fresh authentication and eligibility, without restoring revoked rights.

Resolve profile ownership from the authenticated user ID on every server request. Reject foreign identifiers and reject unverified or inactive users. Updates use revision checks and scoped writes; audit material changes without private payloads. Do not derive ownership from email, demo actors or role labels. Current encrypted file storage does not enforce this relational ownership.

Profile, CV library, CV versions, applications and assessment snapshots remain distinct. Edits never rewrite prior submissions or assessment evidence. Restrict deletion of referenced history pending approved retention procedures. Tests must cover concurrent onboarding, cross-account reads and writes, stale revisions, suspension and historical preservation. No account or profile creation is authorized in R12.

Traceability — PO-DEC-003 D5, PO-DEC-002 D5, FR-109, FR-139, US-049 and US-050. Physical constraints and service enforcement require independent review and executed verification.
