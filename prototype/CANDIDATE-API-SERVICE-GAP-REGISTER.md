# Candidate API and service gap register

Existing paths refer to `/api/v1` prototype routes. Working HF-API-001 paths are specification references, not deployed endpoints. Responsibilities below are proposals. No new contract is approved. Rows may describe client actions, internal services or workers. Only explicitly listed existing HTTP routes are endpoints. Reference-only rows delegate to the owning operation. Acceptance evidence is planned in the [test strategy](CANDIDATE-GRANULAR-TEST-STRATEGY.md).

## Interpretation and contract gates

Each row names existing evidence, responsibility gap, permission and dependency. The permission column also labels the operation class after the permission. The catalogue defines inputs and outputs, the responsibility matrix assigns layers, and the test strategy identifies acceptance evidence. HF-API-001 §§4–6, 9–12 and 30 supplies working contract context. Only the prototype route inventory establishes deployed routes.

| Operation class | Actor and resource | Contract / failure boundary | Gate and acceptance |
|---|---|---|---|
| Local UI | Candidate, local form or selection | No HTTP operation until submission; preserve edits on validation failure | QA verifies no unintended request |
| Protected read | Candidate-owned resource or authorised organisation application | Resolve actor server-side; deny foreign or revoked access without returning private fields | Security/Privacy and QA verify isolation |
| Mutation | Owner or authorised recruiter, current resource version | Validate input and current permissions; distinguish validation, conflict and unavailable service. Preserve historical snapshots | TL reviews concurrency and contract; QA checks persisted effects |
| Worker | Restricted service identity, version-bound processing attempt | Recheck authority and immutable source; retry transient failures without duplicate writes | Operations, TL and Security review recovery |
| Future policy | No live invitation, discovery or comparative ranking endpoint | No access or persistence created | PO decision and independent reviews before scope changes |

C03-28 delegates application association to C09-13. C03-29 delegates eligibility and pinning to C11-01/03. C09-13 preserves the submitted selection and later association separately. Synthetic attachment is evidence of a limited action, not an upload or approved contract.

## CWF-01 — Identity

Contract reference — HF-API-001 identity section; FR-001–005. Gate — PO-PACK-14; Security.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C01-01 Open registration | no real route | serve public entry without account data | signed-in guest route | PO-PACK-14; Security · Contract or service gap |
| C01-02 Submit registration | no registration endpoint | validate and initiate account creation | public, rate limited | PO-PACK-14; Security · Contract or service gap |
| C01-03 Validate registration | absent | validate format and password policy | server validation | PO-PACK-14; Security · Contract or service gap |
| C01-04 Handle duplicate account | absent | avoid duplicate and account enumeration | public rate limit | PO-PACK-14; Security · Contract or service gap |
| C01-05 Create account | absent | create identity under approved policy | server controlled | PO-PACK-14; Security · Contract or service gap |
| C01-06 Verify email | absent | validate time-bound proof | token bound to account | PO-PACK-14; Security · Contract or service gap |
| C01-07 Resend verification | absent | limit and issue fresh proof under policy | rate limited | PO-PACK-14; Security · Contract or service gap |
| C01-08 Login | demo token only | verify credentials and account eligibility | server authentication | PO-PACK-14; Security · Contract or service gap |
| C01-09 Reject invalid credentials | demo 401 only | deny session and throttle | no account enumeration | PO-PACK-14; Security · Contract or service gap |
| C01-10 Create session | demo token lookup | issue revocable session | server establishes identity | PO-PACK-14; Security · Contract or service gap |
| C01-11 Expire session | absent | deny protected requests | server checks expiry | PO-PACK-14; Security · Contract or service gap |
| C01-12 Logout | absent | revoke session | current session ownership | PO-PACK-14; Security · Contract or service gap |
| C01-13 Request recovery | absent | issue recovery only under policy | rate limited | PO-PACK-14; Security · Contract or service gap |
| C01-14 Validate recovery token | absent | check proof and expiry | single account proof | PO-PACK-14; Security · Contract or service gap |
| C01-15 Reset password | absent | validate and consume proof; revoke sessions per policy | single-use proof | PO-PACK-14; Security · Contract or service gap |
| C01-16 Throttle abuse | absent | enforce limits on sensitive actions | server enforced | PO-PACK-14; Security · Contract or service gap |
| C01-17 Notify account event | account events absent | resolve owner and record safe event | owner only | PO-PACK-14; Security · Contract or service gap |

