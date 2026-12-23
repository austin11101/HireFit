# R4 Admin permission lifecycle

Design proposal for v0.3. PO-DEC-001 §2 governs. No grant or permission is activated.

## Catalogue and authority

Propose only `platform.health.read` (aggregate service health) and `platform.audit.read_redacted` (redacted platform event projection). Neither grants access to accounts, private CVs, profiles, assessments, organisation data, grant issuance or Super Admin functions. Each API checks the exact permission and current account status. The Product Owner must designate the independent grant authority, audit reviewer, maximum duration and approve the catalogue before activation. No default grantor exists in the inspected runtime.

The grantor is a separately authorised operator, never derived from a platform or organisation grant. Record its independent authority reference and validate it at each action. Reject grantor = recipient and any authority chain originating from the recipient or these grants. No automatic assignment at registration or login. Until authority can be verified, deny issuance, renewal and operator management.

## Transitions

Issue requires an active verified recipient, approved permission, reason, server time and expiry within the approved maximum. Lock actor and recipient in global order, recheck authority and reject overlapping effective intervals for that recipient/permission. An interval is [start, expiry), truncated by revocation. Renewal requires fresh independent approval, revokes the old grant and inserts the new one atomically. Revocation is idempotent and immediately removes future access. Suspension invalidates all protected access. No bearer token embeds durable permissions.

Recheck grants on every request and on protected writes inside the transaction. For sensitive reads acquire the same account locks while authorising and materialising the response. Revocation cannot recall data already returned. Invalidate server sessions on status change and revalidate capabilities on each request. Clear client private state on logout, expiry or denied revalidation and discard old responses.

Record grant request, success, denial, renewal, revocation and privileged reads with opaque correlation ID, actor, subject reference, action, outcome and time. See the audit design for rollback and failure handling.
