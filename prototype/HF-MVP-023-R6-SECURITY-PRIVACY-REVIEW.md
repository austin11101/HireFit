# R6 Security and Privacy review

21 December 2026 · Codex static review · **IN REVIEW**

PO-DEC-002 D1–D6 and the linked R6 catalogue, grant, recovery, lifecycle, audit and physical designs were inspected. No live enforcement or legal compliance is verified.

| Threat | Likelihood / impact | Control and residual risk | Evidence required |
| --- | --- | --- | --- |
| Self or circular approval, compromised operator | Medium / high | Bind two distinct current authorities to immutable request hash, exclude requester and recipient. External appointments and collusion remain risks. | Negative self/circular tests, revoked authority and independent appointment review. |
| Concurrent issuance or revoked replay | Medium / high | Lock complete account and authority set, fresh approvals, half-open server expiry at most 60 minutes. Race risk remains until all writers follow protocol. | Concurrent renew/revoke, expiry boundary and replay tests. |
| Tenant bypass or recovery abuse | Medium / high | Same-tenant membership references, live resource checks, dual independent recovery and suspended disputes. | Cross-tenant direct file and API denial, last-owner loss and changed evidence rejection. |
| Account takeover or stale sessions | Medium / high | Verified identity, explicit onboarding, session generation on suspension, fresh authentication after reactivation. | Concurrent onboarding, session reuse after reactivation and foreign ownership denial. |
| Candidate disclosure | Medium / high | Individually approved read scopes only, no private profiles, CVs or assessments through platform grants. | Direct API, notification and download denial, redaction allowlist review. |
| Audit manipulation or sink outage | Medium / high | Atomic success audit, append-only application role, separate durable denial sink. Alert alone cannot prove durability. | Restricted-role mutation denial, rollback and sink outage tests with independent correlation. |
| Excess retention or restored deleted data | Medium / high | Purpose-based schedules, restricted readers, holds and restore reconciliation. Periods and disposal authority remain undecided. | Privacy-approved schedule, hold and restore/disposal rehearsal. |

## Design challenge

The proposed two identifiers are candidates for individual approval. Neither is activated by D3. Audit reads require separately designated purpose and field allowlist, with no tenant or private payload. Operator purposes are not workspace permissions. No broad permission, administrative mutation or Super Admin access.

Bind revocation authority to the actual actor and allowed purpose, including emergency_revoke. Require both independently appointed grant approval purposes, and prevent authority bootstrap through grants. Recovery approvals need same-case, same-organisation, current authority binding and independent approvers. Reject requester and successor approvals. Changes to evidence invalidate approvals. Record requester identity on the recovery case so exclusion can be enforced. Bind recovery case to ownership event organisation and successor. These are technical corrections to the proposed physical model.

Do not enable paths before appointments, exact read-scope approvals, recovery evidence criteria and privacy schedules are recorded. Require durable denial evidence, session-generation invalidation and audit retention controls to be independently verified. No finding is verified closed. No database, code, provisioning or Git mutation performed.
