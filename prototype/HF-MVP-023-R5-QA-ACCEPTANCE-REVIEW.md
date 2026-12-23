# R5 QA acceptance review

Static review only · BLOCKED

R4 QA plan A01–A05 covers grants and expiry. R01–R08 covers tenant membership and recovery. C01–C07 covers explicit onboarding, duplicate prevention and stale sessions. S01–S05 covers direct access, CSRF and audit. D01–D04 covers constraints and rollback. P01–P02 covers isolation and cleanup. X01 needs concrete regression transitions.

## Required acceptance evidence

| Scope | Design evidence required | Execution evidence after authorization |
| --- | --- | --- |
| Admin | Independent grantor, approved duration and catalogue, no circular authority | Expiry boundary, renewal/revoke race, rejected self-grant and revoked operator |
| Recruiter | Approved scoped roles and independent recovery | Cross-tenant resource denial, last-owner transfer versus suspension, replay after revocation |
| Candidate | Canonical key, explicit onboarding and session generation | Concurrent creation, foreign profile denial, suspension/reactivation with old session, unchanged snapshots |
| Audit | Durable denial sink and approved retention | Failure after each mutation boundary rolls back, denial survives rollback, no private payload |
| Platform | Exact isolated target and scoped credentials | Independent preflight, wrong-target denial, restore and cleanup evidence |

For each test record version, synthetic fixtures, payload, expected HTTP result, persisted state, audit correlation and actual evidence. Exercise direct endpoints, CSRF, stale revisions, delayed responses and idempotency hash conflicts. Split X01 into approved application lifecycle regression cases.

R4's 32 planned cases remain NOT RUN. R5 static review does not establish implementation, integration, database, browser or operational acceptance. No finding is verified closed. Policy decisions and independent environment authorization remain prerequisites. No database, browser or Git mutation was performed.
