# R11 database permission review

The separate provisioning identity owns the new database. Laravel uses `hirefit_r11_app` only. The application role has LOGIN and CONNECT, with no superuser, CREATEDB, CREATEROLE, replication or BYPASSRLS attributes. Database CREATE and CREATE in public were false in the actual Laravel connection check.

PUBLIC CONNECT and TEMPORARY were revoked on the R11 database, CONNECT was revoked on the default postgres and template1 databases, and public schema CREATE was revoked. No business table privileges were granted. The application cannot implement the proposed schema with this role.

These are database-level attributes and grants. Future tables need separately reviewed explicit privileges, ownership and audit controls. Server role attributes do not prove tenant-level authorization. No protected database was queried.
