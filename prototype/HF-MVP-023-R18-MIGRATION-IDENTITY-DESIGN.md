# R18 verification identity and future execution boundary

Database Architect db17 accepts the following design only. Verify actual names and runtime outcomes separately in the [live test record](HF-MVP-023-R18-LIVE-PRIVILEGE-TESTS.md).

## Disposable role

Platform owns the isolated cluster lifecycle. A separate provisioning authority owns the database, schema and synthetic evidence. A dedicated login gets CONNECT on that database alone, USAGE on its verification schema and SELECT on the intended evidence relation alone, without delegation. Require no object ownership, memberships, role switching, superuser, role creation, database creation, replication or RLS bypass. Remove PUBLIC defaults allowing other database connections, TEMP or user-schema creation. Reject inherited capabilities, default grants, writable paths, executable privileged helpers or alternate credentials. Catalog visibility and built-in functions require explicit inspection. A read-only session setting is insufficient evidence.

Bind a short-lived session to the exact disposable cluster, database, current and session user, schema, server version, immutable network and authenticated peer. Reject untrusted search paths. Check effective rights and denied actions separately. GRANT can return a warning without changing ACLs, so compare actual rights before and after. A read-only transaction failure cannot prove discretionary denial. Stop on drift, disconnect and invalidate the login at test end. Platform must verify removal of dedicated resources without affecting source infrastructure.

## Future authority withheld

Never upgrade this verification login. If separately authorized, a different execution principal would need CONNECT to one new approved target plus USAGE and CREATE on one empty trusted schema for the single locked change window only. CREATE covers the tables and identity sequences. The creator normally owns those new objects, enabling subsequent ALTER, indexes, REFERENCES and audit ACL changes. No database ownership, database CREATE, TEMP, unrelated schemas, permanent memberships or elevated cluster rights are justified. Schema CREATE also permits unrelated creations, so require an immutable allowlisted executor with no interactive access, fixed transaction search path and before/after catalog comparison. If transient ownership is prohibited, reject direct DDL and require a separately reviewed owner-controlled broker.

Before release a separate authorized administrator must transfer ownership to a non-login custodian, remove the temporary privileges, terminate sessions and disable login. No destructive down procedure. An independent signed target and manifest decision plus reviewed rollback and recovery evidence must precede any execution. No business migration or activation is authorized here.
