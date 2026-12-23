# HF-MVP-023-R1 Security and Privacy Review

Review date 21 December 2026. Reviewer Security/Privacy specialist. Static review of version 1.0 decision packs for Admin, Recruiter and Candidate Identity. Status — review received, conditions outstanding, Product Owner decisions pending.

## Admin

The Admin pack correctly separates platform grants from organisation roles. AccountWorkspacePolicy currently denies all workspace access. The proposed health and account summaries need explicit field allowlists and purpose checks. Account status itself is personal data. Require an identified independent grantor, approved scope and expiry, revocation checked on each protected operation, and restricted audit access. Deny self-grants and private candidate or recruiter records. Suspension and privileged session invalidation need a defined enforcement mechanism. Defer if no grant authority exists.

## Recruiter

The proposal requires explicit initial ownership and scoped membership. Invitation tokens must be single use, expiring and bound to the intended verified account. Prevent replay, self escalation and access from pending or revoked membership. Check current organisation status, membership and permitted action for each resource, including downloads and notification navigation. Multiple memberships require explicit tenant selection and server verification. Obtain a decision on grantor, role permissions and ownership recovery. No discovery or unrestricted CV access follows.

## Candidate identity

The proposed unique user foreign key and private default support one profile per eligible account. Email matching and demo actor IDs cannot establish ownership. Require verified server identity and approved onboarding entitlement. Reject client supplied owner IDs and enforce ownership for each read and write. The bigint option deviates from the UUID working design and needs separate approval. Runtime suspension and session revocation remain unproven. Preserve snapshots and restrict deletion pending retention decisions.

## Conditions and evidence

AccountWorkspacePolicy and SessionAuthController currently return no workspace grants. The selector cannot grant server privileges. DemoIdentity remains restricted to local/testing with its flag. Future grants require direct endpoint denial tests, cross tenant tests, invitation replay tests, concurrent onboarding tests and revoked session checks. Audit grant, denial and revocation without recording secrets or private content. Review retention and data minimisation with Privacy before real data use.

Evidence examined includes the three version 1.0 packs, AccountWorkspacePolicy, SessionAuthController, DemoIdentity, routes/web.php and mvpAccess.ts. This is static analysis. No database operations, runtime verification, account grants or formal approvals occurred in this review. Product Owner decisions and separate implementation authorization remain pending.
