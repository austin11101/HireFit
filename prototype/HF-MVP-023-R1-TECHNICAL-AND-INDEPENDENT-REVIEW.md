# HF-MVP-023 R1 Technical and Independent Review

Date 21 December 2026. Static review of the Admin, Recruiter and Candidate Identity decision packs v1.0 and R1 security/database reviews. No live database, browser or runtime testing was performed. This review grants no policy, schema or implementation approval.

## Findings and dispositions

| Scope | Technical disposition | Finding and required correction |
| --- | --- | --- |
| Admin | Conditional design direction | The Admin pack separates platform grants from organisation roles. Identify the authorised independent grantor, precise permission catalogue, maximum duration and persistent revocation/audit mechanism before design selection. No existing platform grant is demonstrated. Deny self-grants and private data access; check current grants on each operation. |
| Recruiter | Conditional design direction | The Recruiter pack preserves organisation-scoped membership. Resolve PO-PACK-06–09 and initial grant authority before provisioning. Bind invitations to verified recipients, consume atomically, verify current tenant and permission on every operation, and define ownership recovery. Runtime demo actors cannot establish real membership. |
| Candidate identity | Further evidence required | The candidate pack's stable user link agrees with HF-DB-002 v1.5 §7.1, but the prototype integer user key differs from the UUID working model. Select the key strategy explicitly. Define onboarding entitlement and existing-account treatment before creating profiles. Unique user_id and restrictive FK plus transactional onboarding prevent duplicate ownership; no email or demo-ID matching. |

## Independent challenge

The database review authored the candidate pack and cannot independently approve it. This static review challenges that pack separately. The proposed identity SQL in HF-MVP-IDENTITY-MAPPING-DESIGN.md is review-only. Its required first/last names need an approved collection rule; splitting the existing account name is unsafe. The proposal excludes account status and entitlement persistence, so it cannot enforce suspension or candidate eligibility by itself. Require a separately approved lifecycle design, private defaults, historical snapshot preservation and retention controls.

AccountWorkspacePolicy and the auth identity currently deny workspace grants. The selector and demo identities do not confer real authorization. Any future endpoint must enforce verified account, active entitlement, resource ownership and tenant permissions server-side. Test direct denial, cross-account substitution, concurrent onboarding, revocation, invitation replay and stale sessions. Database constraints cannot establish actor authorization alone.

## Evidence and approval conditions

Sources include the three HF-MVP-023 decision packs, HF-MVP-023-R1-SECURITY-REVIEW.md, HF-MVP-023-R1-DATABASE-REVIEW.md, HF-MVP-023-INDEPENDENT-REVIEW.md, HF-MVP-IDENTITY-MAPPING-DESIGN.md, HF-DB-002 v1.5 §§6.1, 7.1 and 8.1–8.6, and the account policy, auth routes and prototype migration sources. Runtime schema state remains unverified.

Product Owner decisions remain pending. Database Architect and Technical Lead must review exact mappings and lifecycle design; Security/Privacy must verify authorization and revocation; QA must reproduce positive and negative cases in an independently authorized isolated environment. Platform must establish isolation before execution. The previous security review is static and does not demonstrate live controls. No database execution, grants, migrations or formal approval are authorized by this report.

Overall disposition — blocked for implementation and working accounts pending policy decisions, separate database authorization and independent runtime evidence.
