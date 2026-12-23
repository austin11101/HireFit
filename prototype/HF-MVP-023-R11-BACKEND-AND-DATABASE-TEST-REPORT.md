# R11 backend and database tests

| Check | Result |
| --- | --- |
| Database-independent PHPUnit | 39 passed, 130 assertions |
| Laravel PDO identity and read-only query | Passed against R11 only |
| Role and CREATE privilege checks | Passed |
| Frontend Node tests | 27 passed |
| TypeScript | Passed |
| Vite production build | Passed, 55 modules |

The PHP unit run used `--no-configuration --bootstrap vendor/autoload.php --do-not-cache-result tests/Unit`. The connection check used the Laravel bootstrap in [verify-connection.php](r11/verify-connection.php). Feature tests using database traits were excluded. No migrations or seeders were run.

No business tables exist in the newly provisioned database by design. Authenticated workflow persistence, tenant authorization, locking and rollback tests of business operations remain blocked pending approved schema and implementation. No full acceptance case is counted passed from connection checks.
