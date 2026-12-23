# R13 QA acceptance report

**Static review only. Implementation acceptance blocked.** No migration or SQL was executed by this reviewer. R11 connection and prior unit tests do not establish these invariants. No full acceptance cases are counted passed.

All eight source SHA-256 hashes matched the R13 checksum manifest when checked. This verifies artifact identity only.

## Artifact challenge

| Artifact | Finding | Acceptance impact |
| --- | --- | --- |
| 000000–000002 | User/profile unique FK and pending default present. No normalized email CHECK or last-login field as in HF-DB-002 §6.1. Candidate profile lacks approved editable fields. | Reconcile identity and profile requirements before approval. |
| 000003 | Composite tenant role/membership and recovery keys present. Last-owner protection and current authority need service locks. | Test concurrent suspension, transfer and membership revocation. |
| 000004–000005 | Duration check and actor/purpose uniqueness present. Independent current approval, immutable request, matching grant times, nonoverlap, revocation authorization and audit atomicity require application checks. No explicit application role privilege grants or audit update/delete denial in artifact. | Specify grants and verify failure paths independently. |
| 000006 | CV and vacancy current pointers bind owner via composite FK. Validation state has no CHECK or validated_at consistency check. | Add state constraints and test unvalidated CV. |
| 000007 | Active application partial unique index matches four active states. Reconsideration FK binds candidate/vacancy but authorizer, reason and authorization time are absent. Event actor can be null and event type/state/deadline checks are absent. | Complete authorization and transition evidence mapping. |
| 000007 | Assessment FKs bind application, candidate, organisation, CV and vacancy version. No challenge-to-new-version FK, challenge outcome constraints or version predecessor ordering check. Only application contexts are represented. | Candidate-initiated owned/shared job-description assessments and challenge linkage remain blocked. |
| Full set | The 46-table baseline is not fully implemented by this subset. Generic CV evidence, structured skills/history, taxonomy, saved job descriptions, scoring configuration versions, notification, processing and privacy records remain unrepresented or require mapping. Most referencing indexes are absent. | Reconcile inventory and traceability; do not authorize the full set as a complete baseline. |

## Planned acceptance matrix

| Test | Method and expected outcome | Status |
| --- | --- | --- |
| Q01 | Concurrent explicit onboarding yields one profile; foreign account reads and writes denied | Not executed |
| Q02 | Cross-tenant role, membership and recovery FKs reject mismatched organisation | Not executed |
| Q03 | Concurrent last-owner transfer/suspension preserves an eligible owner or suspends access | Not executed |
| Q04 | Duplicate, self, stale and revoked grant approvals deny; fresh independent dual approval required | Not executed |
| Q05 | Grant >60 minutes rejected; exact expiry denies; concurrent renewal/revocation serialized | Not executed |
| Q06 | Audit append failure rolls back mutation and receipt; denied action survives rollback in restricted sink | Not executed |
| Q07 | Concurrent submissions yield one active application; private drafts do not consume allowance | Not executed |
| Q08 | Submit without CV succeeds; assessment blocks until owned version validated; mismatched version FK rejects | Not executed |
| Q09 | Later CV/vacancy edits do not change assessment snapshot; reassessment and challenge preserve same-context history | Not executed |
| Q10 | Withdrawal and rejection deny ordinary recruiter reads/downloads; reapplication preserves originals | Not executed |
| Q11 | Candidate-owned or explicitly shared JD assessment enforces current scope and immutable version | Blocked by missing design |
| Q12 | Replay after revocation denies, changed payload conflicts, duplicate does not mutate twice | Not executed |

Execute only after separate authorization on an isolated disposable PostgreSQL 18 target with synthetic data. Use distinct concurrent connections, bounded lock timeouts, HTTP authorization tests and independent review. No tests against the R11 source are authorized for writes.
