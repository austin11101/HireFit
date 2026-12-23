# R8 Database Architect review

**BLOCKED — SEPARATE AUTHORIZATION.** This review uses source and design documents only. No database connection, SQL, provisioning or migration was performed. The earlier approved PostgreSQL 18 fixture v1.0 covers its synthetic database-level scenarios only and cannot verify target application schema.

## Evidence requested

The target owner must separately authorize a named environment, read-only metadata inspection scope and sanitized evidence handling. Obtain independently reviewed evidence of canonical users key type, existing profile ownership and unique constraints, tenant membership and role composite references, lifecycle and session generation fields, existing object names and collisions. Establish whether existing records can be mapped by verified identity without email matching. Do not inspect protected data. Any data assessment needs its own scoped authorization.

| Invariant | Proposed enforcement | Evidence and disposition |
| --- | --- | --- |
| Canonical key and profile ownership | Matching non-null unique user FK, explicit onboarding | Source id() and UUID design differ. Verify actual key and constraint metadata. UNVERIFIED |
| Membership isolation | Composite organisation/role references, unique organisation/user | Verify target keys and service checks for current membership. UNVERIFIED |
| Grant authority and scope | Bound actor/purpose references, request hash, distinct current approvals | Verify scope, approval binding and separate reviewer designation. Catalogue FK cannot enforce projections. UNVERIFIED |
| Expiry and revocation | Server-time exclusive expiry within 60 minutes, live checks | Authorized isolated boundary and race tests required. UNVERIFIED |
| Recovery | Composite organisation/successor references, unique case consumption | Verify event-type/reference pairing, immutable evidence binding and current independent authority. UNVERIFIED |
| Audit and receipts | Atomic success audit and receipt, append-only role, separate durable denial sink | Verify rollback, role privileges, sink outage and replay. UNVERIFIED |
| Concurrency and history | Ordered account/organisation locks, rechecks, immutable snapshot references | Verify all writers, idempotency conflicts, historical ownership and version mapping. UNVERIFIED |

Design references are the R6 physical design and R7 target verification matrix. Foreign keys cannot prove current eligibility, independence, elapsed time or projection filtering. Require service checks under locks and independently authorized synthetic transaction tests. No physical schema approval is implied.
