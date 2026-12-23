# PostgreSQL 18 fixture v1.0 execution evidence

## Disposition

The initial 10 fixture cases passed. Application authorization, durable replay, immutable history and production readiness remain unverified. Independent QA reviewed source and results; independent runtime reproduction did not complete. No full application finding is closed.

## Identity and safeguards

- Image postgres@sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583, PostgreSQL 18.6 (180006).
- Container f83a30afa19ad385ff31db7da1a59bedefdce01dd3544420d725ffe54430c543, name hirefit-fixture-mxwvpvje, database hirefit_fixture_mxwvpvje.
- Inspect showed network none, no bindings or mounts, read-only root, nonprivileged container and tmpfs for /var/lib/postgresql, /tmp and /var/run/postgresql. PGDATA is under the overridden volume.
- Local socket used synthetic SCRAM credentials. fixture_runner was verified as current_user and session_user, with superuser, createdb, createrole, replication and bypassrls false. Public schema CREATE was false; database CREATE was true. Admin used for fresh bootstrap only.
- SHA-256 E46EA0C2828C68E2DD2EEFC1B3C37B1238C31E2E8246D45145B42D523ADA9C18 matched the review. Applied using psql --single-transaction with the artifact's SET LOCAL search path.
- Platform and Security independently reviewed the plan conditionally. The parent verified actual configuration. Independent live-container safeguard inspection before provisioning was not completed.

## Commands

Secrets omitted. Commands targeted only the new container. The schema checksum was rechecked before execution.

```text
docker image inspect postgres@sha256:<digest> --format '{{json .Config.Volumes}} {{json .Config.Env}} {{json .Config.Entrypoint}} {{json .Config.Cmd}}'
docker create --name <unique> --network none --read-only --user postgres --tmpfs /var/lib/postgresql:rw,uid=999,gid=999,mode=0700 --tmpfs /tmp:rw,mode=1777 --tmpfs /var/run/postgresql:rw,uid=999,gid=999,mode=0775 --env POSTGRES_DB=<unique-db> --env POSTGRES_USER=fixture_admin --env POSTGRES_PASSWORD=<synthetic> --env "POSTGRES_INITDB_ARGS=--auth-local=scram-sha-256 --auth-host=scram-sha-256" postgres@sha256:<digest>
docker inspect <id> --format '{{json .HostConfig}} {{json .Mounts}} {{json .NetworkSettings.Networks}} {{.Image}} {{.Config.User}}'
docker start <id>
docker exec -e PGPASSWORD=<synthetic> <id> psql -X -qAt -v ON_ERROR_STOP=1 -U fixture_runner -d <unique-db> -c "SELECT current_database(),current_user,session_user,current_setting('server_version_num'),inet_server_addr() IS NULL; SELECT rolsuper,rolcreatedb,rolcreaterole,rolreplication,rolbypassrls FROM pg_roles WHERE rolname=current_user; SELECT has_schema_privilege(current_user,'public','CREATE'),has_database_privilege(current_user,current_database(),'CREATE');"
Get-Content -Raw verification/postgresql18/v1.0/schema.sql | docker exec -i -e PGPASSWORD=<synthetic> <id> psql -X --single-transaction -v ON_ERROR_STOP=1 -U fixture_runner -d <unique-db> -f -
node verification/postgresql18/v1.0/run-tests.mjs <unique-name> <unique-db> fixture_runner
docker stop <id>
docker rm <id>
docker ps -a --filter id=<id> --format '{{.ID}} {{.Names}}'
```

Bootstrap revoked PUBLIC database privileges and public schema CREATE, created fixture_runner with restricted flags, and granted CONNECT and CREATE on the fresh database. Harness password was supplied through HIREFIT_FIXTURE_PASSWORD. No migrations or seeders were used.

## Initial test output

```text
PASS identity preflight
PASS synthetic fixture setup
PASS nullable CV and foreign ownership
PASS active uniqueness across four states
PASS rollback leaves no partial writes
PASS assessment composite ownership
PASS receipt uniqueness and scoped simulated lookup
PASS tenant query simulation only
PASS worker conditional claim and replay simulation
PASS concurrent unique insert waits on transaction
Fixture-only database tests complete. Application authorization and worker durability require separate verification.
```

Exit 0. A row-lock timeout/release case was added after the run and was not executed. The concurrent insert proves uniqueness under two sessions, but the timing delay does not independently prove a lock wait. Full lock ordering, deadlock and crash recovery remain open. Synthetic rows were cleared in a transaction for a planned QA repeat. No independent repeat result was received.

## Cleanup

docker stop and docker rm returned the exact container ID with exit 0. The subsequent filtered docker ps -a returned no rows. Tmpfs was discarded. No shared volumes were removed.

## Review and limits

Database Architect and Technical Lead reviewed the fixture design. QA independently assessed source and reported output, with runtime reproduction outstanding. Security/Privacy and Platform reviewed the plan conditionally. Tenant filtering and worker claims are SQL simulations, not proof of application authorization, durable dispatch, lease expiry, CV eligibility or immutable assessment history.
