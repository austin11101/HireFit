# R9 Security and Privacy review

**IN REVIEW.** Static source challenge of the existing prototype and R9 changes. No database or live environment accessed.

- AccountWorkspacePolicy denies workspace access and returns no roles. DemoIdentity gates demo routes to enabled local/testing environments. These routes still use demo actors and cannot establish authenticated candidate ownership or production tenant isolation.
- ApplicationAccess checks recruiter role, permission, organisation and reviewable state. Its original state list is preserved. Final rejection and withdrawal have distinct approved restrictions. The separate declined state needs policy traceability before any additional access restriction is inferred. Candidate assessment queries bind CV versions to the demo candidate ID. Review actual membership, authenticated ownership and concurrent lifecycle enforcement under separately authorized isolated tests.
- SessionAuthController regenerates login sessions and invalidates logout sessions. The R9 locked profile update rechecks email verification. AuthenticateSession is configured. Suspension generation and grant revocation require separate target controls and evidence.
- AccountProfile now aborts pending requests on unmount or identity change. Client cancellation prevents stale UI updates and cannot undo a server write already received.
- RecruiterDisclosure projects selected fields, including reference strings. Their content and provenance require review before treating the projection as safe for real data. Audit lines cannot establish durable audit storage.
- Both platform read permissions remain disabled. No grant, designation, expiry, purpose or projection enforcement is demonstrated for live platform routes. Recovery and disposal remain disabled.

Require authorized direct-route denial, cross-account and cross-tenant tests, stale-session and grant-boundary tests, audit sink failure and historical snapshot preservation evidence. No production approval or finding closure follows from this review.
