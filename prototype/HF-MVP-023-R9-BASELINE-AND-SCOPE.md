# HF-MVP-023 R9 baseline and scope

Phase A inspection before R9 application edits. Branch main, 268 short-status entries, no staged files. Existing modified and untracked files are user and prior-agent work and must be preserved. No AGENTS.md files were found in the repository outside excluded dependency and Git directories.

Read R8 execution, readiness, findings and blocker registers, PO-DEC-002/003, Laravel authentication, policy, routes, candidate profile and demo identity source, React authentication and session guards, and tests. R8's source conclusions hold. Authenticated account name updates use a locked user row but verification must be rechecked after acquiring the lock. Account profile asynchronous responses need protection against unmount and identity changes. Candidate profile storage remains demo-scoped and cannot establish authenticated ownership.

Baseline in prototype/web used `npm test; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; npx --no-install tsc --noEmit; exit $LASTEXITCODE`. Windows Node v26.13.0, 25 tests passed, TypeScript exited 0. No database connection, backend test, migration, provisioning or live environment inspection was used.

The 25 historical findings and 40 original plus five supplemental acceptance cases are in the R8 reconciliation and execution register. PO-DEC-002/003 remain binding. Code work is limited to existing structures and fail-closed safeguards. No schema changes, live grants, account provisioning, recovery, retention execution or Git publication are authorized.