## CWF-02 — Profile

Contract reference — HF-API-001 /candidate/profile; /profile. Gate — CWF-04, CWF-13; PO-PACK-04.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C02-01 Initialise profile | demo name only | resolve or initialise own profile | owner only | CWF-04, CWF-13; PO-PACK-04 · Contract or service gap |
| C02-02 Retrieve profile | workspace name | return permitted own fields | owner only | CWF-04, CWF-13; PO-PACK-04 · Contract or service gap |
| C02-03 Edit personal details | absent | validate permitted fields | owner only | CWF-04, CWF-13; PO-PACK-04 · Contract or service gap |
| C02-04 Edit headline | absent | validate length and text | owner only | CWF-04, CWF-13; PO-PACK-04 · Contract or service gap |
| C02-05 Edit summary | absent | validate text | owner only | CWF-04, CWF-13; PO-PACK-04 · Contract or service gap |
| C02-06 Reference to C04-01 | see C04-01 | No separate endpoint or service; delegate to C04-01 | same owner policy | C04-01 · Reference only |
| C02-07 Reference to C04-02 | see C04-02 | No separate endpoint or service; delegate to C04-02 | same owner policy | C04-02 · Reference only |
| C02-08 Reference to C04-02 | see C04-02 | No separate endpoint or service; delegate to C04-02 | same owner policy | C04-02 · Reference only |
| C02-09 Reference to C04-04 | see C04-04 | No separate endpoint or service; delegate to C04-04 | same owner policy | C04-04 · Reference only |
| C02-10 Reference to C04-05 | see C04-05 | No separate endpoint or service; delegate to C04-05 | same owner policy | C04-05 · Reference only |
| C02-11 Reference to C04-03 | see C04-03 | No separate endpoint or service; delegate to C04-03 | same owner policy | C04-03 · Reference only |
| C02-12 Reference to C04-06 | see C04-06 | No separate endpoint or service; delegate to C04-06 | same owner policy | C04-06 · Reference only |
| C02-13 Validate profile | absent | validate server-side | owner only | CWF-04, CWF-13; PO-PACK-04 · Contract or service gap |
| C02-14 Save profile | absent | persist current state without altering snapshots | owner only | CWF-04, CWF-13; PO-PACK-04 · Contract or service gap |
| C02-15 Show completeness | absent | derive display without application gate | owner only | CWF-04, CWF-13; PO-PACK-04 · Contract or service gap |
| C02-16 Control visibility | discovery-consent | apply separate consent policy | owner only | CWF-04, CWF-13; PO-PACK-04 · Contract or service gap |
| C02-17 Handle concurrent edits | absent | detect conflict or safely merge under reviewed design | owner only | CWF-04, CWF-13; PO-PACK-04 · Contract or service gap |

## CWF-03 — CV lifecycle

