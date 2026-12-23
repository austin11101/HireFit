# R10 backend verification

## Safety classification

The PHPUnit configuration bootstraps vendor/autoload.php. All ten files under tests/Unit extend PHPUnit Framework TestCase directly. Their referenced services are pure PHP. CvFileInspectionTest creates and removes synthetic temporary files. These tests do not bootstrap Laravel or reference database services. The unit directory can be run explicitly with the repository vendor autoloader.

Feature tests extending Tests/TestCase bootstrap Laravel. RefreshDatabase and other database-dependent tests are excluded. No SQL, migrations, seeders, database connections or provisioning are authorized.

The R9 SessionAuthController rechecks verification after locking the user. Its transaction and concurrent behavior require separately authorized persistence tests. The source recheck alone cannot establish runtime enforcement.

## Execution

Using local PHP 8.4.29 and PHPUnit 11.5.58, the isolated command in the [runtime report](HF-MVP-023-R10-RUNTIME-AND-DEPENDENCY-REPORT.md) passed 39 tests and 130 assertions. It disabled PHPUnit configuration and loaded only the vendor autoloader and tests/Unit. The 39 PHP files under app and tests/Unit passed syntax checks. Composer manifest validation and installed platform requirements passed.

The tests cover local policy, lifecycle, snapshot, file inspection, matching and evidence calculations. They do not execute Laravel feature routes, real authentication, database transactions, row locking, persistence, tenant enforcement or browser sessions. Feature tests were excluded after inspecting their bootstrap and database traits. No application code was changed in R10.

The [acceptance register](HF-MVP-023-R10-ACCEPTANCE-EXECUTION-REGISTER.md) retains 45 blocked full cases. The pure unit suite is useful regression evidence for the referenced components and does not establish the full acceptance outcomes.
