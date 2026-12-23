# HF-MVP-023-R1 PostgreSQL verification plan

Version 1.0 · 21 December 2026 · BLOCKED — SEPARATE AUTHORIZATION

No database connections, writes, migrations or provisioning are permitted by this plan. The approved PostgreSQL 18 fixture v1.0 has a limited database-level scope and cannot establish application identity, membership or permissions. No authorized application schema environment has been identified for this workstream.

After Product Owner decisions and separate schema implementation authorization, Platform and Security must independently verify a fresh isolated PostgreSQL 18 instance, immutable image digest, restricted role, network isolation, absence of protected credentials, database identity, schema checksum and cleanup procedure. Obtain approval for the exact application schema and synthetic data before execution. Stop if any safeguard is unproven.

| Evidence | Verify |
| --- | --- |
| Account | Unique identity, password hash, verification, suspension, login/refresh/logout and reset invalidation |
| Candidate | Unique user/profile FK, private default, concurrent onboarding, duplicate rejection, rollback and cross-account denial |
| Recruiter | Explicit organisation and active membership, composite organisation/role integrity, permission checks, revoked and cross-tenant denial |
| Admin | Approved platform grant, grantor, scope, expiry, revocation, restricted data and auditable actions |
| History | CV/version ownership, immutable application and assessment snapshots, preservation on profile edits |

Capture redacted commands, identity and schema evidence, expected/actual results and independent QA reproduction. Verify rollback and cleanup in the disposable environment only. Preserve audit evidence under approved retention. No live verification is claimed.
