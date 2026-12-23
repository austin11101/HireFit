# QA acceptance matrix

Use two independent connections synchronized before each competing write, then a fresh reader and direct authenticated API requests. Compare rows, immutable hashes and redacted audit after commit or injected failure. See [transaction matrix](HF-MVP-023-R14-CONSTRAINT-AND-CONCURRENCY-MATRIX.md) for fixtures and operations. All 45 historical full acceptance cases remain unexecuted.

| Case | Expected | Status |
|---|---|---|
| Test | Failure oracle | Designed but blocked by schema authorization |
| T01 | One profile, duplicate request returns same owner | Designed but blocked by schema authorization |
| T02 | Foreign read/write denied, stale edit conflicts, old session fails | Designed but blocked by schema authorization |
| T03 | Cross-tenant assignment fails, subsequent access denied | Designed but blocked by schema authorization |
| T04 | Last owner removal denied, unavoidable loss suspends access | Designed but blocked by schema authorization |
| T05 | No restoration without policy and dual approval | Blocked by policy |
| T06 | One active submission, private draft invisible and excluded | Designed but blocked by schema authorization |
| T07 | No reopening, eligible reapplication gets fresh ID and snapshots | Designed but blocked by schema authorization |
| T08 | Missing CV allows submission only, mismatched or unvalidated inputs block assessment | Designed but blocked by schema authorization |
| T09 | No reassignment, duplicate outcome or prior overwrite | Designed but blocked by schema authorization |
| T10 | No recruiter evidence access, exceptional access separately authorized | Designed but blocked by schema authorization |
| T11 | No issuance on missing or conflicting approvals | Designed but blocked by schema authorization |
| T12 | Exact server expiry denies, no overlap or auto-renew | Designed but blocked by schema authorization |
| T13 | Next call denied, no wildcard or mutation | Designed but blocked by schema authorization |
| T14 | No partial commit, no raw read or audit edits, denial sink failure alerts | Designed but blocked by schema authorization |
| T15 | No foreign JD, preview disclosure or recruitment reuse | Designed but blocked by schema authorization |
| U01 | PHP 8.4.29 database-free tests/Unit, 39 tests and 130 assertions | Executed and passed |
| F01 | Synthetic restore, 100 rows, primary key, reader and owner | Executed and passed |
| S01 | Eight PHP syntax checks only | Executed and passed |
