# R8 audit retention technical review

PO-DEC-003 D4 approves the R7 framework, including event classification, purpose, minimisation, access, triggers, holds and backup reconciliation. See the [R7 schedule](HF-MVP-023-R7-AUDIT-RETENTION-DECISION-PACK.md) for all nine event classes.

No numerical periods, automated deletion, disposal authority or legal certification are approved. Keep disposal disabled. Preserve necessary grant and ownership history after revocation. Use minimized opaque references and restrict redacted readers. Commit successful audit with mutations and use a separately durable denial sink after rollback. Deny on audit failure and alert independently.

Privacy must assess necessity and minimisation per purpose. Qualified legal input must address applicable obligations, holds and disposal constraints. Product Owner must decide periods and triggers, reader and hold/release authority, and disposal authority. Platform must evidence backup expiry, restore reconciliation against holds and disposal records, restricted access, append-only protection and alert delivery. Restored data must remain inaccessible until reconciliation succeeds.

This is static design review. No retention enforcement, deletion, restore or live audit test was performed.
