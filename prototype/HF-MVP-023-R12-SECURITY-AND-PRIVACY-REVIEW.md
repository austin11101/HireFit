# R12 Security and Privacy review

**Static design review, conditional.** Sources are PO-DEC-002/003, R6 grant, permission and audit designs, and R11 connection and ownership reports. This review supplies design checks, not live approval.

| Risk | Required control | Evidence still needed |
| --- | --- | --- |
| Privilege escalation | Separate appointed authorities; deny implicit roles, self-approval and stale approvals; 60-minute exclusive expiry and fresh renewal | Appointment evidence and concurrent issuance, expiry and revocation tests |
| Tenant disclosure | Active same-organisation membership and resource permission on each direct and indirect request | Cross-tenant API, file and historical record denial tests |
| Candidate impersonation | Unique authenticated-user FK, explicit onboarding, private default; no email or demo identity links | Concurrent onboarding and foreign-profile access tests |
| Excess platform disclosure | Exact disabled-by-default health and redacted audit projections; separate reviewer designation | Server field allowlists and negative permission tests |
| Sensitive logs | Opaque purpose-bound references, restricted readers, atomic success audit, independent durable denial sink | Redaction, tamper, failure and recovery tests |
| Over-retention | Purpose-based schedule, hold and backup reconciliation; no automated disposal | Privacy and qualified legal input, approved periods and disposal authority |

The local R11 bridge may permit egress, and Docker daemon access can expose provisioning secrets. Obtain independent live network, privilege, secret access and rotation evidence. A persistent volume provides no restore proof. No legal compliance certification or approval of implementation is recorded.
