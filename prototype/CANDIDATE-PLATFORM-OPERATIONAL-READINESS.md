# Candidate platform operational readiness

## Scope and disposition

Static review of the prototype deployment configuration for CTL-08, CTL-15, CTL-16, SP-01, SP-05, SP-10, QA-06 and QA-10. Production operational acceptance remains pending. This report supplies a runbook and evidence requirements. It authorises no deployment, database action or provider selection.

## Observed boundaries

The prototype compose file binds API and web ports to loopback, enables demo identity, uses fixed local credentials and a fixed application key, and uses a synchronous queue. Its API image startup runs migrations and seeding. The test profile starts PostgreSQL and invokes the application test suite. Neither startup path is suitable for the current restricted programme. The database uses PostgreSQL 17 and the API image PHP 8.4, with Laravel 12 dependencies. The target is PostgreSQL 18, PHP 8.5 and Laravel 13. A local image inventory is not evidence of compatibility.

## Required operational evidence

| Control | Owner | Evidence required |
|---|---|---|
| Environment separation | Platform | Reviewed deployment manifest excluding demo identities, startup migrations and embedded secrets; negative deployment checks |
| Secret and network isolation | Platform/Security | Rotation exercise, least-privilege service identities, private storage and queue access tests, encrypted transport and storage configuration |
| Queue durability | Platform/TL | Durable handoff design, bounded retry policy, dead-letter ownership and controlled crash/replay results |
| Monitoring | Platform | Redacted correlation traces, queue age, error and scan failure alerts, tested alert routing and incident owner |
| Recovery | Platform/Privacy | Isolated restore exercise with restricted access and approved hold/deletion handling; agreed recovery objectives |
| Target compatibility | TL/Platform/QA | Supported dependency manifest and isolated target-stack results; no protected database access |
| Service objectives | PO/Platform | Agreed measurable latency, capacity and recovery targets under PO-PACK-16 |

## Incident runbook

1. On suspected disclosure or unsafe processing, alert Security and Privacy through the approved incident route. Record safe correlation references and timestamps without CV contents or tokens.
2. Contain affected processing and delivery through the authorised operational owner. Preserve evidence with restricted access. Assess notification obligations with Privacy/legal.
3. For queue failure, isolate affected jobs, check immutable input identity and current authorization, then request reviewed replay. Prevent duplicate effects and quarantine stale outputs.
4. For storage or scanner failure, leave affected files ineligible. Investigate failed handoffs and reconcile orphaned objects under approved retention rules.
5. For recovery, obtain separate authorization for an isolated restore. Verify access, integrity and retention/hold rules before any release. Never restore into protected databases under this programme.
6. Record the incident timeline, decisions, evidence and follow-up owner. Resume only after the appropriate operational and security checks.

## Verification boundary

Configuration inspection establishes the local startup risks and version mismatch. Runtime alerting, backups, restore, real worker durability and production deployment controls remain unverified. No numerical targets or retention periods are assumed. No migration, database operation, deployment or provider selection was performed for this review.
