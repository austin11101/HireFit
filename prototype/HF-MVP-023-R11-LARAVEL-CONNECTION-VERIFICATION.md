# R11 Laravel connection verification

Laravel 12.77.0 established its actual PostgreSQL PDO connection to the R11 instance. The [verification script](r11/verify-connection.php) checks the environment and configuration before opening a read-only transaction, queries connection identity and role attributes, then rolls back and disconnects.

Observed database `hirefit_r11_dev`, user `hirefit_r11_app`, server version 18.6, container address `172.22.0.2/32`, server port 5432. The host connects through the loopback binding recorded in the provisioning report. CONNECT was true. Superuser, database creation, role creation, replication and bypass-RLS were false. CREATE on the database and public schema were false.

Reproduce from `prototype/backend` with the local PHP binary, `-n`, its extension directory, and mbstring, openssl, fileinfo, pdo_pgsql and pgsql enabled. Run `../r11/verify-connection.php --env=r11`. Ensure no environment overrides or cached Laravel config are present. The script requires the ignored local R11 environment file.

The first attempt failed with connection refused because the internal Docker bridge did not publish the host port. After repairing the dedicated R11 bridge, the same verification passed. No application records were read. A successful connection establishes connectivity and the reported role attributes only.
