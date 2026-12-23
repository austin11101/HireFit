# HF-MVP-023 R8 Platform / DevOps review

**IN REVIEW — static evidence only.** PO-DEC-003 grants no infrastructure, provisioning or release authority.

| Control | Source evidence | Limit and next evidence |
| --- | --- | --- |
| Isolation | backend/app/Http/Middleware/DemoIdentity.php restricts demo access to enabled local/testing environments through AccountWorkspacePolicy. | Source gating cannot prove network isolation or absence of protected credentials. Platform and Security must independently verify actual identity, network deny rules, secrets and cleanup after separate authorization. |
| Secrets | backend/config/session.php defaults to file sessions and environment-configured encryption. | Verify target secret issuer, access, rotation, revocation, session store protection and effective configuration without disclosing secrets. No live configuration inspected. |
| Sessions | SessionAuthController regenerates session on login and invalidates on logout. web/src/PublicEntry.tsx uses client session epochs. | No demonstrated server generation enforcement on suspension/reactivation. Require independently authorized stale-session and revoked-entitlement tests. |
| Privileged access | SessionAuthController::mvpAccess returns no available roles. AccountWorkspacePolicy denies workspace access. | No grant authority appointments or active read grants established. Verify server projection and denial before any separately authorized activation. |
| Audit | R6 audit design and PO-DEC-003 D4 define purpose-based controls. | Durable sink, append-only privileges, alert receipt, hold and restore reconciliation remain unverified. Privacy must approve periods and disposal authority before automation. |
| Recovery | R6 platform review specifies lock budgets, target-specific abort and restore. | No live restore, target inventory, lock budget or operational runbook verified. Require target-specific approval and independently witnessed isolated recovery evidence. |

PO-DEC-002 and PO-DEC-003 remain in force. R3-OPS-01–05 remain open pending authorized live evidence. Do not treat the earlier PostgreSQL fixture authorization as permission to inspect target environments. No containers, database connections, SQL, secrets, provisioning or deployments were used in this review.
