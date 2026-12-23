# HF-MVP-023 Product Owner decision record

Decision HF-MVP-023-PO-DEC-001 · 21 December 2026 · Product Owner

**Disposition — Three decisions approved with conditions. HF-MVP-023 remains open.**

Source — Product Owner formal decision record supplied in the project conversation, following HF-MVP-023-R1. The decision resolves product-policy direction only.

| Decision | Approved outcome | Outstanding conditions |
| --- | --- | --- |
| MVP Admin | Narrowly scoped platform permissions, explicitly granted by an independently authorised grantor, expiring and revocable. Server-side enforcement and audit required. No automatic Super Admin authority. | Exact permission catalogue, grantor eligibility, expiry, renewal, revocation, audit and session invalidation design require Technical Lead and Security/Privacy review. |
| MVP Recruiter | Controlled authorised organisation creation with explicit initial ownership and explicitly authorised, organisation-scoped membership. Creation conveys no ownership. Enforce membership and organisation lifecycle server-side and audit changes. | Review creation authority, initial assignment, transfer and recovery, membership lifecycle, organisation status, tenant isolation and audit. |
| MVP Candidate | At most one private profile per active, email-verified account explicitly entering candidate onboarding. Persist and enforce ownership using a foreign key matching the canonical user key. No email-only linking. | Review cardinality, eligibility, orphan and conflict handling, privacy, historical integrity and lifecycle enforcement. |

## Access boundaries

Admin grants do not automatically disclose candidate CVs, private profiles, assessments or evidence, recruiter private records or organisation business data. Further access needs its own approved purpose, permission and authorisation mechanism.

Recruiter membership does not grant discovery, invitations to candidates, ranking or comparison, unrestricted profile or CV access, or unapproved messaging. PO-PACK-08 and PO-PACK-09 remain in force. Membership invitations and candidate invitations are distinct.

Candidate accounts, profiles, CV libraries, CV versions, applications and assessment snapshots remain distinct. Current profile or CV changes must not rewrite historical evidence. No automatic matching by email or demo actor identity.

## Separate gates

| Gate | Status |
| --- | --- |
| Physical database implementation and executable migrations | Not authorised |
| Database writes, account creation, grants and organisation provisioning | Not authorised |
| PostgreSQL persistence verification and browser walkthroughs with provisioned accounts | Outstanding, require separately authorised environment and work |
| Git staging, commits, pushes, history rewriting and production deployment | Not authorised |

The Database Architect must supply a reviewed implementation proposal including migration, rollback, integrity and test plans before separate database authorisation. Account provisioning requires separate authorisation and actual Laravel authentication with backend authorisation. No frontend-only bypass is permitted.

## Required reviews

Architecture — Technical Lead. Permission and identity security — Security/Privacy. Physical model — Database Architect. Testability and traceability — QA Lead. Environment and provisioning safety — Platform/DevOps. Independent challenge — Independent Reviewer.

The [follow-up assessment](HF-MVP-023-PO-DEC-001-REVIEW-AND-PLAN.md) records static evidence and conditions. Formal review dispositions remain pending. Prior R1 reviews predate this decision and do not approve implementation.
