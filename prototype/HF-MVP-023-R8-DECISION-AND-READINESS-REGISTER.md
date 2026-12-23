# HF-MVP-023 R8 decision and readiness register

The [R9 execution report](HF-MVP-023-R9-EXECUTION-REPORT.md) records subsequent bounded code changes and verification limits. R8 evidence below remains historical.

**BLOCKED — PRODUCT OWNER / EXTERNAL AUTHORITY / SEPARATE AUTHORIZATION.** No implementation authorization request is ready.

[PO-DEC-002](HF-MVP-023-PO-DEC-002-RECORD.md) D1–D6 remains in force. [PO-DEC-003](HF-MVP-023-PO-DEC-003-RECORD.md) supplements it. No reapproval of either decision is required.

| Area | Approved direction | Remaining gate |
| --- | --- | --- |
| Authority | Appointment requirements approved | PO appoints actual grant authorizer, independent approver and revoke-only responder. Independently verify identity, mandate and conflicts. |
| Health read | platform.health.read conditionally approved for service name, availability and observation time | Disabled until separately authorized implementation, independent enforcement review and QA. |
| Audit read | platform.audit.read_redacted conditionally approved for opaque event reference, action, time and outcome | Disabled until separately authorized implementation, designated reader verification, independent review and QA. |
| Recovery | Deterministic technical gates approved | PO decides evidence sources, freshness, adjudication and appeals. Appoint independent recovery authorities. Disputes remain suspended. |
| Retention | Purpose-based framework approved | Privacy and qualified legal advice inform periods and obligations. PO decides periods and disposal authority. Automated disposal disabled. |
| Identity | Authenticated ownership direction approved | Independently verify target key and constraints. Classification authority, evidence, existing-account classification and backfill remain gated. |

[Findings](HF-MVP-023-R8-FINDINGS-RECONCILIATION.md) retain all 25 historical IDs with no verified closures. [QA](HF-MVP-023-R8-QA-EXECUTION-REPORT.md) records 25 passing frontend unit tests and zero full acceptance cases executed. [Independent review](HF-MVP-023-R8-INDEPENDENT-REVIEW.md) records static evidence limits.

Keep protected paths disabled. No schema, account, grant, organisation, membership, recovery or retention action is authorized by this register.
