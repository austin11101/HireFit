# HF-MVP-023 follow-up assessment and implementation gates

21 December 2026 · Based on [PO-DEC-001](HF-MVP-023-PO-DEC-001-RECORD.md)

## Scope and disposition

Static assessment of the approved policy against source and existing working specifications. No database inspection, execution or independent sign-off occurred. The following are design proposals for the named reviewers. HF-MVP-023 remains open.

## Architecture and security

| Area | Evidence and finding | Proposed design and conditions | Required reviewer |
| --- | --- | --- | --- |
| Admin | `backend/app/Services/AccountWorkspacePolicy.php` denies workspace access. `SessionAuthController` returns no workspace roles. No platform grant store is demonstrated by the migration sources. | Define separate platform permissions, initially only purpose-scoped minimal health and redacted audit summaries if approved. No private candidate, recruiter or organisation data. Identify an independent grantor and audit reviewer before enabling any grant. Persist grant scope, grantee, grantor, reason, start, expiry and revocation. Reject self-grants and check current permission and expiry on every operation. Renew through a new authorised decision. | Technical Lead and Security/Privacy |
| Recruiter | `backend/database/migrations/2026_12_17_000001_create_prototype_domain.php` defines demo actors and organisations. HF-DB-002 v1.5 §§8.1–8.6 describes working organisation roles and memberships. Demo identity is not a grant. | Design controlled creation with a designated authority and explicit initial administrator assignment. Require separate authorised ownership transfer and recovery, account-bound single-use invitations if used, and atomic acceptance. Verify active organisation, current membership and permission for each resource and download. Suspend/revoke access immediately. Preserve PO-PACK-08/09 restrictions. | Technical Lead, Database Architect and Security/Privacy |
| Candidate | `backend/database/migrations/0001_01_01_000000_create_users_table.php` uses Laravel `id()`, verification timestamp and no account status. HF-DB-002 v1.5 §§6.1, 7.1 specifies UUIDs. `CandidateProfileController` uses demo identity. | Match the canonical user key of the authorized target environment. Laravel's default PostgreSQL `id()` implies bigint from source, subject to later authorized live verification. Do not convert users to UUID for this link. Use a unique, non-null, restrictive user reference and transactional onboarding. Enforce active/verified/explicit onboarding and private ownership server-side. Define status and entitlement persistence before provisioning. No email linking, automatic backfill or split-name inference. | Technical Lead, Database Architect and Security/Privacy |

Proposed permission names, grant duration, grantor eligibility, initial role capabilities and recovery authority are not approved values. Review these before selecting an exact physical design. Every protected operation must reject revoked access, including existing sessions and direct API calls. Session revalidation and cache clearing must be tested across tabs.

## Physical design proposal boundaries

The Database Architect must produce an exact object-by-object mapping to HF-DB-002 v1.5 and the runtime migration sources. Do not infer deployed objects from working specifications. The existing [identity mapping draft](HF-MVP-IDENTITY-MAPPING-DESIGN.md) contains unapproved review-only SQL. Its required first and last names and missing account status and onboarding entitlement need correction or separate justification. Do not execute it.

| Area | Proposed integrity and review needs |
| --- | --- |
| Platform grants | Keep platform permissions separate from organisation roles. Specify durable scoped grants, time and revocation checks, audit records and independent grant authority. Determine whether existing approved structures suffice before proposing new objects. |
| Organisations | Specify organisation status, explicit initial owner and membership, organisation-scoped role/permission references, unique organisation/account membership, invite replay prevention and ownership recovery. Test composite tenant references and lookup indexes. |
| Candidate | Unique non-null account reference with matching key type and restrictive deletion. Resolve concurrent onboarding atomically; reject conflicts and orphans. Specify lifecycle and private visibility without inventing required profile fields. |
| Historical data | Keep CV version, submitted application and assessment snapshots distinct from current profile. No automatic demo conversion. Preserve references and apply approved retention controls. |

Before authorisation, provide proposed migration ordering, dependency and lock impact, data preconditions, rollback and forward-recovery strategy, backup/restore evidence requirements, and integrity tests. Roll back application routing first. Destructive rollback is unsafe after data exists and requires reviewed recovery. No executable migration, SQL, grants or writes are authorised here. Do not change HF-DB-002 or its inventory.

## QA and platform evidence plan

| Reviewer | Evidence required | Current disposition |
| --- | --- | --- |
| Technical Lead | Trace API and service boundaries to the three approved policies. Challenge session invalidation, ownership recovery and failure handling. | Final design review pending |
| Security/Privacy | Direct denial of self-grant, expired/revoked grants, private-data access, cross-tenant access and cross-account profile substitution. Review audit minimisation and stale sessions. | Static R1 review only, final review and live evidence pending |
| Database Architect | Exact type/constraint/index mapping, race and rollback analysis, historical reference preservation, migration and recovery plans. | Static R1 review only, exact design review pending |
| QA Lead | Test grant expiry/renewal/revocation, invitation replay and wrong recipient, suspended memberships and organisations, concurrent onboarding, stale writes, snapshot immutability and browser journeys. | Checklist prepared, execution blocked |
| Platform/DevOps | Separately authorised disposable environment identity, isolation, restricted credentials, cleanup and no protected connectivity. | No environment provisioned or verified |
| Independent Reviewer | Challenge evidence and independence of final design reviews, confirm all conditions and gates. | Independent final disposition pending |

## Sequence

1. Finalize permission catalogue, grantor and expiry policy, organisation creation and recovery authority, and account lifecycle enforcement. Escalate any unresolved policy question to the Product Owner.
2. Obtain documented architecture, security, database, QA, platform and independent reviews of the exact design. Record evidence and conditions.
3. Request separate database implementation authorization for the reviewed package. Do not generate executable migrations or write to a database before it is granted.
4. Request separate controlled account provisioning and isolated verification authorization. Use real Laravel authentication and server-enforced permissions with synthetic accounts only.
5. After authorized execution, collect PostgreSQL persistence and isolation evidence and complete browser walkthroughs. Record failures and cleanup. Do not infer production readiness.

## Review disposition fields

For each required reviewer, record identity, date, evidence reviewed, findings, conditions and explicit outcome. All final dispositions are pending. Product Owner policy approval does not constitute technical, security, schema, provisioning or QA approval.
