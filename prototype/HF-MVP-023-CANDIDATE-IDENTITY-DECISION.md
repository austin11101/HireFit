# HF-MVP-023 Candidate identity decision

Status — Product Owner policy approved with conditions. Version 1.1, 21 December 2026. No account or profile provisioned. See [decision record](HF-MVP-023-PO-DEC-001-RECORD.md).

## Existing implementation

Laravel users persist account identity. The candidate profile controller uses DemoActor and CandidateProfileStore keyed by demo actor and token hash. It does not establish ownership for an authenticated Laravel account. Demo profile records cannot be safely linked by email or matching integer IDs. The runtime migration inventory has no candidate_profiles table or user foreign key. HF-DB-002 v1.5 §§6.1 and 7.1 already specify a UUID user/profile relationship with a unique non-null user_id. The working design is not evidence of a deployed schema.

## Recommended decision

Approve one private candidate profile per eligible account, linked by stable user ID. Create it through verified candidate onboarding with explicit eligibility, never for every account. Resolve ownership server-side for each request. Keep account, profile, CV library, immutable CV versions, applications and assessment contexts distinct. Preserve historical snapshots when editing current profile data.

The approved policy requires the foreign key to match the canonical account key. The prototype migration declares an integer identity while the working specification uses UUID. Confirm the target schema and review any deviation from the working specification before implementation. Do not change the account key solely for this relationship. Email-based linking and demo actor reuse cannot establish secure ownership.

Use transaction and account row locking, unique user_id and a restrictive foreign key. Reject orphan references. Concurrent onboarding returns the same owned profile. No automatic matching of legacy data. Revoked/suspended accounts must lose access; the current runtime user schema lacks a status field, requiring approved lifecycle handling. Retain historical references on deactivation and restrict deletion pending retention decisions. Audit creation, changes and denied privileged actions without storing sensitive profile payloads.

## Database impact and review

See HF-MVP-IDENTITY-MAPPING-DESIGN.md for proposed columns, constraints, index coverage, review-only SQL, rollback and test plan. Unique user_id supplies the ownership lookup index. Confirm live types and existing data under separate authorization. Any profile children, CV references, status and entitlement persistence need separate reviewed mapping. No migration is authorised by this decision.

Security risks include cross-account ID substitution, privilege escalation, stale sessions and profile disclosure. Verify ownership on every endpoint, private defaults, no recruiter access, concurrent creation, FK enforcement and immutable history. Reject unsupported profile operations until prerequisites exist.

## Product Owner decision

The Product Owner approved a private zero-or-one profile per active, email-verified account explicitly entering candidate onboarding on 21 December 2026. Ownership must be persistent and enforced by the backend. Existing accounts require explicit onboarding, without email-based matching or automatic backfill. The physical foreign key must match the canonical user key.

Decision — Approved with conditions. Separate database implementation and account provisioning authorization remain required.

## Review record

The R1 static review identifies the specification link and runtime gap. Technical Lead, Database Architect, Security/Privacy, QA, Platform and independent challenge of the final design remain required. No live schema verification or implementation approval is recorded.
