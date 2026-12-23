# HF-MVP-023 R5 readiness and next steps

**BLOCKED / IN REVIEW.** No database or provisioning authorization is requested.

R5 is retained as historical design evidence. The [R6 readiness register](HF-MVP-023-R6-DECISION-AND-READINESS-REGISTER.md) incorporates the approved policy direction and records current dependencies. No implementation authorization request is ready.

Current blocker dispositions are in the [R7 readiness register](HF-MVP-023-R7-DECISION-AND-READINESS-REGISTER.md). No implementation authorization request is ready.

## Decisions needed

The [PO-DEC-002 record](HF-MVP-023-PO-DEC-002-RECORD.md) approves D1–D6 on 21 December 2026. Appointments, exact read scopes, recovery evidence criteria, classification procedures and purpose-specific retention schedules remain outstanding. Grant issuance and renewal are blocked until independent appointments and safeguards are verified. Maximum duration is 60 minutes with fresh dual approval for renewal.

## Independent technical progress

The [constraint review](HF-MVP-023-R5-DATABASE-CONSTRAINT-REVIEW.md) proposes authority-purpose binding, tenant-scoped references and unique profile ownership. The [transaction review](HF-MVP-023-R5-CONCURRENCY-AND-TRANSACTION-REVIEW.md) specifies ordered locks, rechecks, receipt replay and rollback. The [audit review](HF-MVP-023-R5-AUDIT-DURABILITY-REVIEW.md) separates atomic successful writes from durable denial evidence. Session generation prevents reactivation of old sessions in the proposed design. These are design improvements supported by source inspection, without executed enforcement evidence.

## Before v0.4 can be considered ready

1. Apply D1–D6 to the technical design. Obtain the outstanding appointments, explicit read-scope approvals, recovery criteria, classification evidence and retention procedures. Keep unapproved paths disabled.
2. Incorporate decisions into versioned technical specifications. Enforce dual independent approval for issuance and renewal, 60-minute maximum and exclusive server expiry. Defer administrative mutations and allow only individually approved read scopes. Resolve exact target mapping, authority binding, status transitions, lock-set discovery, retry bounds and audit sink contracts. Verify historical references or keep dependent routes disabled.
3. Obtain independently reviewed target-specific migration and recovery specifications, environment identity and operational safeguards. Any target inspection requires separate authorization.
4. Freeze v0.4 and its supporting checksums. Have all six specialists review the same version and independently verify findings. Retain disagreements and unresolved conditions.
5. Prepare separate bounded authorization requests only when evidence supports them. Database implementation and account provisioning remain separate decisions. Runtime, PostgreSQL, browser and operational evidence require their own authorized execution.

See the [consolidated register](HF-MVP-023-R5-FINDINGS-REGISTER.md) for owners, closure criteria and dependencies.
