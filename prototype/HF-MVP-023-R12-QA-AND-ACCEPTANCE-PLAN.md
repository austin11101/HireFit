# R12 QA and acceptance plan

**Designed, not executed.** R11 connection evidence verifies identity and privileges only. R12 permits no migrations or business writes. The 45 full cases in the [R11 register](HF-MVP-023-R11-ACCEPTANCE-EXECUTION-REGISTER.md) remain unexecuted until implementation and isolated synthetic testing are separately authorized.

## Verification suites

| Suite | Expected results | Coverage |
| --- | --- | --- |
| Ownership | Concurrent explicit onboarding converges on one private profile for a verified active account. Unverified, suspended and foreign-ID requests deny. Email or demo actor matching cannot confer ownership. Revision conflicts preserve latest data. | C01–C06 |
| Tenant boundaries | Cross-organisation role assignment and membership links fail composite FK checks. Direct and indirect API reads deny foreign and revoked members. Creation grants no ownership. | O01–O06, I04 |
| Ownership recovery | Concurrent last-owner suspension and transfer preserve the eligible-owner invariant or suspend organisation access. Changed evidence, stale approvals, same actor and disputes fail closed. | O01–O06 |
| Grants | Distinct appointed authorities approve an immutable request. Self-approval, reused approvals, revoked authority, altered payload and excessive duration fail. Server time at exclusive expiry denies; concurrent revoke/renew and issuance serialize. | A01–A10 |
| Platform reads | Deny both disabled permissions. Following separate activation approval, verify exact field allowlists, designated reviewer and scope, no tenant events, private CVs or mutation. Revocation denies next request. | P01–P04, R7-P01–P05 |
| Audit and receipts | Fail success append and verify mutation and receipt roll back. Denials use separate durable restricted sink; sink failure alerts and fails closed. Replay rechecks current authority; different payload conflicts. | L01–L08, I01–I03 |
| Session | Logout, suspension and revocation invalidate protected requests. Reactivation requires fresh authentication and does not restore revoked permissions. Missing CSRF denies mutations. Stale client responses cannot restore private state. | C05, I05–I06 |

## Domain cases

| Test | Expected result |
| --- | --- |
| D01 | Multiple CVs per owner, explicit current selection; foreign version or mismatched CV/current-version pair rejected. |
| D02 | Submit without CV succeeds and awaits evidence; assessment blocks. Supply unvalidated version, still blocked. Validated owned version permits assessment only with other prerequisites. |
| D03 | Concurrent submissions for one candidate/vacancy yield at most one active submitted application. Private drafts remain invisible to recruiters and do not consume the allowance. |
| D04 | Exercise every SRS §5.7 transition, including forbidden terminal transitions, confirmed withdrawal, authorized exceptional cancellation with reason and previous state, and offer deadline and extension boundaries. |
| D05 | Rejection and withdrawal revoke ordinary recruiter assessment access including indirect downloads. Reapplication and exceptional reconsideration create new linked records only under approved conditions; old evidence remains unchanged. |
| D06 | Later CV, vacancy and profile edits leave assessment source versions, configuration, engine and result unchanged. Reject mismatched application, owner, vacancy and CV references. |
| D07 | Multiple project evidence records bind to the same project and CV owner. Null project name/description remain valid; missing information is not inferred as absent experience. |

## Execution controls

Use a separately authorized disposable PostgreSQL 18 environment and synthetic actors. Test constraints with real transactions, parallel connections and bounded lock timeouts. Check actual HTTP authorization and indirect file paths, not only service mocks. Record commands, fixture version, schema checksum, outcomes, race schedules, logs with secrets removed and cleanup. QA independently reproduces failures and key concurrency cases. Security verifies access and redaction, Database Architect verifies FK targets and indexes, Platform verifies isolation and restore evidence.

Do not run these tests against the R11 database under R12. Product Owner policy and external appointments remain gated. Test plans do not establish passing results or close findings.
