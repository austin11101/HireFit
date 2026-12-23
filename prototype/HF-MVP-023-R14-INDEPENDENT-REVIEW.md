# R14 independent technical challenge

**BLOCKED — TECHNICAL DESIGN**

This static challenge examined the eight R14 migration drafts, the [inventory](HF-MVP-023-R14-46-TABLE-RECONCILIATION.md) and the [assessment model](HF-MVP-023-R14-ASSESSMENT-DOMAIN-AND-VERSION-DESIGN.md). The reviewer did not run SQL, migrations or live security checks.

| Finding | Evidence and consequence | Required disposition |
| --- | --- | --- |
| IR1 Scope | 33 draft tables include four additional assessment-domain nodes since R12. The 46 baseline concepts include omitted authentication, extraction and governance capabilities. Generated bigint IDs diverge from working UUID types. | Technical Lead and Database Architect must bind approval to the exact limited scope, decide compatibility and prohibit automatic demo import. |
| IR2 Independent assessments | FR-032, FR-107 and FR-127 settle initiation. In 000007, a null authorization ID skips the composite sharing FK. The standalone JD version FK proves existence only. | Require a locked owner check or a current, explicitly scoped authorization. Test another candidate's JD with no authorization and with revoked authorization. |
| IR3 Formal history | 000007 binds a challenged predecessor to the application and immediately preceding version. Unique source challenge prevents duplicate use. The FK cannot distinguish an upheld challenge from a request for a new assessment. | Check reviewer, outcome, authority and latest version under lock. Reject concurrent changes and deny routine updates to completed history. |
| IR4 Privileges | 000004 binds approval hashes but does not prove current dual approval or prevent recipient self-approval. 000005 records audit events without defining writer privileges. | Specify the restricted writer and reader grants, including denial of history edits. Test exact expiry, revocation, atomic audit failure and replay before activation. |
| IR5 Deployment | The drafts refuse destructive down operations. A later file can fail after earlier transactions have committed. Laravel's migration ledger may also introduce an additional framework table. | Explicitly scope the ledger, preflight collisions, transaction boundaries, checkpoint recovery and verify restricted post-deployment grants. |

The operator's synthetic restore matched 100 records, owner, primary key and reader permissions after precreating roles in a separate target. This supports fixture recovery only. It leaves application recovery, role provisioning, network egress restrictions and business audit integrity unproven. Independent live security evidence must be evaluated separately. No technical approval, policy activation or historical closure follows from this review.
