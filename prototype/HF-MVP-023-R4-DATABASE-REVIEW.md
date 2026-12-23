# HF-MVP-023 R4 Database Architect review

21 December 2026 · Codex Database Architect static review

Reviewed [v0.3](HF-MVP-023-R4-IMPLEMENTATION-PROPOSAL-v0.3.md) SHA-256 `55BD134D47AB5A484DA5C6205F277F16BD141F8A89A0423AD933B398579C7AE6` and the [physical design](HF-MVP-023-R4-DATABASE-PHYSICAL-DESIGN.md). **IN REVIEW**. No database connection, SQL execution or migration performed.

| R3 finding | Assessment and remaining evidence |
| --- | --- |
| DB-R3-01 | Conditional design progress. Matching FK types, scoped composite keys, ownership sequence and restrictive references specified. Explicitly constrain ownership event type and all status/timestamp combinations, including suspended and reactivated states. Confirm target object collisions and nullability before physical approval. |
| DB-R3-02 | Conditional design progress. Stable account lock and ordered acquisition address absent grant rows. Specify how authority_id must reference the grantor's own grant_manage authority, and enforce authority expiry/revocation under the same locks. Define renewal overlap after truncating the old interval. Independent trust-root authority remains a PO gate. |
| DB-R3-03 | Conditional design progress. Unique non-null user reference and onboarding timestamp support cardinality. Clarify the transitional nullable account_status versus final pending default, explicit onboarding evidence and eligibility checks. Verify canonical users.id type against separately authorised target inventory. |
| DB-R3-04 | Open. Non-executable sequencing and forward recovery described. Exact object dependency ordering, target-specific lock/statement budgets, collision handling and backup/restore evidence are needed before execution approval. |
| DB-R3-05 | Open for dependent workflows. Historical references are excluded and routes must remain disabled until immutable ownership/version mapping is verified. No cascade to historical data. |
| DB-R3-06 | Conditional design progress. Receipt uniqueness, hash and atomic commit specified. Define retention, result references and replay authorization after revocation; test failure rollback and concurrent receipt creation. |

Additional cross-checks include tenant-scoped ownership FK target uniqueness, indexes on referencing columns, and append-only audit permissions. Denial audit must use a durable separate sink after rollback, with fail-closed behavior if unavailable. Validate authority and status transition races in an independently authorised isolated test.

No finding is independently verified closed. The working 46-table inventory remains unchanged. Physical approval, live target verification, test execution and implementation authorization remain separate gates.
