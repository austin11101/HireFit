# R10 readiness and next steps

**BLOCKED — SEPARATE AUTHORIZATION.** Runtime checks are available. Implementation and production readiness remain unestablished.

1. Target owner and Product Owner identify the exact isolated target and approve the narrow [metadata-only request](HF-MVP-023-R10-TARGET-SCHEMA-AUTHORIZATION-REQUEST.md). Security and Platform independently verify identity, privileges and network scope before any connection. Prefer an independently verified sanitized export.
2. Database Architect and Technical Lead compare the verified target metadata with the ownership, lifecycle, grant and audit design. Any physical changes need separate design approval and implementation authorization.
3. Product Owner appoints the grant authorizer, independent approver and revoke-only emergency responder. Security verifies mandates and independence. See [appointment requirements](HF-MVP-023-R10-AUTHORITY-APPOINTMENT-READINESS.md).
4. Product Owner resolves recovery evidence, freshness, disputes, appeals and compromised-account policy, and account classification authority and evidence. Privacy and qualified legal advisers inform purpose-specific retention, holds, disposal and backup handling. See the respective decision packs.
5. Separately authorize implementation and isolated runtime verification. QA executes the [45 acceptance cases](HF-MVP-023-R10-ACCEPTANCE-EXECUTION-REGISTER.md), with Security, Database Architect and Platform independently verifying their safeguards. Challenge closure claims before changing findings.

PO-DEC-002 and PO-DEC-003 remain in force. Both platform read scopes remain disabled. No authority to provision, classify, recover, issue grants, dispose of records or deploy is implied by this report.
