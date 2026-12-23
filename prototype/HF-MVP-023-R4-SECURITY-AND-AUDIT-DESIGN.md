# R4 security and audit design

Proposed controls, pending independent review. No legal or POPIA certification is claimed.

## Authorisation boundary

Laravel authenticated identity, CSRF on mutations, live active/verified status, exact operation permission and resource ownership are mandatory. A role selector supplies navigation only. Return 401 for missing authentication, 403 for forbidden operations, 404 for inaccessible resource identities, 409 for stale or conflicting state and 422 for validation. Private responses use no-store. Check every direct API, download and notification target. No private access from platform permissions.

Mutation transactions lock all involved user rows in ascending canonical key order, then organisation rows in ascending key order, then child rows. Recheck authority after locks. Sensitive reads use the same locks while materialising protected data. Revocation and suspension use the same protocol. A request authorised before the revocation commits may already have returned data. Retry deadlocks only with bounded retries and the same idempotency key.

## Audit

Successful security mutations and their audit records commit together. Failure to append the audit record aborts the mutation. Denials are written after rollback to a restricted durable audit sink using a correlation ID, with no sensitive request payload. If denial logging fails, deny the action, alert operations and retain a redacted failure signal through an independently monitored channel. No success response on audit failure. The sink and failure channel require implementation and independent verification.

Allowlist actor and subject opaque references, action, scope, outcome, timestamp, reason reference and correlation ID. No credentials, tokens, CV text, assessment content or private profile fields. Application role may append only and cannot update or delete audit records. Restrict redacted audit reads to explicit platform permission. Separate retention and legal hold authority, audit access reviewer and retention duration remain Product Owner/Privacy decisions. Revoking a user or membership preserves audit history through restrictive references and controlled deactivation.

Correlate request and event without exposing private payloads. Require independent review of audit privileges, retention, tamper monitoring, failure alerts and denied-event durability before enabling privileged operations.
