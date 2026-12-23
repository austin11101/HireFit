# R12 database baseline verification

**Read-only inspection completed.** The R11 dedicated instance matched its recorded identity. No database objects were created, altered or dropped.

| Property | Observed |
| --- | --- |
| Container | `hirefit-r11-postgres`, `e177fd5011add4043b91ab2e358012a808eca7904a95eb10fe1bc874160933c0` |
| Image | `sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583` |
| Database and version | `hirefit_r11_dev`, PostgreSQL 18.6 |
| Laravel role | `hirefit_r11_app`, no superuser, createdb, createrole, replication or bypass-RLS |
| Network | `hirefit-r11-internal`, bridge, one attached container, internal flag false |
| Binding and volume | `127.0.0.1:61398`, `hirefit-r11-pgdata` at `/var/lib/postgresql` |
| Non-system schemas | `public` |
| Non-system relations | None visible in catalog inspection |

The [read-only inspection](r11/inspect-baseline.php) used the actual Laravel configuration, validated database identity in a read-only transaction, queried namespace and relation metadata, rolled back and disconnected. No application records were read. The role sees no business or framework tables. The proposed initial users key is therefore a design choice, not an observed deployed key. Other object types and privilege visibility require review before final migration approval.

The existing PostgreSQL 17 prototype container remained running with its original volume; only non-secret container metadata was inspected. No connection was made to it. The R11 bridge is dedicated but can permit egress. Network isolation and backup/restore readiness require separate live evidence.

The independent reviewer challenged the recorded baseline statically. A second live reproduction was requested but did not return evidence during this phase. Independent live confirmation remains outstanding.
