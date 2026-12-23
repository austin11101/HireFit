# PostgreSQL 18 Round 2 — reviewer appointment and access record

## Appointment disposition

**Blocked — no named independent reviewer or demonstrated live access.** The existing engagement and Round 2 records identify static reviewers and a provisioning operator, but contain no accepted independent live appointment. The original reviewer nonresponse remains unexplained. No individual, independence declaration, access grant or agreed time has been supplied. Do not treat this record as an appointment or security verification.

| Owner | Required action | Current evidence |
|---|---|---|
| Security/Privacy lead | Assess named reviewer against criteria below and sign conflict assessment | Pending |
| Platform lead | Design and approve scoped access, revocation and logging; document access demonstration | Design below, not granted or demonstrated |
| Assurance owner | Obtain acceptance from qualified internal reviewer or initiate external engagement | No named candidate or external contact recorded |
| QA lead | Accept independent reproduction checklist and schedule after security release | Checklist prepared, no execution or acceptance |

## Reviewer eligibility and acceptance

Require hands-on Docker inspection, PostgreSQL roles and authentication, isolation and evidence-handling competence. The reviewer must not provision or configure the instance, own its implementation, or review their own work. Disclose reporting relationships, privileged access and other conflicts to the assurance owner; resolve or replace the reviewer before appointment. Record reviewer name, organisation, qualifications and evidence, conflicts and mitigations, independence declaration, scope acceptance and date. All fields remain pending. Static agent labels do not establish a named independent operator.

The assurance owner should first seek an internal candidate. If none qualifies, use the [engagement package](INDEPENDENT-ASSURANCE-ENGAGEMENT.md) to request an external reviewer, agreement on scope and secure evidence handling. No external engagement has been sent because no provider or contact is identified. Record acceptance and a mutually agreed verification window before scheduling execution.

## Temporary access design

Platform should use a dedicated isolated verification host or daemon containing only disposable resources. A raw Docker socket or unrestricted Docker group membership grants host-level control and is unsuitable on a shared host. Use a separately authenticated, audited inspection route restricted to the exact approved resource IDs and read-only metadata, with protected redaction of environment values. Do not expose generic exec, arbitrary SQL, container creation, mounts or host filesystem access. For database checks, separately authorize a local read-only identity/privilege inspection path bound to the verified disposable instance and fixed queries; never expose protected credentials or database routes. Provide a secure channel for synthetic credentials and provenance review. Platform must demonstrate the route and denied out-of-scope operations independently of provisioning before any live verification request. The reviewer must be able to inspect actual live state directly through that route.

Time-limit access to the agreed window, log identity, resource, action, timestamp and outcome without secrets, revoke at completion or abort, and retain revocation and denied-access evidence. Stop if isolation from production, development, recovery or forensic systems cannot be demonstrated. No access granted or tested in this assignment.

## Eight live checks and evidence

Use the unchanged [security procedure](SECURITY-VERIFICATION-PROCEDURE.md). The independent reviewer records their identity, UTC time, exact resource ID, redacted direct output, exit status and outcome for each check.

| Check | Required evidence | Status |
|---|---|---|
| Container identity | Exact disposable ID, name, image and state | Pending |
| Image digest | Pinned digest and matching image ID and PG metadata | Pending |
| Network and mounts | No external network, published ports, host access or unapproved mounts | Pending |
| Credential provenance | Protected review of synthetic inputs and absence of protected credentials | Pending |
| Database identity and freshness | Authorized local identity, version, socket and initial inventory | Pending |
| Effective privileges | Restricted role flags, memberships, grants and authentication evidence | Pending |
| Schema checksum | Reviewed SHA-256 matching the versioned artifact | Static comparison possible; live reviewer sign-off pending |
| Cleanup | Exact disposable ID removed and absence independently verified | Pending |

Stop on any missing or mismatched evidence. Cleanup is verified after the authorized run. No tests until pre-execution safeguards pass independently. Exclude protected databases, real data, migrations, schema changes and production approval.

## QA reproduction checklist

QA must use its own authorized execution context after security release. Record expected and actual results, commands, timestamps, exit codes and discrepancies. The [initial execution report](EXECUTION-REPORT.md) and [harness](run-tests.mjs) identify these cases.

| Case | Expected result |
|---|---|
| 1 Identity preflight | Exact disposable database and role, PostgreSQL 18 |
| 2 Synthetic fixture setup | Synthetic rows committed successfully |
| 3 Nullable CV and foreign ownership | Both null accepted; half-null and foreign ownership rejected |
| 4 Active uniqueness | Duplicate active application rejected in each of four states |
| 5 Rollback | No application or receipt survives rollback |
| 6 Assessment composite ownership | Mismatched candidate/CV and version rejected |
| 7 Receipt uniqueness and scoped lookup | Duplicate key rejected; other actor sees no receipt in simulated query |
| 8 Tenant query simulation | Current membership permits result; revocation removes it |
| 9 Worker claim and replay simulation | One conditional claim and completion; wrong token and replay rejected |
| 10 Concurrent unique insert | One committed row, conflicting insert rejected |
| 11 Row-lock timeout and release | Contender times out while lock held; succeeds after rollback |

Case 11 was added after the initial run. Record actual lock-wait evidence where needed; a timed delay alone does not prove blocking in case 10. These simulations do not verify application authorization, durable dispatch, CV eligibility or immutable history.

## Schedule and unresolved conditions

Verification window **unscheduled**. The assurance owner must obtain reviewer acceptance, Platform access evidence and Security independence assessment before requesting a new execution window. QA then confirms availability and independently reproduces the cases only after live security release. No findings are closed.