Contract reference — HF-API-001 /cvs and version/processing/download areas. Gate — PO-PACK-02; SD-10; Security/Privacy.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C03-01 Open CV library | workspace metadata | list owned versions | owner only | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-02 Select file | absent | no server action yet | local only | PO-PACK-02; SD-10; Security/Privacy · Local UI |
| C03-03 Check extension | absent | server independently checks contents | client advisory | PO-PACK-02; SD-10; Security/Privacy · Local UI |
| C03-04 Check size | absent | server enforces configured limit | client advisory | PO-PACK-02; SD-10; Security/Privacy · Local UI |
| C03-05 Preview selection | absent | no persistence | local only | PO-PACK-02; SD-10; Security/Privacy · Local UI |
| C03-06 Confirm upload | synthetic attach only | authenticate, validate and receive securely | owner only | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-07 Validate contents | absent | check content, MIME, size and document integrity | server authoritative | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-08 Deduplicate upload | absent | apply reviewed idempotency policy | owner only | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-09 Store temporary file | absent | private quarantine and ownership binding | restricted storage | PO-PACK-02; SD-10; Security/Privacy · Internal processing |
| C03-10 Check integrity | absent | verify checksum and ownership | service only | PO-PACK-02; SD-10; Security/Privacy · Internal processing |
| C03-11 Scan file | absent | scan before parsing | scanner scoped | PO-PACK-02; SD-10; Security/Privacy · Internal processing |
| C03-12 Release for parsing | absent | dispatch only clean immutable file reference | service only | PO-PACK-02; SD-10; Security/Privacy · Internal processing |
| C03-13 Dispatch extraction | absent | queue idempotent job after durable acceptance | service only | PO-PACK-02; SD-10; Security/Privacy · Internal processing |
| C03-14 Extract document | absent | parse supported clean content | worker checks ownership | PO-PACK-02; SD-10; Security/Privacy · Internal processing |
| C03-15 Map extracted fields | absent | map source-backed structured data | owner projection | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-16 Persist extraction | absent | persist source and version without overwriting reviewed data | owner/version check | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-17 Review extracted data | absent | return owner-scoped extraction | owner only | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-18 Reference to C04-02 | see C04-02 | No separate endpoint or service; delegate to C04-02 | same owner policy | C04-02 · Reference only |
| C03-19 Reference to C04-03 | see C04-03 | No separate endpoint or service; delegate to C04-03 | same owner policy | C04-03 · Reference only |
| C03-20 Reference to C04-04 | see C04-04 | No separate endpoint or service; delegate to C04-04 | same owner policy | C04-04 · Reference only |
| C03-21 Reference to C04-13 | see C04-13 | No separate endpoint or service; delegate to C04-13 | same owner policy | C04-13 · Reference only |
| C03-22 Confirm review | absent | validate and persist reviewed structure | owner only | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-23 Determine validation | demo validated flag | evaluate explicit integrity and review criteria | server authoritative | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-24 List versions | workspace cvVersions | order owned versions | owner only | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-25 Select current version | absent | validate selection without changing history | owner only | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-26 Replace CV | synthetic attach | create distinct version; preserve prior references | owner only | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-27 Retrieve historical version | workspace metadata | return permitted version metadata | owner only | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-28 Associate with application | DemoController::attach synthetic only | Record explicit later CV association; preserve original submission and prior assessments | candidate owner, active application | PO-PACK-02; SD-02; QA · Application command |
| C03-29 Reference to C11-03 | see C11-03 | No separate endpoint or service; delegate to C11-03 | same owner policy | C11-03 · Reference only |
| C03-30 Download CV | absent | reauthorize delivery and audit | owner or explicit application permission | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-31 Reprocess failed CV | absent | recheck owner, scan and retry limits | owner only | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-32 Handle concurrent uploads | demo version lock | allocate distinct versions transactionally | owner only | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-33 Handle access loss | absent | stop disclosure and reevaluate job authority | current account policy | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |
| C03-34 Delete CV | absent | respect references and retention | owner and retention policy | PO-PACK-02; SD-10; Security/Privacy · Contract or service gap |

## CWF-04 — Professional evidence

Contract reference — HF-API-001 candidate profile and extracted-data areas. Gate — DB2-OD-019/030/031.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C04-01 Add employment | absent | validate dates and source | owner | DB2-OD-019/030/031 · Contract or service gap |
| C04-02 Correct employment | absent | update current view only | owner | DB2-OD-019/030/031 · Contract or service gap |
| C04-03 Add skill | absent | validate taxonomy/source | owner | DB2-OD-019/030/031 · Contract or service gap |
| C04-04 Add qualification | absent | validate structured fields | owner | DB2-OD-019/030/031 · Contract or service gap |
| C04-05 Add certification | absent | validate details | owner | DB2-OD-019/030/031 · Contract or service gap |
| C04-06 Add project | absent | preserve nullable name/description | owner | DB2-OD-019/030/031 · Contract or service gap |
| C04-07 Add multiple evidence | demo references | preserve multiple records | owner and CV match | DB2-OD-019/030/031 · Contract or service gap |
| C04-08 Link CV source | absent | verify candidate/version equality | owner | DB2-OD-019/030/031 · Contract or service gap |
| C04-09 Validate evidence | absent | validate completeness per use | owner | DB2-OD-019/030/031 · Contract or service gap |
| C04-10 Reference to C11-02 | see C11-02 | No separate endpoint or service; delegate to C11-02 | same owner policy | C11-02 · Reference only |
| C04-11 Reference to C11-02 | see C11-02 | No separate endpoint or service; delegate to C11-02 | same owner policy | C11-02 · Reference only |
| C04-12 Reference to C11-02 | see C11-02 | No separate endpoint or service; delegate to C11-02 | same owner policy | C11-02 · Reference only |
| C04-13 Correct evidence | absent | change future profile without rewriting past results | owner | DB2-OD-019/030/031 · Contract or service gap |

