# HF-MVP-023-R1 Database architecture review

Date 21 December 2026. Reviewer scope — static database architecture assessment of Admin and Recruiter decision packs v1.0. No live schema access or execution. Candidate pack authored by this reviewer and requires a separate reviewer.

## Admin

Status — IN REVIEW. Evidence examined HF-MVP-023-ADMIN-DECISION.md v1.0, HF-DB-002 v1.5 §§6.1, 8.2–8.5 and runtime migrations. The proposed scoped grant correctly separates platform from organisation roles. No runtime platform grant exists. A time-limited grant requires durable grant identity, grantor, grantee, scope, expiry, revocation and audit storage. Existing organisation_roles cannot represent global authority safely. Confirm approved permission catalogue, grant authority and expiry policy before selecting schema. No approval to introduce a platform flag or grant table. Require negative self-grant and revoked/expired grant tests. Risk remains elevated until lifecycle and storage are approved.

## Recruiter

Status — APPROVED WITH CONDITIONS for design direction only. Evidence examined HF-MVP-023-RECRUITER-DECISION.md v1.0, HF-DB-002 v1.5 §§8.1–8.6 and runtime demo migrations. The working model supports organisation-scoped membership with composite role reference, unique organisation/user and role permission mapping. Runtime migrations do not implement these real structures. Invitation acceptance, replay protection, initial administrator grant and recovery require authorised lifecycle design and appropriate persisted audit. Verify identifier compatibility with the separate candidate identity proposal. Validate composite foreign keys, lookup indexes, membership revocation and cross-tenant denial in an independently authorised test environment. No implementation or Product Owner approval granted.

## Candidate

Status — IN REVIEW. HF-MVP-023-CANDIDATE-IDENTITY-DECISION.md v1.0 was authored by this reviewer. Independent review is outstanding. The proposed unique account link agrees with the working model, while bigint compatibility deviates from UUID specification and requires explicit decision. Review account eligibility, suspension, historical retention and concurrency before authorizing schema changes.

## Conditions and authority

These are static technical dispositions. Product Owner policy decisions, separate database implementation authorization, Security/Privacy and QA verification remain pending. No database operations, migrations, grants or provisioning were performed.
