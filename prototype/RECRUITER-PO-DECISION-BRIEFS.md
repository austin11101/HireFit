# Recruiter Product Owner decision briefs

These are proposals for review. No new approval is recorded. See HF-SRS-001 v2.1 §20 and HF-US-001 v2.2 §20 for open questions. Existing approvals PO-PACK-01/02 and DB2-OD-017 remain in force. Any change to approved requirements needs controlled change review.

## PO-RW-01 — Organisation onboarding and initial ownership

**Question** Who may create an organisation, and how is initial ownership established? US-035 draft criteria are historical.

- Invitation or assisted onboarding reduces unauthorised creation but increases operational effort.
- Self-service creation improves onboarding speed but requires ownership verification and recovery rules.

**Recommendation** Start with assisted onboarding and explicit initial ownership approval, subject to the Product Owner confirming the process. Define recovery, last-owner protection, transfer and suspension before enabling creation. Verification remains deferred under DB2-OD-027.

## PO-RW-02 — Membership and permissions

**Question** Which onboarding paths, roles and capabilities are permitted? DB2-OD-017 establishes organisation-level membership and permissions.

- Invitation-only limits unsolicited requests but creates manager workload.
- Requests plus invitations broaden access but require approval queues, expiration and abuse controls.

**Recommendation** Define invitation-only initially if operationally viable. Specify acceptance, expiry, revocation, suspension, permission changes, audit and last-owner safeguards. Do not grant access to pending invitations or requests. Role names and permissions require approval.

## PO-RW-03 — Discovery visibility

**Question** Which professional fields may authorised recruiters search and view, and how does application or withdrawal affect discovery?

- Minimal opt-in profile reduces exposure but limits search usefulness.
- Granular field consent provides control with greater interface and enforcement complexity.

**Recommendation** Start with a minimal opt-in professional profile, subject to Privacy review. Specify post-application and withdrawal behaviour, searchable fields, permitted purposes and audit. Opt-out must stop future discovery. Private CVs and contact details remain separately protected. Keep discovery disabled until approved.

## PO-RW-04 — Retention and legal access

**Question** What retention, deletion and legal-hold rules apply to applications, assessment evidence and audit records?

- A uniform schedule simplifies operations but may conflict with differing purposes.
- Record-specific schedules improve purpose limitation but require more controls and review.

**Recommendation** Request a record-specific schedule from Privacy/legal reviewers and have the Product Owner approve business rules. Define retention triggers, holds, access, deletion and exceptions. PO-PACK-01 revokes ordinary recruiter access after rejection; it establishes no retention period. Withdrawal and cancellation retain their separate access rules.

## PO-RW-05 — Notification delivery

**Question** Which channels and delivery guarantees apply to supported events?

- In-app only reduces dependencies but may delay awareness.
- Email or additional channels increase reach and introduce consent, retry, duplicate and delivery requirements.

**Recommendation** Confirm in-app event coverage first; defer external delivery until channels and guarantees are approved. Preserve FR-162 as Should Have. Define qualifying events, recipients, failure handling and preference precedence without suppressing required notifications.

## PO-RW-06 — Candidate comparison

**Question** Whether and how to permit candidate comparison and ranking, and for which authorised roles.

- Continued pause avoids premature ranking and fairness risks.
- A later controlled comparison requires survey analysis, fairness evaluation, privacy controls and explicit approval.

**Recommendation** Retain the PO-PACK-03 pause until recruiter and job-seeker research is assessed and policy is approved. Individual assessments remain available within approved access rules.

## Decision recording

For each item record decision-maker, date, selected option, conditions, evidence reference and outstanding Technical Lead, Security/Privacy and QA review. Until recorded, all six items remain open. These briefs authorise no schema changes or implementation of unresolved policy.
