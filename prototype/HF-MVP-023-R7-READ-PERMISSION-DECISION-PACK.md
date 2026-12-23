# R7 individual read-permission decision pack

PO-DEC-002 D3 permits individually approved read scopes only. Both entries below are proposed and disabled. Recommendations are not approvals.

## PO-DEC-003 update

[PO-DEC-003](HF-MVP-023-PO-DEC-003-RECORD.md) D2 conditionally approves both exact R7 projections on 21 December 2026. Both remain disabled pending separate implementation authorization, verified server enforcement, independent review and QA evidence. The historical recommendation and decision fields below preserve the R7 review record. No wildcard, raw log, tenant event, private candidate, CV, assessment or mutation access is approved.

| Identifier | Recommendation and justification | Exact proposed scope and fields | Risk and rejection consequence |
| --- | --- | --- | --- |
| platform.health.read | Approve conditionally for minimal service availability monitoring | Active verified account with current dual-approved explicit grant, platform-wide aggregate health only. Service name, availability, observation time. Operational classification, no tenant membership implied. | Infrastructure information disclosure. Reject and use separately authorized operational monitoring. |
| platform.audit.read_redacted | Approve conditionally for designated investigation of platform security events | Active designated audit reviewer with separate purpose-bound dual-approved grant. Platform security projection only, opaque event reference, action, time, outcome. Restricted security metadata, no tenant membership implied. | Correlation and sensitive event inference. Reject and keep audit review unavailable through this interface. |

Both require current session generation, live grant, exact scope, exclusive expiry and revocation check on every request. Deny raw logs, tenant events, private profiles, CVs, assessment data, mutations and wildcard access. Record minimized audit for reads and denials. No role inheritance or implicit Super Admin. PO-PACK-08/09 restrictions remain in force.

## Specialist challenge

Technical and database design review finds exact projection and grant scope can be enforced through server-side permission matching and resource filtering. Database references alone cannot enforce live authority or redaction. Target schema and endpoint enforcement remain unverified. Security review identifies metadata inference and raw-data bypass risks. Require field allowlists, designated readers, direct-route denial and independent read auditing before activation.

QA cases P01–P04 in the R6 matrix cover shared checks. Add positive audit projection and negative raw-event/tenant-event tests, health field exclusion tests, wrong-purpose grants, revoked and expired grants and stale sessions. All remain unexecuted. Independent reviewer must confirm each scope and field projection before authorization. Neither entry grants administrative mutations or private access.

## Product Owner decision fields

| Identifier | Decision approve/reject | Conditions | Authority and date |
| --- | --- | --- | --- |
| platform.health.read | Pending | Pending | Pending |
| platform.audit.read_redacted | Pending | Pending | Pending |

Current decision fields under PO-DEC-003 D2 supersede the pending fields above.

The [R8 enforcement report](HF-MVP-023-R8-PLATFORM-PERMISSION-ENFORCEMENT-REPORT.md) records the verification limits. Both projections remain disabled.

| Identifier | Decision | Activation |
| --- | --- | --- |
| platform.health.read | Conditionally approved, 21 December 2026 | Disabled pending separately authorized implementation, enforcement, independent review and QA |
| platform.audit.read_redacted | Conditionally approved, 21 December 2026 | Disabled pending separately authorized implementation, enforcement, independent review and QA |

Approval of policy direction alone does not activate a permission. Activation requires separate implementation authorization and verified safeguards.

## Individual review evidence

| Identifier | Technical Lead and Database Architect challenge | Security/Privacy challenge | QA evidence required |
| --- | --- | --- | --- |
| platform.health.read | Match exact permission and purpose against live grant. Source must expose aggregate service health without joining tenant or personal records. A catalogue FK alone cannot enforce projection. | Approve only the three allowlisted fields. Reject raw diagnostics and tenant metrics. Recheck revocation and expiry. | R7-P04 positive, R7-P02 and R7-P05 negative, wrong-purpose and stale-session denial |
| platform.audit.read_redacted | Filter platform security events before projection. Require separately verified current reviewer designation bound to purpose. Designation storage and source separation need target review. | Opaque references and actions can permit inference. Exclude tenant events, private payloads and raw evidence. Independently audit each read. | R7-P01 positive, R7-P02, R7-P03 and R7-P05 negative, unauthorized direct route and raw event denial |

These are static design challenges. The Database Architect's target-schema review records enforcement limits. The Independent Review records unresolved evidence. No runtime enforcement or individual permission approval has been established.
