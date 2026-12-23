# R9 proposed target metadata authorization

**REQUEST ONLY — NOT AUTHORIZED.** Target owner must identify the exact isolated target and approve access before any connection. No target identity is currently verified. Prefer independently supplied sanitized metadata if available.

## Proposed scope

Read-only metadata for the named target's users, sessions, candidate profiles, organisations, roles, memberships, permission catalogue, grants, approvals, recovery, ownership events, receipts, audit and application/CV/assessment reference structures. Include proposed object names to identify collisions. Inspect only schema names, column types/nullability, primary/foreign/unique keys, indexes, check constraints and effective metadata visibility. No row contents or credentials.

After approval, an independently verified read-only operator would confirm the target identity against the approved environment identifier and use the database catalog metadata interface or an owner-provided sanitized schema export to inventory these objects. Compare matching key types, composite tenant references, unique ownership, status and session fields and historical reference constraints against R6 physical design. Record redacted object-level differences and reviewer evidence. Stop on identity mismatch, unexpected privileges or exposure of protected data.

## Safeguards and outputs

Target owner and Security must establish isolated access, scoped metadata-only credentials, network restrictions and audit evidence. No production, recovery or forensic access is requested. Any existing development target requires explicit owner approval of that exact scope. No table data, real candidate information, SQL execution scripts, DDL, migration, backfill, grants, provisioning or write access are requested. No synthetic data is needed for metadata inspection. Backup and recovery ownership must be confirmed by the target owner before access, without creating or restoring backups. Revoke temporary access after review.

Deliver a sanitized key/constraint inventory, collision list, unverified assumptions and independent Database Architect review. Runtime concurrency and application authorization require a separate isolated synthetic verification authorization. No physical design or implementation approval follows from this request.
