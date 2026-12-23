# R5 independent challenge

21 December 2026 · Codex independent static review · BLOCKED

Reviewed R3/R4 registers, R4 v0.3 and six specialist reports, PO-DEC-001 and the R5 decision pack and technical reviews. R4 proposal SHA-256 is 55BD134D47AB5A484DA5C6205F277F16BD141F8A89A0423AD933B398579C7AE6. No live evidence was inspected. No finding is verified closed.

## Finding challenge

| Original ID | Classification | Evidence and remaining condition |
| --- | --- | --- |
| R3-T-01 | Technical design | Concurrency review defines ordered locks and replay checks. Verify complete lock set and revocation race across all writers. |
| R3-T-02 | Database | Matching canonical key and onboarding proposed. Target inventory and eligibility enforcement require independent verification. |
| R3-SEC-01 | Product Owner decision | Authority options preserve separation. Appointment, duration and catalogue remain undecided. Security must verify non-circular enforcement. |
| R3-SEC-02 | Security | Unique authenticated ownership proposed. Verify foreign IDs and concurrent onboarding. |
| R3-SEC-03 | Security | Scoped membership and recovery controls proposed. Recovery authority and role catalogue require PO decisions; verify tenant denial. |
| R3-SEC-04 | Technical design | Durable session generation proposed. Verify old sessions remain invalid after reactivation. |
| R3-SEC-05 | Security | Atomic success audit and separate denial sink proposed. Retention and reviewer require PO/Privacy decision; test durable failure handling. |
| R3-SEC-06 | Security | Deny-by-default and scoped resource checks proposed. Complete endpoint and indirect access matrix and test direct requests. |
| DB-R3-01 | Database | Composite tenant and authority references proposed. Verify target types, constraints and status transitions. |
| DB-R3-02 | Database | Stable account locks and interval checks proposed. Verify authority binding and concurrent renewal/revocation. |
| DB-R3-03 | Database | Unique user FK, pending default and session generation proposed. Classification authority remains a PO decision. |
| DB-R3-04 | Platform | Additive ordering and forward recovery outlined. Target-specific budgets and restore evidence require separate authorization. |
| DB-R3-05 | Database | Historical operations remain disabled. Exact immutable owner/version mapping requires review before enablement. |
| DB-R3-06 | Database | Actor-bound receipts and atomic mutation proposed. Verify replay after revocation and approved retention. |
| R3-QA-01 | QA | Grant boundary and race cases planned. Execute only after authority and isolated authorization. |
| R3-QA-02 | QA | Eligibility and duplicate cases planned. Verify status, concurrent creation and stale sessions. |
| R3-QA-03 | QA | Last-owner and recovery tests planned. Verify explicit transfer and unauthorized recovery denial. |
| R3-QA-04 | QA | Audit failure and stale session cases planned. Verify durable denial evidence and redaction. |
| R3-QA-05 | QA | Rollback and history cases planned. Verify unchanged snapshots and rejection of unmapped operations. |
| R3-OPS-01 | Platform | Isolation preflight defined. Independent live identity and network checks remain required. |
| R3-OPS-02 | Platform | Recovery procedure proposed. Verify target budgets, backup restore and cleanup. |
| R3-OPS-03 | Platform | Production denial and scoped operator proposed. Verify allowlist and wrong-target rejection. |
| R3-OPS-04 | Platform | Monitoring proposed. Verify alert delivery, restricted readers and approved retention. |
| R3-OPS-05 | Platform | Temporary credentials proposed. Verify issuer, scope, expiry and revocation. |
| R3-IND-01 | Technical design | Independent challenge retains all material findings pending independent evidence. |

## Classification and disagreement

The PO must decide trust-root appointment, grant duration, approved scope and role catalogue, exceptional recovery, account classification and audit/receipt retention. Lock order, FK binding, session generation, transaction rollback and audit failure handling are technical responsibilities. A PO decision cannot establish runtime enforcement. An operator record cannot establish independent authorization by itself.

Design evidence improves the R4 proposal but provides no implementation proof. Session reactivation and audit sink outage remain material challenges. No specialist may close a disputed finding without independent verification. Both implementation authorizations remain blocked. Review the consolidated register and any revised version before a readiness recommendation.

No database, provisioning, browser execution or Git mutation occurred.

## Final register cross-check

Compared the completed [R5 register](HF-MVP-023-R5-FINDINGS-REGISTER.md) with the 25 original IDs and the challenge above. All IDs, severities and remaining closure conditions are represented. No VERIFIED CLOSED status is justified.

R3-SEC-02, R3-SEC-04 and R3-QA-01 are ready only for verification of proposed design direction. They have no runtime evidence. The register should clarify that distinction explicitly. R3-SEC-03 and R3-SEC-05 have policy dependencies, but endpoint enforcement, durable audit delivery and isolation are independent technical work. Their single primary classification must not block those corrections. R3-T-02 also has a policy classification dependency alongside the database mapping work. R3-IND-01 remains blocked pending independent evidence and authority.

No disagreement with the blocked overall disposition. Retain separate database and provisioning gates. No approval or closure is conferred by this review.
