# R6 audit retention and access

PO-DEC-002 D6 approves purpose-based retention. No duration or automated deletion schedule is approved. Privacy and qualified legal input are required where applicable. No legal certification is claimed.

| Class | Purpose and sensitivity | Minimum fields and access | Retention rationale and dependency |
| --- | --- | --- | --- |
| Authentication and account lifecycle | Detect takeover and investigate status changes, restricted security | Opaque actor/subject, action, time, outcome, reason reference, correlation. Designated security reviewers only. | Investigation window subject to approved schedule. |
| Grant requests and approvals | Establish independent authorization, restricted privileged | Request/version reference, requester, recipient, both approvers, authority references, scope, expiry, outcome and correlation. Designated grant auditors. | Preserve evidence of independence and revocation under approved purpose. |
| Ownership and membership | Investigate transfer, recovery and access, restricted tenant | Organisation, membership, prior/new owner references, reason reference, approval references, time and outcome. Authorized scoped reviewers. | Preserve ownership history after revocation, subject to holds and schedule. |
| Access and security events | Investigate denial, misuse and privileged reads, restricted security | Opaque resource/scope and actor, permission, outcome, time and correlation. Redacted designated reviewers only. | Minimize routine detail and distinguish investigation records by purpose. |
| Audit access and disclosure | Detect audit misuse, highly restricted | Reader, purpose, projection, scope, outcome, time and correlation. Independent audit reviewers. | Preserve accountability under independently approved schedule. |

Exclude passwords, tokens, private profile fields, CVs, assessment content and raw evidence. Append success audit with the mutation in one transaction. On failure roll back and deny. Write denials to a separate restricted durable sink after rollback. Sink failure denies the action and alerts an independent channel. Reconcile gaps. Alerts alone do not prove durability.

Application credentials append only. Restrict redacted reads, separate retention authority and monitor privileged changes. Revocation preserves necessary history. Define purpose-specific durations, hold authority and release, disposal evidence and backup expiry before deletion. Restore must reapply holds and disposal records before access. Disable automated disposal until approved. Verify redaction, tamper resistance, restore and denial-sink failure independently.

## Handling by purpose

All classes use append-only application access and restricted independent review. Security records can reveal sensitive activity even after pseudonymisation. Restrict correlation and reason references to approved opaque values. Keep evidence payloads in their separately controlled source, never in audit projections.

For each class, the approved schedule must record the purpose, retention trigger, duration, reviewer, hold authority and disposal method. Grant and ownership evidence must remain attributable after revocation. Access and authentication records need investigation windows and minimisation review. Audit-reader activity requires separate oversight. Privacy must review necessity and legal holds before schedules or automated deletion are enabled.

Backup copies follow separately approved expiry and access controls. Before exposing a restored system, reconcile holds and disposal records and verify that disposed records do not reappear. Record disposal and hold release evidence under separate restricted authority. No class has a default approved duration.
