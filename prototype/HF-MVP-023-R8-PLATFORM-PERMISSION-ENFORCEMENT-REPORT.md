# R8 platform permission enforcement report

PO-DEC-003 D2 conditionally approves both exact projections. Both remain disabled. No grants or activation authorized.

| Permission | Approved projection | Evidence and result |
| --- | --- | --- |
| platform.health.read | Aggregate service name, availability, observation time | R7 catalogue and decision record specify fields. No target enforcement verified. |
| platform.audit.read_redacted | Platform security opaque event reference, action, time, outcome | R7 specifies restricted projection. Current reviewer designation and source filtering require verification. |

Require exact permission and purpose, current active account and session generation, verified dual-approved grant, server-time exclusive expiry and live revocation check on every direct or indirect read. Audit permitted reads and denials with minimized references. Deny raw logs, tenant events, candidate data, CVs, assessments, wildcards and mutations.

Static source review of backend/app/Services/AccountWorkspacePolicy.php finds workspace permissions denied by default. This does not implement either platform projection. backend/routes/api.php and the R6 proposal must not be treated as proof of live enforcement. No endpoint or database test was executed for these controls.

Required evidence after separate authorization includes field allowlist and source filtering tests, designated reviewer eligibility and revocation, wrong purpose and stale session denial, exact expiry, direct raw and cross-tenant access denial, and independent audit durability verification. No permission is activated.
