# R7 audit retention decision schedule

PO-DEC-002 D6 approves purpose-based retention only. All periods below remain undecided. Technical recommendation is minimum necessary pseudonymous references and distinct retention schedules. No automatic deletion or legal certification.

[PO-DEC-003](HF-MVP-023-PO-DEC-003-RECORD.md) D4 approves the event classifications, schedule framework, minimisation, access restrictions, triggers, holds and backup reconciliation. Numerical periods, disposal authority and legal conclusions remain unapproved. Privacy and qualified legal input must inform subsequent decisions. Automated disposal stays disabled.

The [R8 audit review](HF-MVP-023-R8-AUDIT-RETENTION-TECHNICAL-REVIEW.md) identifies the remaining policy and operational evidence.

| Event class | Purpose and minimum data | Sensitivity, access and redaction | Retention trigger and decision needed |
| --- | --- | --- | --- |
| Authentication and account lifecycle | Takeover investigation, actor/subject opaque IDs, status transition, time, outcome | Restricted security reviewer, exclude credentials and contact details | Event or case closure, Privacy to determine investigation window |
| Grant requests and approvals | Prove independent authority, request hash reference, actor and approvers, scope, decision time | Restricted grant auditor, opaque references only | Grant end or investigation closure, approve evidence period |
| Grant issuance, renewal, expiry and revocation | Reconstruct authorized intervals, grant and prior grant references, actor, time, outcome | Restricted grant auditor, no tokens | Grant end, approve accountability period |
| Permission checks | Investigate denied or privileged access, actor, permission, opaque scope, outcome and time | Restricted security reviewer, minimize routine checks and omit payload | Event time, approve distinct routine and incident periods |
| Ownership changes | Establish transfer provenance, organisation, old/new owner references, reason and time | Tenant-scoped designated reviewer, no raw evidence | Transfer or closure, approve ownership history period |
| Membership changes | Trace access changes, membership, actor, state and time | Tenant-scoped designated reviewer, no personal payload | Revocation or closure, approve membership period |
| Recovery and disputes | Resolve contested ownership, case hash reference, approvers, successor, decision and time | Restricted independent reviewer, evidence stored separately | Final case or appeal closure, approve dispute period |
| Security incidents | Investigate incident, case reference, outcome, time and actor reference | Restricted incident reviewer, avoid secrets and raw evidence | Incident closure, Privacy/legal review of necessary period |
| Audit access and disclosure | Detect misuse, reader, purpose, projection, scope, outcome and time | Separate designated audit reviewer, redact private fields | Event or investigation closure, approve review period |

Each class requires a documented purpose, period, trigger, reviewer authority and disposal method. A scoped hold prevents disposal until independently authorized release. Record hold and release decisions separately. Review restored backups against hold and disposal records before access. Backup expiry and secure disposal require approved operational procedures. Verify access restrictions, audit append integrity, denial sink durability, hold enforcement and restoration through independently authorized tests. Preserve necessary evidence after revocation.

## Decisions for Product Owner

Approve purpose-specific periods and triggers only after Privacy assesses necessity and minimisation. Confirm the designated access and hold authorities and disposal approval process. Qualified Privacy/legal input is needed on applicable retention obligations, dispute holds, backup expiry and disposal constraints under South African privacy law. No legal conclusion is asserted. Until approved, keep automated disposal disabled and restrict access. Document any interim review date and accountable owner through a separate decision.

| Decision | Owner | Status |
| --- | --- | --- |
| Periods, triggers and necessity for each class | Product Owner with Privacy and qualified legal input where applicable | Pending |
| Designated readers, hold/release and disposal authority | Product Owner with Privacy | Pending |
| Backup expiry, restoration reconciliation and disposal verification | Platform and Privacy, subject to policy approval | Pending |
