# HF-MVP-023-R1 QA and Platform review

Review date 21 December 2026. Scope is independent static review of the candidate identity, recruiter and admin decision packs, identity impact, provisioning and browser QA plans. No live database access or provisioning performed.

## Findings

| Area | Disposition | Risk and required correction |
| --- | --- | --- |
| Candidate | Conditional | Unique account link and restricted FK are testable. Product Owner must decide eligibility, existing-account treatment and bigint versus UUID before provisioning. Test simultaneous creation, cross-account access and historical snapshots. |
| Recruiter | Conditional | Membership must be active and scoped to the requested organisation and permission. Test role substitution, revocation across tabs, and no implicit creator ownership. Initial grantor and permissions remain undecided. |
| Admin | Conditional | Proposed expiring grant is not implemented. Specify grant authority, duration, revocation and allowed actions before testing. Verify no self-grant or private candidate access. |
| Provisioning | Blocked | Plan lacks an approved environment identity, scoped credentials and cleanup execution evidence. Platform and Security must independently verify isolation and restricted privileges before any writes. No implicit promotion or email-based linking. |
| Browser | Blocked | R1-B01–08 cover key positive and negative paths. Add explicit direct API checks for each operation, revoked sessions, CSRF and concurrent onboarding. Record actual status codes and redacted evidence only after authorisation. |

## Independent test results

`npm run build:portable` passed including TypeScript. `npm test` passed 25/25, including role selector fail-closed tests. These are frontend logic tests and do not prove server-side authorization.

## Conditions

Recommend conditional acceptance of the plans for further decision review only. Product Owner decisions, separate database authorization, verified isolated environment and independent Security/Platform checks remain required. The browser plan requires real backend execution and synthetic accounts. No QA acceptance, security approval, database readiness or production readiness is claimed.
