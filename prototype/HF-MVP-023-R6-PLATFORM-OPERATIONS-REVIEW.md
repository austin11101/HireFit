# R6 Platform operations review

21 December 2026 · Codex Platform static assessment · IN REVIEW

Reviewed PO-DEC-002 and R4/R5 isolation, recovery and audit findings. No live environment was inspected. D1–D6 do not authorize provisioning or deployment.

## Operational design and evidence gates

| Control | Required implementation and independent evidence |
| --- | --- |
| Environment isolation | Separate disposable MVP environment with explicit identity and pinned images. Deny protected network routes and credentials. Security independently verifies actual identity, network policy and role scope before separately authorized execution. Stop on mismatch. |
| Production denial | Production must reject MVP provisioning even with flags enabled. Test wrong-target configuration and startup/login without provisioning. Require independently appointed operators and distinct approval evidence. |
| Secrets | Separate scoped operator and application credentials from an approved secret issuer. Expire, rotate and revoke credentials. Do not log credentials or tokens. Retain redacted issuance and cleanup evidence. |
| Grants | Enforce exclusive server-time expiry within 60 minutes, fresh dual approval on renewal and live revocation checks. Monitor unexpected grant issuance, expiry errors, revocations and rejected approvals. No emergency issuance. |
| Audit | Restrict redacted readers, append-only service access, independent denial sink and monitored failure channel. Verify alert receipt and retention/hold enforcement once approved. Preserve required evidence on revocation. |
| Recovery | Require target-specific lock budgets, verified backup and isolated restore, abort checkpoints and forward recovery for populated objects. Disable routes on failure. Reapply holds and disposal records before restored data is exposed. |
| Incident response | Platform owns isolation and recovery runbook. Security owns escalation and independent privilege review. Suspend affected access on compromised authority or audit failure. Document incident and verify revocation and cleanup. |

## Disposition

R3-OPS-01–05 remain open or blocked. Exact environment identity, network rules, operator appointment evidence, secret issuer, lock budgets, monitoring ownership, restore and cleanup runbooks require review. Audit schedule and disposal authority remain outstanding under D6. No live safeguard, deployment, restore or cleanup is verified. Require separate authorization and independent Security/Platform verification before any future execution.
