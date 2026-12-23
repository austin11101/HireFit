# R5 audit retention options

**Decision update —** [PO-DEC-002](HF-MVP-023-PO-DEC-002-RECORD.md) approves purpose-based retention direction. Durations, automated disposal and legal certification remain unapproved. Options below are historical.

No retention period or legal conclusion is approved here. Security and Privacy must review a purpose-specific schedule with the Product Owner and qualified legal authority where required.

Option A: one bounded retention period for minimized security and access events. Simpler administration, but may retain low-risk data longer than needed or truncate investigations. Option B: separate purpose-based periods for privileged actions, denials and operational events. Better minimization and investigation flexibility, with more classification and deletion complexity. Recommend B with approved periods, documented purpose and periodic review.

Record opaque actor and subject references, action, outcome, time, scope and correlation ID. Exclude credentials, tokens and private payloads. Revocation removes access immediately while preserving necessary audit history. Restrict redacted reads to independently authorized reviewers. Application roles cannot alter or delete events.

Define legal-hold authority, review and release before deletion. Deletion jobs must respect holds and record disposal evidence. Backup expiry and restoration must reapply deletion and hold rules. Isolate backups and restrict access. No indefinite retention by default.

Proposed decision wording — I approve [event classes, purposes, retention periods, review cadence, access authority and hold/deletion process], subject to Privacy and legal review. Until then, no production retention policy or automated disposal is authorized.
