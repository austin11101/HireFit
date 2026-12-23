# HF-MVP-023 R4 Security and Privacy review

21 December 2026 · Codex Security/Privacy specialist · Static design review

Reviewed [v0.3](HF-MVP-023-R4-IMPLEMENTATION-PROPOSAL-v0.3.md), SHA-256 `55BD134D47AB5A484DA5C6205F277F16BD141F8A89A0423AD933B398579C7AE6`, and its linked lifecycle, physical and audit designs. Hash independently checked locally. **IN REVIEW — conditional design progress, material conditions outstanding.** No runtime security approval or legal certification.

## Findings

| R3 reference | Severity | Evidence and assessment | Required verification or decision |
| --- | --- | --- | --- |
| R3-SEC-01 | High | Admin lifecycle separates platform grants from operator authority, rejects self-grants and specifies half-open expiry. Trust-root designation and maximum duration remain absent. | Product Owner designate independent authority, permission catalogue and duration. Verify no circular authority, including independently revoked or expired operator authority. Deny issuance and renewal until established. |
| R3-SEC-02 | High | Candidate design binds ownership to authenticated account and unique FK, explicitly requires verified active onboarding. Demo identities cannot establish ownership. | Design addressed, awaiting independent implementation verification. Test foreign IDs, unverified/suspended accounts, concurrent onboarding and no email linking. |
| R3-SEC-03 | High | Recruiter lifecycle specifies scoped membership, last-owner protection and independent recovery. | Confirm role capability catalogue, recovery authority and status transitions. Test tenant substitution including files and notifications, last-owner suspension, transfer races and no implicit membership. |
| R3-SEC-04 | High | Shared locks and live status checks address stale sessions. | Await independent verification of concurrent suspension, permission revocation, logout and stale responses. Define operator status authority and session invalidation mechanism before enablement. |
| R3-SEC-05 | Medium | Audit design requires atomic success events, append-only privileges, redaction and separate durable denial sink. | Open. Privacy authority must define retention, legal hold and audit reviewer. Verify sink failure denies action, failure signal survives rollback, restricted role cannot alter records and no private payload leaks. |
| R3-SEC-06 | High | Proposal and lifecycle documents define operation checks and error semantics. | Verify a complete endpoint/resource/permission matrix including operator status, recovery, files, audit projection and all indirect paths. Keep unreviewed paths disabled. Test CSRF, forged selectors and direct API requests. |

## Cross-disciplinary challenge

The database design relies on a separately approved operator trust root. Its storage alone cannot establish independent approval. Operator authority creation and revocation must use an independently governed process and the same locking protocol as protected operations. Confirm the audit sink cannot be tampered with by the application and that an audit failure cannot result in a successful sensitive mutation. The application must recheck authority after locks and return no private information from denied requests. Already returned data cannot be recalled.

The candidate profile's current state must remain distinct from historical CV, application and assessment snapshots. Dependent routes remain disabled until ownership and immutable version mapping is reviewed. No platform grant or organisation membership confers general private candidate access.

## Disposition

All six findings require further evidence or explicit policy decisions. Design progress can be reviewed, but no finding is verified closed. Require independent security tests and designated reviewer sign-off before enabling routes. No database access, provisioning, migrations or Git mutation performed.
