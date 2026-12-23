# Outstanding recruiter API requirements

This is a proposal for separate design review. No schema, migration or production contract is authorised here. Existing demo tables and capabilities remain illustrative.

| Capability | Proposed contract | Data / controls required | Dependency |
|---|---|---|---|
| Membership requests and invitations | Scoped request, invite, accept/decline, approve/reject, suspend/revoke and permission-change commands | Organisation membership and invitation lifecycle, expiry, actor/time, permission checks on every request, last-owner safeguards | PO-RW-01/02; TL and Security/Privacy |
| Organisation onboarding | Creation and recovery requests with explicit authorisation | Initial ownership, recovery and lifecycle evidence, no implicit creator privileges | PO-RW-01 |
| Candidate discovery | Opt-in-only search with pagination and supported professional filters | Approved field projection, purpose and organisation permissions, consent and access audit; no private documents | PO-RW-03 and Privacy |
| Original CV access | Authorised application-scoped download after current access recheck | Secure storage, scanning, short-lived access, revocation, audit, retention and no public object URLs | Security/Privacy and TL |
| Extraction processing | Versioned request/status/retry with idempotency | Source description, processing state, methodology and review provenance; confirmed requirements remain separate | TL contract and data review |
| Notification delivery | Scoped inbox and approved delivery adapters with idempotent events | Recipient, read state, failure/retry and channel policy; FR-162 remains Should Have | PO-RW-05 |
| Audit and reporting | Scoped paginated audit search and restricted access to audit purposes | Actor/time/action, minimal metadata, retention, no assessment payloads; failure reporting | Security/Privacy, TL |
| Assessment processing | Versioned status and failure reporting | Pinned CV, vacancy and methodology versions, immutable result and evidence provenance | TL and QA |
| Interviews and communication | Future reviewed contracts | Privacy, scheduling/feedback or communication consent and retention | Future scope and PO approval |

Use the working specifications and mapping register to identify approved entities before proposing physical changes. Any missing persistence requires a separately justified design and approval.
