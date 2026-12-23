# Candidate remediation evidence and independent assurance

## Round 2 verification capability

The [offline capability assessment](../verification/postgresql18/v1.0/SECURITY-VERIFICATION-PROCEDURE.md) records reviewer assignments, access gaps and staged checks. Outcome is PROCEDURE INSUFFICIENT. Executable discovery and static review do not demonstrate independent Docker or database access. The earlier nonresponse has no established technical cause. No containers, SQL or database connections were used in this assessment. No findings closed.

## Round 2 safeguard investigation

The [verification procedure](../verification/postgresql18/v1.0/SECURITY-VERIFICATION-PROCEDURE.md) records the offline Security/Privacy and Platform investigation. The missing independent live result has no recorded tool error, so its cause remains undetermined. Direct reviewer access to the same Docker daemon and authorised identity queries must be demonstrated in a future run. No live checks, SQL or containers were used in this investigation. Round 2 remains blocked.

## PostgreSQL 18 round 2

The [round 2 report](../verification/postgresql18/v1.0/ROUND-2-REPORT.md) records the preflight and cleanup. Independent live safeguard verification did not complete. Database execution and independent QA reproduction remain blocked. No new closure is claimed.

## PostgreSQL 18 fixture execution evidence

See the [v1.0 execution report](../verification/postgresql18/v1.0/EXECUTION-REPORT.md). Ten initial fixture cases passed and the disposable instance was removed. Independent runtime reproduction and live safeguard verification remain outstanding. The later row-lock case was not executed. No production or application security approval is established.

## Test-only PostgreSQL 18 design

The Product Owner authorized design and review. See [v1.0 fixture](../verification/postgresql18/v1.0/README.md) and [independent review record](../verification/postgresql18/v1.0/REVIEW.md). The artifact is unexecuted. No container, database connection, migration or schema execution occurred. Runtime compatibility and verification remain outstanding.

## PostgreSQL 18 schema approval investigation

**NO APPROVED SCHEMA EXISTS** in the located approval records. The [schema approval investigation](CANDIDATE-POSTGRESQL18-SCHEMA-APPROVAL-INVESTIGATION.md) records the scoped Phase 7B approval, working schema and unapproved demo migration evidence. Database Architect, QA and independent assurance challenged the approval claim. Verification remains blocked pending a versioned executable artifact and explicit provisioning authority. No container, database connection, migration or runtime test was used in this investigation.

## Authority and limits

The delegated programme authorises bounded application changes and specialist review. Physical schema changes, migrations, database execution, protected data access, production deployment and Git mutations remain prohibited. Product policy, legal decisions and release approval remain with their respective authorities. The prototype remains a demo.

## Implementation log

| Work | Files under prototype | Evidence and limits |
|---|---|---|
| Identity isolation and current actor checks | backend/app/Http/Middleware/DemoIdentity.php, backend/app/Services/DemoActor.php, both controllers | Demo access now requires local/testing and enabled configuration. Actor is reloaded by ID and token hash. Misconfigured environment labels remain a risk. No production authentication or transaction-time revocation proof. |
| Resource scope | backend/app/Services/ApplicationAccess.php, backend/app/Http/Controllers/DemoController.php | Application guard uses owner or organisation/capability checks. Workspace joins CV and assessment inputs to candidate ownership. Inconsistent assessment rows are omitted; corruption reporting remains open. Workspace and other routes still need comprehensive authorization tests. |
| Lifecycle and submission | backend/app/Services/ApplicationLifecycle.php, backend/app/Http/Controllers/DemoController.php | Centralised existing active states and transition edges; checks the whole active set under existing locks. Reconsideration locks vacancy before the original. PostgreSQL race and deadlock testing remain outstanding. No physical constraint added. |
| Assessment capture | backend/app/Services/AssessmentInputSnapshot.php, backend/app/Http/Controllers/DemoController.php | Captures exact CV ID/version, vacancy ID/version, requirements, evidence, configuration and engine identity. This helper cannot prove cross-row consistency or immutable storage. Engine version must change with algorithm changes. |
| Client state | web/src/main.tsx, web/src/DiscoveryConsent.tsx, web/src/requestGeneration.ts, web/tests/requestGeneration.test.mjs | Session and workspace generations reject older responses after invalidation or a newer refresh. Consent errors offer retry and explain discovery restrictions. Browser race and accessibility evidence remain pending. |
| Tests | backend/tests/Unit/ApplicationAccessTest.php, ApplicationLifecycleTest.php, AssessmentInputSnapshotTest.php, EvidenceMetricsBoundaryTest.php; backend/tests/Feature/DemoIdentityEnvironmentTest.php | Pure unit and isolated middleware tests pass as described below. No database-backed test was run. |

