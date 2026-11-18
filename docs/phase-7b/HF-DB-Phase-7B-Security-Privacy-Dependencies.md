# HireFit — Phase 7B Security and Privacy Dependencies

> **Review-package update — 17 November 2026:** This report is a preparation package, not a completed independent review. The Technical Lead's Phase 7B documentation-scope validation was verbally approved on 17 November; no separate written approval record exists. Security/Privacy remains **Pending**. The package now applies to the current approved SRS/User Stories and the proposed Phase 8B system-design set; older Phase 5C wording is historical where superseded by the SRS.

**Status:** Independent Security/Privacy review pending. No security/privacy approval is inferred from Phase 6 Technical Lead approval.

| Reconciliation | Review subject | Specification references | Required review questions (not decisions) | Status |
|---|---|---|---|---|
| R-02 | Withdrawal access consequences | DB1 §28.1/.4; DB2 §33.1/.5; DB3 §22.2; API §30.4; ARCH §25.3 | Does ordinary access revoke across reads, links, caches and jobs? Which restricted retention purpose/roles are permitted? What audit evidence is required? | Pending |
| R-03 | Cancellation access and audit | DB1 §28.1/.4; DB2 §33.1/.5; DB3 §22.2; API §30.4; ARCH §25.3 | Confirm access consequences for cancelled applications, audit and any restricted retention. PO clarification only if intended behavior cannot be derived. | Pending |
| R-05 | Persistent draft privacy | DB1 §28.2; DB2 §33.2; API §30.2; ARCH §25.1; DB4 §18 | Candidate-only access, support/break-glass, expiry/deletion, backups, logs, export and RLS. | Pending |
| R-11 | Candidate challenge records | DB1 §28.4; DB2 §33.4; API §30.3; ARCH §25.2 | Candidate-safe disclosure, reviewer access, confidential deliberations, internal security/investigation signals, challenge content/retention and notifications. | Pending |
| R-14 | Revocation and restricted retained access | DB1 §28.4; DB2 §33.5; DB3 §22.2; API §30.4; ARCH §25.3 | Existing issued download links, caches/temp files, delayed/queued workers, authorization recheck, audit, permitted restricted access and purpose. | Pending |
| R-15 | Candidate assessment projection | DB1 §28.4; DB2 §33.4; API §§12,15,30.3; ARCH §25.2 | Validate field allowlist, source context, post-withdrawal access, candidate/recruiter serializer separation and disclosure explanations. | Pending |
| R-16 | RLS, roles and tenant isolation | DB2 §§21,28,33.5; DB3 §§9,15–16,22.2; DB4 §18; API §24; ARCH §25.3 | Trusted context and arbitrary SQL threat, role inheritance, owner/BYPASSRLS, connection pooling, service authorization, least privilege, tests and audit. | Pending; no runtime controls verified |
| R-21 | Retention/deletion/anonymization/legal hold | DB1 §§18,28.4; DB2 §§17,22,33.5; DB3 §§10,13,22; DB4 §§7,18; API §16; ARCH §§10,25.3 | Retention purposes/durations, account closure, restricted records, backup deletion, legal hold, downstream files/jobs and audit retention. No legal conclusion made. | Pending |
| R-08/R-12 | Deferred sharing and shared JD | DB1 §28.4; DB2 §§14,33.5; API §30.4; ARCH §25.3 | Separate application access from grants; before shared JD, validate scope, recipient, purpose, expiry, revocation and read-time authorization. | Pending before any future enablement |
| R-06/R-19 | Project evidence and eligibility | DB1 §§9.2,9.5,28.3; DB2 §§7.6,33.3 | Evidence minimization/ownership/CV-version boundaries; missing data must not be treated as no experience; assess fairness/disclosure of eligibility rules. | Pending as applicable |

## Review boundary

These are independent review dependencies, not approved controls. Technical Lead review completed at Phase 6 scope does not approve the revised RLS/access design, validate a running role, or substitute for Security/Privacy review. No retention period, legal basis, privileged-access exception or disclosure allowlist is approved by Phase 7B.

## Independent reviewer handoff scope

Review the [current requirements baseline](../SoftwareRequirementsSpecification.md) and [acceptance criteria](../User%20StoriesandAcceptanceCriteria.md), the [security and tenant-isolation proposal](../system-design/SECURITY-AND-TENANT-ISOLATION-DESIGN.md), [CV-processing proposal](../system-design/CV-PROCESSING-DESIGN.md), [deployment proposal](../system-design/DEPLOYMENT-ARCHITECTURE.md), [assessment design](../system-design/MATCHING-AND-ASSESSMENT-ENGINE-DESIGN.md), [system context](../system-design/SYSTEM-CONTEXT.md), and [Phase 8B diagram index](../system-design/DIAGRAM-INDEX.md). Confirm that the reviewer has authority/competence for independent Security/Privacy review and record their name, scope, findings, date and status in the review evidence; none is supplied or inferred here.

| Review area | Reviewer questions to complete | Status |
|---|---|---|
| Authentication / administration | Authentication and recovery; MFA policy; privileged support/break-glass; platform-admin limits; audit. | Pending independent review |
| Tenant isolation and access | Organization membership/permission boundaries; candidate discovery; post-rejection assessment access (PO decision pending); withdrawal/cancellation revocation; issued links, caches and queued work; RLS/runtime trust boundary. | Pending independent review and PO policy where noted |
| CVs, projects and documents | Data minimization; file quarantine/scanning; private storage; download authorization; evidence provenance; external parser/AI disclosure and retention. | Pending independent review |
| Assessment, challenge and sharing | Candidate/recruiter projection; own-summary access; challenge data; report exports; external sharing; fairness and sensitive inference. | Pending independent review and PO policies where noted |
| Retention, deletion and audit | Account closure, retention purposes/durations, legal hold, backup expiry, anonymization, audit retention and downstream jobs. | Pending independent review and PO policy/legal input |
| Notifications and operations | Sensitive content in email/in-app notices; delivery retries; service provider and incident ownership; logs/telemetry. | Pending independent review and PO/operations decisions |

No approval, compliance determination, live-control verification or legal conclusion is made by this handoff package.
