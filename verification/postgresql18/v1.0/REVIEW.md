# PostgreSQL 18 fixture v1.0 — independent design review

## Disposition

**Conditional design acceptance for review purposes only.** Separate execution authorization remains outstanding. No database, container, migration, SQL execution or runtime compatibility test was used.

Artifact [schema.sql](schema.sql) SHA-256 E46EA0C2828C68E2DD2EEFC1B3C37B1238C31E2E8246D45145B42D523ADA9C18. Inventory, synthetic fixture, proposed provisioning and cleanup are in [README](README.md).

| Reviewer | Static outcome | Conditions |
|---|---|---|
| Database Architect | Conditional | Scoped predecessor FK, actor references and operation-scoped receipt key address initial findings. Validate PostgreSQL behaviour in separately authorised execution. |
| Technical Lead | Conditional | Dedicated test adapter required. Application checks must enforce actor ownership, current membership, CV eligibility and association, immutable history and replay. |
| Security/Privacy | Conditional | Require verified fresh isolated instance, pinned image and checksum, restricted role, no external access, explicit transaction and controlled search path. |
| QA | Conditional | Core uniqueness, FK and transaction scenarios representable. Tenant checks, worker claim/replay and immutable context require harness protocols. Lease expiry and durable dispatch are outside this fixture. |
| Independent assurance | Conditional | No production RLS or schema approval follows. No runtime evidence or authorised provisioning exists. |

The offered state represents awaiting response only. The partial index cannot determine response deadlines independently. Fixture identity namespaces require an explicit actor-to-candidate binding in the harness. Foreign keys do not prove CV validation, selection or immutable history. All such assertions must be tested at the application or transaction boundary.

The SQL requires a single explicit transaction because it uses SET LOCAL. A fresh database and controlled search path are mandatory. Do not execute until the Product Owner separately authorises provisioning, synthetic writes and cleanup, and the exact image and identity checks have been reviewed. The fixture differs from prototype table names and cannot directly validate the existing application without a separately reviewed adapter.