## CWF-05 — Personal job descriptions

Contract reference — HF-API-001 job description and /assessments areas. Gate — DB2-OD-020; SD-07.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C05-01 Add description | absent | preserve owned original | owner | DB2-OD-020; SD-07 · Contract or service gap |
| C05-02 Edit description | absent | version changes without overwriting originals | owner | DB2-OD-020; SD-07 · Contract or service gap |
| C05-03 Preserve source | absent | retain source reference | owner | DB2-OD-020; SD-07 · Contract or service gap |
| C05-04 Reference to C06-03 | see C06-03 | No separate endpoint or service; delegate to C06-03 | same owner policy | C06-03 · Reference only |
| C05-05 Reference to C06-07 | see C06-07 | No separate endpoint or service; delegate to C06-07 | same owner policy | C06-07 · Reference only |
| C05-06 Reference to C06-08 | see C06-08 | No separate endpoint or service; delegate to C06-08 | same owner policy | C06-08 · Reference only |
| C05-07 Reference to C06-09 | see C06-09 | No separate endpoint or service; delegate to C06-09 | same owner policy | C06-09 · Reference only |
| C05-08 List descriptions | absent | return owned and authorised items | owner or explicit grant | DB2-OD-020; SD-07 · Contract or service gap |
| C05-09 Use shared description | absent | verify current explicit authorisation | current grant | DB2-OD-020; SD-07 · Contract or service gap |
| C05-10 Deny private JD | absent | deny without disclosure | owner/grant | DB2-OD-020; SD-07 · Contract or service gap |

## CWF-06 — Requirement processing

Contract reference — HF-API-001 vacancy processing and requirements areas; §30. Gate — CWF-05 or vacancy; SD-15.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C06-01 Submit source | recruiter extract | validate source and authority | owner or authorised recruiter | CWF-05 or vacancy; SD-15 · Contract or service gap |
| C06-02 Create processing request | sync only | track attempt if asynchronous | scope bound | CWF-05 or vacancy; SD-15 · Contract or service gap |
| C06-03 Extract requirements | line heuristic | extract source-backed candidates | scope bound | CWF-05 or vacancy; SD-15 · Contract or service gap |
| C06-04 Classify priority | regex heuristic | assign proposed mandatory/preferred/optional labels | scope bound | CWF-05 or vacancy; SD-15 · Contract or service gap |
| C06-05 Flag uncertainty | low confidence | mark uncertainty without claiming verification | scope bound | CWF-05 or vacancy; SD-15 · Contract or service gap |
| C06-06 Present suggestions | vacancy UI | return unconfirmed output | owner or recruiter | CWF-05 or vacancy; SD-15 · Contract or service gap |
| C06-07 Review requirements | vacancy UI | keep suggestions distinct | scope bound | CWF-05 or vacancy; SD-15 · Contract or service gap |
| C06-08 Correct classification | vacancy UI | validate allowed categories | scope bound | CWF-05 or vacancy; SD-15 · Contract or service gap |
| C06-09 Confirm requirements | vacancy update | record explicit confirmation | scope bound | CWF-05 or vacancy; SD-15 · Contract or service gap |
| C06-10 Persist confirmed version | vacancy snapshots | preserve version and source | scope bound | CWF-05 or vacancy; SD-15 · Contract or service gap |
| C06-11 Retry processing | absent | recheck authority and avoid duplicates | scope bound | CWF-05 or vacancy; SD-15 · Contract or service gap |
| C06-12 Use confirmed requirements | assess checks confirmed | reject unconfirmed input | assessment permission | CWF-05 or vacancy; SD-15 · Application service |

## CWF-07 — Vacancy discovery

