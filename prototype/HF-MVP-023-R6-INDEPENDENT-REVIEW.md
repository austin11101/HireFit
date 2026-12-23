# R6 independent challenge

21 December 2026 · Codex independent static review · **BLOCKED / IN REVIEW**

Reviewed PO-DEC-001/002, R3–R5 findings and R6 proposal, permission catalogue, grant, recovery, account, audit, physical, security, technical, QA and platform documents. No live control, database, environment or application execution was inspected. This review provides no implementation authority.

## Cross-review

| Evidence | Independent challenge |
| --- | --- |
| Technical Lead and grant design | Dual approvals, immutable request hash and exclusive 60-minute expiry reflect D1/D2. Verify both authorities are independently appointed, current and distinct from requester and recipient at issuance. A database reference alone cannot prove independence. Test concurrent renewal/revocation, replay and complete lock sets. |
| Security and catalogue | Two proposed read identifiers are candidates only. D3 requires individual approval of purpose, scope and field allowlists. No private data, wildcard or mutations. Audit readers must have separate designation. Do not treat catalogue entries as approved grants. |
| Database and recovery | Revised physical design binds authority to actor and purpose and records recovery requester and successor. Verify composite tenant/successor references, current approvals and immutable case hash at ownership event creation. FK integrity cannot establish independence, current authority or status. Target key and collisions remain unknown. |
| Account lifecycle | Derived labels match D5. Verify session generation after suspension and reactivation, no restored grants or memberships, and authenticated ownership under concurrent onboarding. Demo actor data cannot establish identity. |
| Audit and privacy | Purpose classification and restricted redacted reads follow D6. Schedule, hold/disposal and reader appointments remain open. Separate denial sink and alert require independent failure-mode evidence. No legal certification. |
| QA and Platform | 40 cases are planned and NOT RUN. Require precise fixture and persistence evidence, independently verified isolation, secret lifecycle, lock budgets, restore and cleanup before execution. Static controls cannot prove deployment safety. |

## Disposition

No finding is CLOSED — VERIFIED. Policy direction is approved, while appointments, individually approved read scopes, recovery evidence and dispute procedures, classification evidence and purpose-specific retention schedules remain outstanding. Technical work on authority binding, lock ordering, status transitions, audit durability and exact target mapping proceeds independently of these decisions.

Keep all affected paths disabled. Obtain evidence of the outstanding appointments and approvals, resolve target-specific design and operational gaps, and independently review any material revision. Both database implementation and account provisioning remain separately unauthorized. No authorization request is ready.