## Verification commands and results

The PHP commands used the local php:8.5.12-cli image with a read-only backend bind mount, network disabled and no database connection. No database container was started.

- `docker run --rm --network none --read-only --mount "type=bind,source=C:\\Development\\HireFit\\prototype\\backend,target=/app,readonly" --workdir /app php:8.5.12-cli php vendor/bin/phpunit --no-configuration --do-not-cache-result --bootstrap vendor/autoload.php tests/Unit` passed 22 tests, 76 assertions.
- The same read-only, network-disabled container with tmpfs for /tmp, /app/storage and /app/bootstrap/cache, APP_ENV=testing, a synthetic APP_KEY, LOG_CHANNEL=stderr, SESSION_DRIVER=array and CACHE_STORE=array ran the same PHPUnit command against tests/Feature/DemoIdentityEnvironmentTest.php. Passed 1 test, 1 assertion.
- PHP 8.5 `php -l` passed for both modified controllers, middleware, four new services and five test files.
- From prototype/web, `node --test` passed 8 tests. `node node_modules/typescript/bin/tsc --noEmit` exited 0.
- `git diff --check` passed with existing line-ending warnings. These checks do not establish database, browser or production acceptance.

The isolated middleware command was `docker run --rm --network none --read-only --tmpfs /tmp --tmpfs /app/storage --tmpfs /app/bootstrap/cache --mount "type=bind,source=C:\\Development\\HireFit\\prototype\\backend,target=/app,readonly" --workdir /app --env APP_ENV=testing --env APP_KEY=base64:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= --env LOG_CHANNEL=stderr --env SESSION_DRIVER=array --env CACHE_STORE=array php:8.5.12-cli php vendor/bin/phpunit --no-configuration --do-not-cache-result --bootstrap vendor/autoload.php tests/Feature/DemoIdentityEnvironmentTest.php`.

The syntax command used `php -l` on both controllers, DemoIdentity, ApplicationAccess, ApplicationLifecycle, AssessmentInputSnapshot, DemoActor and the five PHP test files listed above. The first PHPUnit attempt used an unsupported cache option and exited 1. The corrected commands above passed.

## Independent challenge

The independent assurance reviewer examined the changed code and challenged the proposed claims. Vacancy-first reconsideration removes one observed lock-order inversion, but other joined locks and concurrent paths remain unproven. Snapshot capture does not establish coherent database versions or immutable persistence. The workspace ownership joins omit inconsistent rows without reporting corruption. Current actor reload does not eliminate revocation races within transactions, and workspace queries duplicate policy predicates. After the challenge, the client generation helper was extended to order workspace responses and tested in isolation. Browser races and accessibility remain unverified. No whole finding qualifies for closure.

## Further evidence

Technical Lead and QA need isolated PostgreSQL concurrency and recovery tests, including all four active states, lost responses and concurrent reconsideration. Security needs end-to-end route, nested-resource, revocation and file safety evidence. Platform Operations needs deployment, backup/restore and alert exercises. Privacy/legal and Product Owner decisions remain necessary for real-data retention and unresolved policy. See the programme gate register for owners and dispositions.