Contract reference — HF-API-001 §10 and §30. Gate — identity and publication. PO-PACK-15 applies to advanced taxonomy.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C07-01 Open discovery | workspace | retrieve public eligible list | published only | CWF-08/09; PO-PACK-15 · Contract or service gap |
| C07-02 List published | workspace title/status | filter status and public fields | published only | CWF-08/09; PO-PACK-15 · Contract or service gap |
| C07-03 Search title | client title filter | filter permitted data | published only | CWF-08/09; PO-PACK-15 · Contract or service gap |
| C07-04 Apply filters | absent | validate supported filters | published only | CWF-08/09; PO-PACK-15 · Contract or service gap |
| C07-05 Paginate results | absent | bound queries and stable order | published only | CWF-08/09; PO-PACK-15 · Contract or service gap |
| C07-06 Open details | candidate path absent | return public description and requirements | published only | CWF-08/09; PO-PACK-15 · Contract or service gap |
| C07-07 Display requirements | absent | return confirmed public version | published only | CWF-08/09; PO-PACK-15 · Contract or service gap |
| C07-08 Show organisation | absent | project public organisation fields | minimised | CWF-08/09; PO-PACK-15 · Contract or service gap |
| C07-09 Handle closed vacancy | submit checks status | deny new submission | status check | CWF-08/09; PO-PACK-15 · Contract or service gap |
| C07-10 Handle changed vacancy | absent | show current version | published only | CWF-08/09; PO-PACK-15 · Contract or service gap |
| C07-11 Return to results | absent | preserve safe query state | published only | CWF-08/09; PO-PACK-15 · Contract or service gap |

## CWF-08 — Application preparation

Contract reference — HF-API-001 application areas; §30.2 drafts. Gate — CWF-07/03; SD-03.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C08-01 Open vacancy | absent | check publication | published only | CWF-07/03; SD-03 · Contract or service gap |
| C08-02 Review description | absent | return public source | published only | CWF-07/03; SD-03 · Contract or service gap |
| C08-03 Review mandatory | absent | project confirmed requirements | published only | CWF-07/03; SD-03 · Contract or service gap |
| C08-04 Review preferred | absent | project confirmed preferences | published only | CWF-07/03; SD-03 · Contract or service gap |
| C08-05 Select optional CV | absent | verify ownership and eligibility | owner | CWF-07/03; SD-03 · Contract or service gap |
| C08-06 Prepare draft | absent | keep private and separate from submitted status | owner | CWF-07/03; SD-03 · Contract or service gap |
| C08-07 Save draft | absent | persist privately | owner | CWF-07/03; SD-03 · Contract or service gap |
| C08-08 Resume draft | absent | retrieve owner draft | owner | CWF-07/03; SD-03 · Contract or service gap |
| C08-09 Update draft | absent | validate and save | owner | CWF-07/03; SD-03 · Contract or service gap |
| C08-10 Handle closure | absent | recheck at submission | owner | CWF-07/03; SD-03 · Contract or service gap |
| C08-11 Delete draft | absent | remove only private draft per policy | owner | CWF-07/03; SD-03 · Contract or service gap |

## CWF-09 — Submission

Contract reference — HF-API-001 application areas; §30.1–30.2. Gate — PO-PACK-02; SD-02/03.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C09-01 Initiate application | workspace | prepare without submission | candidate | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-02 Validate identity | DemoIdentity | resolve actor server-side | candidate only | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-03 Validate vacancy | submit lock | check accepting status | published/open | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-04 Select optional CV | null only | accept null or owned version | owner | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-05 Validate CV ownership | absent | verify candidate/version relationship | owner | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-06 Validate CV eligibility | absent | apply relevant eligibility rules | owner | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-07 Review application | absent | return selected public fields | owner | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-08 Confirm submission | submit | execute command transaction | candidate | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-09 Prevent duplicate | submit | enforce one active per profile/vacancy | owner | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-10 Handle concurrent submit | transaction locks | lock and enforce uniqueness | owner | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-11 Persist submission | submit | create application and events | candidate | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-12 Pin vacancy context | not recorded at submit | record applicable version/time | server resolved | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-13 Pin or associate CV | submit always null; attach synthetic | Validate owned version and preserve original submission separately from auditable later association | candidate owns application and CV | PO-PACK-02; SD-02; QA · Application command |
| C09-14 Record timestamp | created_at | record server time | server | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-15 Notify candidate | recruiter recipients only on submit | record appropriate notification | recipient | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-16 Expose recruiter inbox | workspace | filter by organisation and permission | current recruiter | PO-PACK-02; SD-02/03 · Contract or service gap |
| C09-17 Recover interruption | duplicate guard only | reconcile existing submission and idempotency | owner | PO-PACK-02; SD-02/03 · Contract or service gap |

## CWF-10 — Application tracking

