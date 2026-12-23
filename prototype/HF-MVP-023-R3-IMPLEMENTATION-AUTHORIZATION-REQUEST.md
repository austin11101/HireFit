# HF-MVP-023 R3 separate authorization requests

21 December 2026 · **Draft for review — not ready for authorization**

Candidate [v0.2](HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.2.md) SHA-256 `7BC20B76531F94DBB636A8148B757BBE0BB035C262FFE2CA49E5B9E8EB5E05C5`. Neither request is granted. Complete the [open findings](HF-MVP-023-R3-FINDINGS-REGISTER.md) and obtain fresh reviews of a new version before submitting either request for approval.

## A. Database implementation

Requested future authority is limited to the exact reviewed additive mapping for users lifecycle, platform_permission_catalogue, platform_grants, organisations, organisation_roles, permissions, role_permissions, organisation_memberships, organisation_ownership_events, candidate_profiles, operation_receipts and audit_events. Reuse existing compatible objects only after target inventory and explicit mapping. The object list is proposed and may change during review. HF-DB-002 v1.5 remains unchanged.

Before submission, attach exact column, constraint, index and referential-action specifications, numbered non-executable migration specifications, dependency and lock budgets, target identity, data preconditions, rollback and forward-recovery checkpoints. Identify specific future migration filenames in that reviewed specification. No executable migration is supplied or authorised now.

Proposed environment is a separately authorised disposable PostgreSQL test instance with synthetic data only. Exact identity, image, network isolation, restricted credentials and independent preflight evidence must be supplied by Platform and Security. No protected databases, real data, broad schema changes or unreviewed migrations. Require verified backup/restore where data is present, bounded locking, integrity and rollback tests, redacted evidence and cleanup. Database Architect, Technical Lead, Security/Privacy, QA, Platform and independent reviewer must review the final version.

Decision fields remain blank.

- Exact final version and checksum — pending
- Approved target and permitted operations — pending
- Product Owner decision, date and conditions — pending

## B. MVP account provisioning

Request separately after the approved database design and application authorization controls are implemented and verified in the authorized environment. Scope is one synthetic Admin account with only explicitly approved expiring platform permissions, one synthetic Recruiter account with an explicitly assigned organisation membership and initial ownership as separately approved, and one active verified synthetic Candidate account explicitly entering onboarding for one private profile.

Require exact operator identity and grant authority, approved permission catalogue and duration, initial owner and recovery authority, approved environment identity, and revocation and cleanup plan. Use actual Laravel authentication and server-side permission checks through a separately approved controlled operator procedure. No startup or login auto-provisioning, demo identity conversion, shared passwords in files or logs, real personal data or production credentials. Deliver credentials through an approved protected channel with expiry and revocation.

Record redacted account identifiers, grant scope and expiry, ownership and membership audit references, onboarding outcome and cleanup evidence. QA must verify positive and negative browser/API journeys and PostgreSQL persistence in the authorized environment. Security and Platform independently verify isolation and permissions before writes. Abort on any mismatch.

- Exact environment and provisioning procedure — pending
- Database and application prerequisite evidence — pending
- Product Owner decision, date and conditions — pending

Authorization A does not authorize B. Neither authorizes production deployment or Git publication.
