# R5 operational isolation review

Static Platform/DevOps assessment of R4 v0.3 and R3-OPS-01–05. No live environment was inspected or provisioned. All operational gates remain blocked.

| Finding | Technical control and evidence required |
| --- | --- |
| R3-OPS-01 | Require a separately authorised disposable environment with unique identity, pinned image, isolated network, no protected credentials or routes. Platform records configuration and identity. Security independently verifies live deny rules before execution. Abort on mismatch. |
| R3-OPS-02 | Database Architect and Platform specify per-step lock and statement budgets, dependency order and abort checkpoints. Verify backup restoration in isolation before authorised changes. Disable routes first on failure, preserve populated objects and use reviewed forward recovery. |
| R3-OPS-03 | Require environment allowlist and independent operator identity. Production rejects MVP provisioning even with flags enabled. Verify negative configuration tests and no provisioning on startup or login. |
| R3-OPS-04 | Restrict audit access, monitor denied actions, grant changes, sink failure and revocation. Record alert ownership and delivery evidence. Retention and hold decisions remain with PO/Privacy. Verify session invalidation across reactivation. |
| R3-OPS-05 | Use scoped short-lived credentials from an approved issuer, separate operator and application access, revoke on cleanup and expiry. Record redacted issuance and revocation evidence without secrets. |

Preflight requires approved target identity, isolated configuration, least-privilege role evidence, approved synthetic data, no protected connectivity and independent Security sign-off. Stop before connection or writes if any prerequisite is unavailable. Cleanup requires resource inventory, removal and credential revocation evidence.

These are proposed controls and verification criteria. Exact environment, secret issuer, budgets, recovery runbook and independent live evidence remain outstanding. Policy decisions about authority and retention belong to the Product Owner and Privacy. No database operations, migrations, Git mutations or provisioning were performed.
