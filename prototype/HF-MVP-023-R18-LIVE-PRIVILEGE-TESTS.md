# R18 live privilege tests

Exact target and role are in the [environment report](HF-MVP-023-R18-VERIFICATION-ENVIRONMENT.md). Ran docker exec -u nobody with psql -X -w -v ON_ERROR_STOP=1 -v VERBOSITY=verbose -U hirefit_r18_runner. All object mutation probes were enclosed in BEGIN and ROLLBACK. Errors closed the session and aborted the transaction.

| Probe | Live result |
|---|---|
| Current role, database, search path and synthetic read | hirefit_r18_runner, hirefit_r18_verify, pg_catalog and r18_verify. SELECT tag FROM r18_verify.probe returned synthetic. Empty listen_addresses. |
| Wrong OS identity | postgres attempting runner login rejected by peer authentication |
| Wrong database | hirefit_r18_denied connection rejected for lack of CONNECT |
| Other databases | ACL query returned CONNECT false for postgres, template0, template1 and the synthetic denial database |
| Wrong schema | SELECT from r18_private.probe rejected with 42501 |
| Schema, table and temporary table creation | All denied with 42501 |
| Alter, drop and reassignment of fixture | All denied with 42501 |
| GRANT SELECT to PUBLIC | SQLSTATE 01007 and exit zero. Same transaction showed zero PUBLIC grant rows before rollback. Treating every denial as a nonzero exit initially stopped this test batch. |
| CREATE ROLE and SET ROLE postgres | Both denied with 42501 |
| Effective role | No superuser, database or role creation, replication or bypass RLS. Zero role memberships. |

The role may read the one synthetic evidence object. Migration DDL privileges remain withheld. The test did not validate an executor against R11 or R17. No external database was used as a denial target.