Contract reference — HF-API-001 application lifecycle; §30.1. Gate — PO-PACK-01/10/11.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C10-01 List applications | workspace | scope to owner | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-02 Filter history | client filter | filter permitted records | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-03 Open application | workspace | return owned context | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-04 Display status | workspace | return current lifecycle status | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-05 Display history | recruiter-only history | return permitted status events | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-06 Show recruiter action | notifications partial | exclude confidential deliberation | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-07 Show offer | status only | return permitted offer information | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-08 Show deadline | workspace field | return explicit response deadline | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-09 Respond to offer | offer-response | validate transition and time | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-10 Initiate withdrawal | UI confirm | request confirmation | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-11 Confirm withdrawal | withdraw | record confirmed terminal withdrawal; revoke ordinary recruiter review under DB2-OD-009 | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-12 Handle terminal state | transition guard | deny ordinary transitions | current authority | PO-PACK-01/10/11 · Contract or service gap |
| C10-13 Reapply | submit | create new ID and context | owner | PO-PACK-01/10/11 · Contract or service gap |
| C10-14 Check terminal access | workspace filters | apply separate candidate and recruiter rules | current policy | PO-PACK-01/10/11 · Contract or service gap |

## CWF-11 — Assessment results

Contract reference — HF-API-001 assessment areas; §30.3. Gate — PO-PACK-01–05; SD-05/11.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C11-01 Check eligibility | assess | require owned validated CV and confirmed requirements | role-specific | PO-PACK-01–05; SD-05/11 · Application service |
| C11-02 Execute assessment | recruiter assess | apply shared deterministic method | authorised actor | PO-PACK-01–05; SD-05/11 · Application service |
| C11-03 Persist result | assess | pin actual CV, evidence, confirmed requirement version, configuration, engine and time | scope bound | PO-PACK-01–05; SD-05/11 · Application service |
| C11-04 List assessments | workspace partial | return owned summaries | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-05 Open assessment | workspace | return authorised projection | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-06 Show overall | Results | return score or incomplete | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-07 Show categories | Results | return approved category scores | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-08 Show coverage | Results | keep distinct from score | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-09 Show gaps | stripped for candidate | return approved missing evidence | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-10 Distinguish uncertainty | calculator statuses | separate not assessable from not evidenced | owner | PO-PACK-01–05; SD-05/11 · Application service |
| C11-11 Show projects | recruiter only metrics | project safe direct/related evidence | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-12 Show CV source | workspace cvVersionId | return exact pinned CV | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-13 Show job source | workspace vacancyVersion | return pinned vacancy/JD version | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-14 Show method version | configurationVersion | return config and engine identifiers | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-15 Explain result | candidate summary limited | project allowlisted evidence | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-16 Challenge result | absent | record version-specific challenge | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-17 Resolve challenge | absent | record outcome and notify; preserve versions | review permission | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-18 Preserve history | snapshots | retain original inputs and result | current access | PO-PACK-01–05; SD-05/11 · Contract or service gap |
| C11-19 Filter disclosure | workspace strips details | exclude confidential recruiter/security data | owner | PO-PACK-01–05; SD-05/11 · Contract or service gap |

## CWF-12 — Notifications

Contract reference — HF-API-001 notification areas; FR-158–162. Gate — PO-PACK-16; FR-162 Should.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C12-01 Create event | RecruitmentEvents | record safe event transactionally | server actor | PO-PACK-16; FR-162 Should · Contract or service gap |
| C12-02 Resolve recipient | RecruitmentEvents | select authorised recipients | current scope | PO-PACK-16; FR-162 Should · Contract or service gap |
| C12-03 Check permission | notifications | recheck visibility | recipient | PO-PACK-16; FR-162 Should · Contract or service gap |
| C12-04 Persist notice | insertOrIgnore | deduplicate event/recipient | recipient scoped | PO-PACK-16; FR-162 Should · Contract or service gap |
| C12-05 List notifications | GET notifications | return recipient records | recipient | PO-PACK-16; FR-162 Should · Contract or service gap |
| C12-06 Mark read | POST read | recheck and persist read time | recipient | PO-PACK-16; FR-162 Should · Contract or service gap |
| C12-07 Navigate notice | Notifications | reauthorize destination | current owner | PO-PACK-16; FR-162 Should · Contract or service gap |
| C12-08 Handle duplicates | unique per event | avoid duplicate delivery for same event | recipient | PO-PACK-16; FR-162 Should · Contract or service gap |
| C12-09 Handle delivery failure | external delivery absent | preserve business transaction and retry delivery as designed | service only | PO-PACK-16; FR-162 Should · Internal processing |
| C12-10 Manage preferences | absent | respect required notices | owner | PO-PACK-16; FR-162 Should · Contract or service gap |
| C12-11 Protect content | notifications | minimise sensitive details | recipient | PO-PACK-16; FR-162 Should · Contract or service gap |

