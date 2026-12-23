# R8 QA execution report

## Results

From `prototype/web` on Windows, `npm test; exit $LASTEXITCODE` ran the existing Node test suite. Exit 0, 25 passed, 0 failed, 0 skipped. These tests cover client helpers with synthetic input. No backend, database, browser or operational test was executed.

The [acceptance register](HF-MVP-023-R8-ACCEPTANCE-EXECUTION-REGISTER.md) preserves the 40 original cases and five supplemental R7 permission scenarios. Zero full cases executed, zero passed, zero failed, 45 not run. C01, C05, I05 and I06 have partial client-helper evidence only. Client token acquisition does not prove server CSRF enforcement. Client generation guards do not prove server session revocation.

## Authorization and evidence

No database connection, SQL, migration or backend test was authorized or used. Existing fixture v1.0 authorization does not cover target application schema. No actual permissions or grants were activated. The conditionally approved read projections require server-side direct-route, field allowlist, purpose, current designation, expiry, revocation and audit tests after separate authorization.

Grant and recovery tests require authorized synthetic fixtures and independently verified authorities. Candidate ownership, snapshot preservation and concurrency require isolated persistence tests. Audit rollback, denial durability, holds and restoration require authorized persistence and operational evidence. Browser session transitions require separately authorized browser testing. Retention periods and disposal remain unapproved.

QA closure requires evidence per case, including target and fixture identity, version, expected and actual outcome, redacted correlation, independent verifier and authorization reference. No historical finding is closed by these client unit tests.
