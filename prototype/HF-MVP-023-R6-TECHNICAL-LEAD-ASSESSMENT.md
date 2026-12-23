# R6 Technical Lead assessment

Static architecture assessment of PO-DEC-002 and R3–R5 findings. **IN REVIEW**. No application or database execution.

## Architecture

Separate Laravel authentication, persistent candidate ownership, organisation membership and platform grants. React labels derive from current server capabilities. No role selector, demo identity or registration confers authority. Preserve current historical snapshots. Keep unreviewed routes disabled.

## Grant and tenant boundaries

The [grant design](HF-MVP-023-R6-GRANT-AUTHORITY-AND-LIFECYCLE.md) specifies dual independent approval bound to an immutable request, a 60-minute maximum and exclusive server expiry, fresh approvals on renewal and live revocation. Verify distinct current authority and request/recipient separation. Recheck inside the same lock protocol. No implicit authority or circular delegation.

Require account locks in canonical order, then organisation and child locks. Recheck actor, recipient, membership and authority after locks. Restart if discovery changes the required lock set. Commit state, receipt and success audit together. Reject mismatched replay and reauthorize identical replay. Scope tenant resources to current membership, including files and indirect access.

## Assessment

| Finding | Design assessment | Remaining evidence |
| --- | --- | --- |
| R3-T-01, DB-R3-02/06 | Ordered locking, bound requests and atomic receipts are proposed. | Verify all writers use the protocol and test concurrent renewal, revoke and replay. |
| R3-T-02, DB-R3-03 | Canonical identity and explicit onboarding remain separate. | Verify target key, classified accounts and session generation after reactivation. |
| R3-SEC-01/03/06 | Dual approvals and scoped access follow PO-DEC-002. | Independent appointments, exact approved read scopes, recovery evidence criteria and endpoint denial tests remain required. |
| R3-SEC-04/05 | Live checks and durable audit controls proposed. | Verify session invalidation, audit failure handling and approved retention. |
| DB-R3-01/04/05 | Design requires exact target constraints, recovery plan and immutable history mapping. | Target inventory and separate authority required. Keep dependent historical routes disabled. |
| R3-QA-01–05, R3-OPS-01–05, R3-IND-01 | Test and operational designs remain proposals. | Independent QA, security, platform and reviewer evidence required. |

No new product policy is needed for technical locking, schema constraints or failure handling. Escalate only outstanding appointments, exact read-scope approval, recovery criteria and retention schedules. No finding is verified closed here. Database implementation and provisioning remain separately unauthorized.
