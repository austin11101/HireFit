# R17 acceptance execution register

| ID | Case | Evidence and disposition |
|---|---|---|
| A1 | Bridge, route and local path | [Operator results](HF-MVP-023-R17-NETWORK-ISOLATION-REPORT.md). Internal bridge and off-subnet denial observed. Direct publish failed. One-shot relay passed. |
| B1 | Both replacements and rejection | [Operator results](HF-MVP-023-R17-CREDENTIAL-ROTATION-REPORT.md). Both passed. Host hardening incomplete. |
| C1 | Independent inspection | [Reviewer record](HF-MVP-023-R17-INDEPENDENT-SECURITY-VERIFICATION.md). No release inferred. |
| D1 | Preflight | [Eight CLI cases, three mutations](HF-MVP-023-R17-RUNNER-VERIFICATION.md) passed. |
| D2 | Runner identity, wrong target, live permission denial and isolation | Unexecuted. No approved isolated target or principal. |
| E1 | Manifest and dependencies | [Eight hashes](HF-MVP-023-R17-MIGRATION-INTEGRITY-REPORT.md) pass static analysis only. |
| E2 | Business integrity, concurrency, restore and failure injection | [T01–15](HF-MVP-023-R14-CONSTRAINT-AND-CONCURRENCY-MATRIX.md) and [R16 additions](HF-MVP-023-R16-MIGRATION-APPROVAL.md) unexecuted. Require separate rehearsal decision. |