## CWF-13 — Privacy and sharing

Contract reference — HF-API-001 §30.4; privacy/consent areas. Gate — PO-PACK-09/13; DB2-OD-011.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C13-01 Retrieve preference | GET discovery-consent | read owned preference | owner | PO-PACK-09/13; DB2-OD-011 · Contract or service gap |
| C13-02 Display preference | DiscoveryConsent | return effect and limitations | owner | PO-PACK-09/13; DB2-OD-011 · Contract or service gap |
| C13-03 Update preference | PUT discovery-consent | validate boolean and persist | owner | PO-PACK-09/13; DB2-OD-011 · Contract or service gap |
| C13-04 Validate consent | updateConsent | check actor and supported setting | candidate | PO-PACK-09/13; DB2-OD-011 · Contract or service gap |
| C13-05 Record consent | consent events | append timestamped event | owner | PO-PACK-09/13; DB2-OD-011 · Contract or service gap |
| C13-06 Enforce protected access | application guard | check current owner/tenant permissions | current policy | PO-PACK-09/13; DB2-OD-011 · Contract or service gap |
| C13-07 Separate CV access | evidence | require active authorised application; no discovery grant | tenant/review | PO-PACK-09/13; DB2-OD-011 · Contract or service gap |
| C13-08 Separate assessment access | workspace | apply role-specific projection | owner or permitted recruiter | PO-PACK-09/13; DB2-OD-011 · Contract or service gap |
| C13-09 Revoke access | demo application guard denies all three terminal statuses | Enforce PO-PACK-01 rejection scope; withdrawal revokes ordinary recruiter review under DB2-OD-009; cancellation remains open | resource-specific current permission · Contract or service gap | PO-PACK-01/11; DB2-OD-009 |
| C13-10 Audit access | evidence_viewed | record safe actor/time/reference | restricted audit | PO-PACK-09/13; DB2-OD-011 · Contract or service gap |
| C13-11 Apply retention | not established | enforce approved retention and hold rules | purpose bound | PO-PACK-09/13; DB2-OD-011 · Contract or service gap |

## CWF-14 — Recruiter invitations

Contract reference — No approved invitation contract; PO-PACK-09. Gate — PO approval required.

| Operation | Existing evidence | Missing capability / proposed service responsibility | Permission | Dependency |
|---|---|---|---|---|
| C14-01 Review future scope | absent | identify policy boundaries only | no live access | PO approval required · Policy review |
| C14-02 Define permitted initiators | absent | document permissions for PO | no live access | PO approval required · Policy review |
| C14-03 Define response rules | absent | document expiry and consent questions | no live access | PO approval required · Policy review |
| C14-04 Verify separation | absent | ensure no implicit CV/assessment access | no live access | PO approval required · Policy review |


## Final reconciliation boundaries

C09-12 records the original submission context. C11-01–03 require confirmed assessment requirements and pin the actual versions. The demo reads the current vacancy; no API contract selecting the latest version is approved.

In-platform candidate summary access and authorised recruiter access to application-scoped evidence are separate from report download/export, external report sharing, CV download and external CV sharing. Check file permissions separately. FR-058 PDF download is Should; PO-PACK-12 remains open for export/sharing and PO-PACK-09 remains open for discovery. General-purpose sharing is deferred under DB2-OD-011. No additional disclosure rights are granted.

Under approved DB2-OD-009, withdrawal immediately revokes ordinary recruiter review of the withdrawn application. Preserve immutable application/status history and pinned assessment versions. Retained history requires separate purpose-bound retention/compliance authorization and cannot support new assessments or other recruitment use. CV delivery requires its own current authorization at download. Existing candidate sharing grants remain independent. No universal result-view or evidence-download rule follows from withdrawal. See the [outcome matrix](CANDIDATE-FINAL-CORRECTION-REPORT.md). No retention period or implementation authorization is established.



