# Independent Security/Privacy challenge • 22 December 2026

Reviewer /root/security17. No provisioning, configuration, credential rotation or runner development. Direct read-only operations via individually elevated Docker commands using the [bounded process checks](HF-MVP-023-R18-INSPECTION-FAILURE-ANALYSIS.md). Command scope was limited by reviewer conduct. Raw daemon permission itself can select postgres and exceeds read-only. Reject standing access through this route.

## Live target observations (+02)

09:28:55 docker inspect 2f064e15cc742c45d0649d843865e4a6113947e8e130ae493f2e9c0e2bc0b25c confirmed running hirefit-r18-container, image ID sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583, only hirefit-r18-volume mounted /var/lib/postgresql, no port publication. Environment names PATH, GOSU_VERSION, LANG, PG_MAJOR, PG_VERSION and PGDATA. Logging driver none supplies no retrospective log assurance.

docker network inspect hirefit-r18-network showed only this ID, internal true, isolated IPv4 gateway, IPv6 disabled. docker exec cat /proc/net/route and /proc/net/tcp showed only directly connected 172.24.0.0/16 and a loopback resolver listener, no PostgreSQL TCP. No inference of exhaustive DNS isolation. stat reported postgres-owned /var/run/postgresql mode 3777 and socket 777. docker top -eo user,comm failed exit 1, stderr 65 bytes. At 09:30:27 a direct scan of readable /proc/*/cmdline as postgres showed no password=, pgpassword= or postgresql:// marker. No raw arguments retained. Snapshot only.

09:29:39–09:30:27 docker exec -u nobody ID psql -X -w -U hirefit_r18_runner -d hirefit_r18_verify, then postgres OS and DB identity on same target for privileged inspection. All SQL sessions used BEGIN READ ONLY and ROLLBACK. PostgreSQL 18.6, pg_control_system identifier 7722025843801509908. Null inet_client_addr and empty listen_addresses. pg_hba_file_rules two local peer rules. pg_ident_file_mappings r18 maps nobody to hirefit_r18_runner. pg_authid password-null tests true for both login roles. Treat nobody as shared, require dedicated UID and restricted socket directory before durable reuse. Peer authenticates local client identity. Socket path and pinned runtime are trusted server-side dependencies.

pg_roles superuser, createdb, createrole, replication and bypassrls false for runner. has_database_privilege CONNECT only on hirefit_r18_verify, CREATE/TEMP nowhere. No CONNECT on templates, postgres or hirefit_r18_denied. has_schema_privilege usage only on r18_verify, neither usage nor create on public. Probe count one. No business DDL. Runner cannot presently apply migrations.

## Release disposition

Withhold security clearance. R18 live direct inspection succeeded for the synthetic test only. Get-Acl on backend and both .env.r11 files showed owner and SYSTEM/Administrators file control but Authenticated Users Modify on parent at inspection. No independent R17 credential revalidation through the stopped source. Require protected launch chain, authenticated replacement evidence and constrained reviewer access.
