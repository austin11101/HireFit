# HF-MVP-023 Independent security review

## Scope and disposition

Static review of AccountWorkspacePolicy, SessionAuthController, auth web routes, DemoIdentity, mvpAccess and MvpAccountAccess. No database, browser or test execution. No formal approval.

## Findings

- AccountWorkspacePolicy returns no workspace roles and denies permitsWorkspace unconditionally. SessionAuthController returns this policy identity without accepting a role claim. The frontend selector filters server roles and currently receives an empty list. Editing frontend state cannot grant access to a server endpoint.
- Registration accepts candidate only, but creates an account without granting workspace entitlement. A user cannot obtain recruiter or administrator access through this endpoint. Email verification alone confers no workspace access.
- DemoIdentity remains a separate bearer path enabled only in local/testing with its flag set. Seeded tokens can impersonate demo actors in those environments. Keep real records and public deployments isolated from demo routes and credentials.
- Login regenerates the session and logout invalidates it. Profile updates derive the user from the authenticated session, lock the account and compare a revision. Verification requires a signed link and matching authenticated account. The auth routes use throttling on login, registration and recovery.
- The password reset path rotates the remember token. Existing authenticated sessions may survive password reset depending on session configuration and middleware. Verify session invalidation and stolen-session behaviour in an isolated runtime. Review CSRF enforcement, secure cookies and session storage for deployment.
- The workspace policy has no provisioned entitlement source. Before enabling any workspace, add a server-side permission check at each protected workspace endpoint and verify account and organisation status. Never trust selectedRole or frontend state. Test direct requests with forged roles, unverified accounts and stale sessions.
- The auth controller exposes profileRevision as an HMAC using the application key. Require a valid secret application key in deployment and verify concurrent update handling. Avoid logging credentials, tokens or reset links.

## Evidence limits

The frontend requests mvp-access with GET because no body is passed. The route is GET. The role selector remains unavailable with the current server response. Runtime CSRF, session configuration, rate limits and authorization of future workspace routes require independent verification. This review grants no provisioning or production authorization.
