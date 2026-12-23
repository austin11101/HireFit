# Candidate frontend and backend responsibilities

Proposed allocation. Database work means persistence requirements for design review, with no schema authorization. Infrastructure choices remain open.

The catalogue owns operation definitions and the [API register](CANDIDATE-API-SERVICE-GAP-REGISTER.md) distinguishes existing routes from internal work. Persistence describes information to preserve, not a proposed table or public endpoint. Reference rows delegate to the named operation. Security and Operations supply independent evidence for their respective controls.

## CWF-01 — Identity

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C01-01 Open registration | show registration form | serve public entry without account data | none → form | No external provider assumed | signed-in guest route; entry unavailable → retry |
| C01-02 Submit registration | submit validated email/password | validate and initiate account creation | credentials → generic outcome | No external provider assumed | public, rate limited; invalid input → field errors |
| C01-03 Validate registration | show safe field errors | validate format and password policy | fields → errors or acceptance | No external provider assumed | server validation; invalid fields → no creation |
| C01-04 Handle duplicate account | show non-enumerating response | avoid duplicate and account enumeration | email → generic response | No external provider assumed | public rate limit; duplicate → no second account |
| C01-05 Create account | show pending verification where required | create identity under approved policy | validated identity → account reference | No external provider assumed | server controlled; transaction failure → safe retry |
| C01-06 Verify email | display verification outcome | validate time-bound proof | token → verified outcome | No external provider assumed | token bound to account; invalid proof → generic failure |
| C01-07 Resend verification | offer resend with cooldown | limit and issue fresh proof under policy | request → generic acknowledgement | No external provider assumed | rate limited; expired link → resend |
| C01-08 Login | submit credentials | verify credentials and account eligibility | credentials → session | No external provider assumed | server authentication; failure → generic error |
| C01-09 Reject invalid credentials | show generic failure | deny session and throttle | attempt → denial | No external provider assumed | no account enumeration; retry within rate limit |
| C01-10 Create session | enter workspace | issue revocable session | identity → session | No external provider assumed | server establishes identity; issuance failure → remain signed out |
| C01-11 Expire session | return to sign-in | deny protected requests | expired session → 401 | No external provider assumed | server checks expiry; re-authenticate |
| C01-12 Logout | clear workspace | revoke session | session → revoked | No external provider assumed | current session ownership; revocation failure → report safely |
| C01-13 Request recovery | submit email | issue recovery only under policy | email → generic acknowledgement | No external provider assumed | rate limited; no enumeration |
| C01-14 Validate recovery token | show reset form only if valid | check proof and expiry | token → valid/invalid | No external provider assumed | single account proof; expired → new request |
| C01-15 Reset password | submit new password | validate and consume proof; revoke sessions per policy | password → reset outcome | No external provider assumed | single-use proof; replay denied |
| C01-16 Throttle abuse | show retry guidance | enforce limits on sensitive actions | attempts → allow/deny | No external provider assumed | server enforced; limit → retry after window |
| C01-17 Notify account event | show permitted notice | resolve owner and record safe event | event → recipient notice | No external provider assumed | owner only; delivery failure → retry independently |

## CWF-02 — Profile

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C02-01 Initialise profile | open profile | resolve or initialise own profile | actor → profile | No external provider assumed | owner only; missing profile → safe empty form |
| C02-02 Retrieve profile | view details | return permitted own fields | actor → profile | No external provider assumed | owner only; failure → retry |
| C02-03 Edit personal details | edit contact fields | validate permitted fields | fields → validated changes | No external provider assumed | owner only; invalid → preserve edits |
| C02-04 Edit headline | enter headline | validate length and text | headline → change | No external provider assumed | owner only; invalid → field error |
| C02-05 Edit summary | enter summary | validate text | summary → change | No external provider assumed | owner only; invalid → field error |
| C02-06 Reference to C04-01 | navigate or delegate | C04-01 owns operation | no duplicate persistence | no separate worker | same policy as C04-01 |
| C02-07 Reference to C04-02 | navigate or delegate | C04-02 owns operation | no duplicate persistence | no separate worker | same policy as C04-02 |
| C02-08 Reference to C04-02 | navigate or delegate | C04-02 owns operation | no duplicate persistence | no separate worker | same policy as C04-02 |
| C02-09 Reference to C04-04 | navigate or delegate | C04-04 owns operation | no duplicate persistence | no separate worker | same policy as C04-04 |
| C02-10 Reference to C04-05 | navigate or delegate | C04-05 owns operation | no duplicate persistence | no separate worker | same policy as C04-05 |
| C02-11 Reference to C04-03 | navigate or delegate | C04-03 owns operation | no duplicate persistence | no separate worker | same policy as C04-03 |
| C02-12 Reference to C04-06 | navigate or delegate | C04-06 owns operation | no duplicate persistence | no separate worker | same policy as C04-06 |
| C02-13 Validate profile | submit changes | validate server-side | fields → errors/result | No external provider assumed | owner only; reject invalid fields |
| C02-14 Save profile | save | persist current state without altering snapshots | changes → saved profile | No external provider assumed | owner only; failure → retain draft locally |
| C02-15 Show completeness | inspect indicator if approved | derive display without application gate | fields → indicator | No external provider assumed | owner only; missing data → explain optionality |
| C02-16 Control visibility | open visibility settings | apply separate consent policy | preference → outcome | No external provider assumed | owner only; failure → no optimistic grant |
| C02-17 Handle concurrent edits | save stale profile | detect conflict or safely merge under reviewed design | version + edits → conflict/result | No external provider assumed | owner only; reload and reconcile |

## CWF-03 — CV lifecycle

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C03-01 Open CV library | open My CVs | list owned versions | actor → versions | Private storage/scanning and restricted workers where relevant | owner only; empty → upload guidance |
| C03-02 Select file | choose local document | no server action yet | file → local selection | Private storage/scanning and restricted workers where relevant | local only; cancel → no upload |
| C03-03 Check extension | see format hint | server independently checks contents | name → warning | Private storage/scanning and restricted workers where relevant | client advisory; unsupported → reselect |
| C03-04 Check size | see size feedback | server enforces configured limit | size → warning | Private storage/scanning and restricted workers where relevant | client advisory; oversize → reselect |
| C03-05 Preview selection | inspect filename/size | no persistence | local metadata → preview | Private storage/scanning and restricted workers where relevant | local only; cancel clears selection |
| C03-06 Confirm upload | submit file | authenticate, validate and receive securely | file → processing receipt | Private storage/scanning and restricted workers where relevant | owner only; timeout → check receipt before retry |
| C03-07 Validate contents | wait | check content, MIME, size and document integrity | bytes → accept/reject | Private storage/scanning and restricted workers where relevant | server authoritative; malformed → reject |
| C03-08 Deduplicate upload | retry safely | apply reviewed idempotency policy | request key + digest → receipt | Private storage/scanning and restricted workers where relevant | owner only; conflicting reuse → reject |
| C03-09 Store temporary file | see pending | private quarantine and ownership binding | bytes → private reference | Private storage/scanning and restricted workers where relevant | restricted storage; storage failure → no eligibility |
| C03-10 Check integrity | wait | verify checksum and ownership | digest → integrity result | Private storage/scanning and restricted workers where relevant | service only; mismatch → quarantine |
| C03-11 Scan file | see pending | scan before parsing | reference → verdict | Private storage/scanning and restricted workers where relevant | scanner scoped; unsafe/unavailable → remain ineligible |
| C03-12 Release for parsing | see processing | dispatch only clean immutable file reference | verdict → job | Private storage/scanning and restricted workers where relevant | service only; dispatch failure → retry safely |
| C03-13 Dispatch extraction | view status | queue idempotent job after durable acceptance | version → job receipt | Private storage/scanning and restricted workers where relevant | service only; queue unavailable → pending failure |
| C03-14 Extract document | view progress | parse supported clean content | file → text/partial/error | Private storage/scanning and restricted workers where relevant | worker checks ownership; timeout/corruption → failure |
| C03-15 Map extracted fields | review suggestions | map source-backed structured data | text → suggestions + uncertainty | Private storage/scanning and restricted workers where relevant | owner projection; partial → mark unknown |
| C03-16 Persist extraction | refresh status | persist source and version without overwriting reviewed data | suggestions → result | Private storage/scanning and restricted workers where relevant | owner/version check; stale job → discard write |
| C03-17 Review extracted data | inspect fields and uncertainty | return owner-scoped extraction | version → review data | Private storage/scanning and restricted workers where relevant | owner only; failed load → retry |
| C03-18 Reference to C04-02 | navigate or delegate | C04-02 owns operation | no duplicate persistence | no separate worker | same policy as C04-02 |
| C03-19 Reference to C04-03 | navigate or delegate | C04-03 owns operation | no duplicate persistence | no separate worker | same policy as C04-03 |
| C03-20 Reference to C04-04 | navigate or delegate | C04-04 owns operation | no duplicate persistence | no separate worker | same policy as C04-04 |
| C03-21 Reference to C04-13 | navigate or delegate | C04-13 owns operation | no duplicate persistence | no separate worker | same policy as C04-13 |
| C03-22 Confirm review | confirm permitted corrections | validate and persist reviewed structure | version + corrections → result | Private storage/scanning and restricted workers where relevant | owner only; stale version → conflict |
| C03-23 Determine validation | view eligibility | evaluate explicit integrity and review criteria | checks → eligibility | Private storage/scanning and restricted workers where relevant | server authoritative; failed check → ineligible |
| C03-24 List versions | browse versions | order owned versions | actor → version list | Private storage/scanning and restricted workers where relevant | owner only; empty/failure → appropriate state |
| C03-25 Select current version | choose eligible version | validate selection without changing history | version ID → selected context | Private storage/scanning and restricted workers where relevant | owner only; ineligible → reject |
| C03-26 Replace CV | upload replacement | create distinct version; preserve prior references | new file → new version | Private storage/scanning and restricted workers where relevant | owner only; failed replacement → old version unchanged |
| C03-27 Retrieve historical version | open version | return permitted version metadata | version ID → metadata | Private storage/scanning and restricted workers where relevant | owner only; other owner → deny |
| C03-28 Associate with application | select owned version | validate and record later association | preserve submission and association context | no external provider assumed | owner and active application; reject foreign or terminal |
| C03-29 Reference to C11-03 | navigate or delegate | C11-03 owns operation | no duplicate persistence | no separate worker | same policy as C11-03 |
| C03-30 Download CV | request file | reauthorize delivery and audit | version → protected stream | Private storage/scanning and restricted workers where relevant | owner or explicit application permission; revoked → deny |
| C03-31 Reprocess failed CV | request retry | recheck owner, scan and retry limits | version → new attempt | Private storage/scanning and restricted workers where relevant | owner only; unsafe → deny retry until safe |
| C03-32 Handle concurrent uploads | submit two files | allocate distinct versions transactionally | two uploads → unique receipts | Private storage/scanning and restricted workers where relevant | owner only; conflict → safe retry |
| C03-33 Handle access loss | attempt read | stop disclosure and reevaluate job authority | revocation → denied access | Private storage/scanning and restricted workers where relevant | current account policy; quarantine or cleanup per policy |
| C03-34 Delete CV | request deletion | respect references and retention | request → outcome | Private storage/scanning and restricted workers where relevant | owner and retention policy; referenced version → governed response |

## CWF-04 — Professional evidence

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C04-01 Add employment | add record | validate dates and source | employment → record | No external provider assumed | owner; invalid range → reject |
| C04-02 Correct employment | edit dates | update current view only | record + edits → result | No external provider assumed | owner; conflict → reload |
| C04-03 Add skill | enter skill | validate taxonomy/source | skill → record | No external provider assumed | owner; duplicate → reconcile |
| C04-04 Add qualification | enter qualification | validate structured fields | qualification → record | No external provider assumed | owner; invalid → reject |
| C04-05 Add certification | enter certification | validate details | certification → record | No external provider assumed | owner; invalid dates → reject |
| C04-06 Add project | enter optional details | preserve nullable name/description | project → record | No external provider assumed | owner; missing → retain incomplete |
| C04-07 Add multiple evidence | attach references | preserve multiple records | references → association | No external provider assumed | owner and CV match; wrong owner → deny |
| C04-08 Link CV source | select source | verify candidate/version equality | project + CV → link | No external provider assumed | owner; mismatch → reject |
| C04-09 Validate evidence | save | validate completeness per use | fields → validation | No external provider assumed | owner; incomplete → retain where allowed |
| C04-10 Reference to C11-02 | navigate or delegate | C11-02 owns operation | no duplicate persistence | no separate worker | same policy as C11-02 |
| C04-11 Reference to C11-02 | navigate or delegate | C11-02 owns operation | no duplicate persistence | no separate worker | same policy as C11-02 |
| C04-12 Reference to C11-02 | navigate or delegate | C11-02 owns operation | no duplicate persistence | no separate worker | same policy as C11-02 |
| C04-13 Correct evidence | correct information | change future profile without rewriting past results | edit → current state | No external provider assumed | owner; past snapshot unchanged |

## CWF-05 — Personal job descriptions

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C05-01 Add description | paste source | preserve owned original | text → JD version | No external provider assumed | owner; empty → reject |
| C05-02 Edit description | edit text | version changes without overwriting originals | text → new version | No external provider assumed | owner; conflict → reload |
| C05-03 Preserve source | inspect original | retain source reference | text → original | No external provider assumed | owner; storage failure → no success |
| C05-04 Reference to C06-03 | navigate or delegate | C06-03 owns operation | no duplicate persistence | no separate worker | same policy as C06-03 |
| C05-05 Reference to C06-07 | navigate or delegate | C06-07 owns operation | no duplicate persistence | no separate worker | same policy as C06-07 |
| C05-06 Reference to C06-08 | navigate or delegate | C06-08 owns operation | no duplicate persistence | no separate worker | same policy as C06-08 |
| C05-07 Reference to C06-09 | navigate or delegate | C06-09 owns operation | no duplicate persistence | no separate worker | same policy as C06-09 |
| C05-08 List descriptions | open saved JDs | return owned and authorised items | actor → list | No external provider assumed | owner or explicit grant; no grant → deny |
| C05-09 Use shared description | select shared JD | verify current explicit authorisation | grant + version → allowed | No external provider assumed | current grant; revoked → deny |
| C05-10 Deny private JD | request foreign JD | deny without disclosure | foreign ID → denial | No external provider assumed | owner/grant; no existence disclosure |

## CWF-06 — Requirement processing

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C06-01 Submit source | request processing | validate source and authority | text → request | No external provider assumed | owner or authorised recruiter; empty → reject |
| C06-02 Create processing request | see pending | track attempt if asynchronous | source version → receipt | No external provider assumed | scope bound; dispatch failure → no confirmation |
| C06-03 Extract requirements | view suggestions | extract source-backed candidates | text → suggestions | No external provider assumed | scope bound; failure → retry |
| C06-04 Classify priority | inspect priority | assign proposed mandatory/preferred/optional labels | text → labels | No external provider assumed | scope bound; ambiguous → uncertain |
| C06-05 Flag uncertainty | inspect confidence | mark uncertainty without claiming verification | suggestions → confidence | No external provider assumed | scope bound; unknown → review |
| C06-06 Present suggestions | open list | return unconfirmed output | version → list | No external provider assumed | owner or recruiter; failure → retry |
| C06-07 Review requirements | review source | keep suggestions distinct | list → review | No external provider assumed | scope bound; missing → no confirmation |
| C06-08 Correct classification | edit suggestion | validate allowed categories | edit → draft | No external provider assumed | scope bound; invalid → reject |
| C06-09 Confirm requirements | confirm | record explicit confirmation | draft → confirmed version | No external provider assumed | scope bound; stale → conflict |
| C06-10 Persist confirmed version | save | preserve version and source | confirmed → version | No external provider assumed | scope bound; write failure → rollback |
| C06-11 Retry processing | retry | recheck authority and avoid duplicates | attempt → outcome | No external provider assumed | scope bound; repeated failure → visible error |
| C06-12 Use confirmed requirements | run assessment | reject unconfirmed input | version → snapshot | No external provider assumed | assessment permission; unconfirmed → 409 |

## CWF-07 — Vacancy discovery

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C07-01 Open discovery | open Find Vacancies | retrieve public eligible list | actor → list | No external provider assumed | published only; failure → retry |
| C07-02 List published | browse | filter status and public fields | query → page | No external provider assumed | published only; none → empty |
| C07-03 Search title | enter title | filter permitted data | text → results | No external provider assumed | published only; no match → empty |
| C07-04 Apply filters | select relevant filters | validate supported filters | filters → results | No external provider assumed | published only; invalid → reject |
| C07-05 Paginate results | next page | bound queries and stable order | cursor/page → results | No external provider assumed | published only; stale page → refresh |
| C07-06 Open details | open card | return public description and requirements | ID → public detail | No external provider assumed | published only; closed → unavailable |
| C07-07 Display requirements | review requirements | return confirmed public version | version → requirements | No external provider assumed | published only; unconfirmed → not available |
| C07-08 Show organisation | view public employer | project public organisation fields | ID → public info | No external provider assumed | minimised; missing → omit |
| C07-09 Handle closed vacancy | open old link | deny new submission | ID → unavailable | No external provider assumed | status check; refresh list |
| C07-10 Handle changed vacancy | refresh detail | show current version | version → current detail | No external provider assumed | published only; stale → inform |
| C07-11 Return to results | back to search | preserve safe query state | query → list | No external provider assumed | published only; refresh on return |

## CWF-08 — Application preparation

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C08-01 Open vacancy | open detail | check publication | ID → public detail | No external provider assumed | published only; closed → unavailable |
| C08-02 Review description | read description | return public source | version → description | No external provider assumed | published only; failure → retry |
| C08-03 Review mandatory | inspect mandatory | project confirmed requirements | version → mandatory | No external provider assumed | published only; unconfirmed → omit |
| C08-04 Review preferred | inspect preferred | project confirmed preferences | version → preferred | No external provider assumed | published only; unconfirmed → omit |
| C08-05 Select optional CV | choose CV or none | verify ownership and eligibility | ID/null → selection | No external provider assumed | owner; invalid → reselect |
| C08-06 Prepare draft | start preparation | keep private and separate from submitted status | context → draft view | No external provider assumed | owner; failure → no submission |
| C08-07 Save draft | save | persist privately | fields → draft | No external provider assumed | owner; failure → retry |
| C08-08 Resume draft | reopen | retrieve owner draft | ID → draft | No external provider assumed | owner; foreign → deny |
| C08-09 Update draft | edit | validate and save | changes → draft | No external provider assumed | owner; conflict → reload |
| C08-10 Handle closure | review draft | recheck at submission | version/status → warning | No external provider assumed | owner; closed → block submit |
| C08-11 Delete draft | delete or abandon | remove only private draft per policy | ID → outcome | No external provider assumed | owner; foreign → deny |

## CWF-09 — Submission

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C09-01 Initiate application | select Apply | prepare without submission | vacancy → context | No external provider assumed | candidate; closed → unavailable |
| C09-02 Validate identity | confirm | resolve actor server-side | session → actor | No external provider assumed | candidate only; unauthenticated → 401 |
| C09-03 Validate vacancy | submit | check accepting status | vacancy → eligibility | No external provider assumed | published/open; closed → 409 |
| C09-04 Select optional CV | choose or omit | accept null or owned version | CV ID/null → selection | No external provider assumed | owner; foreign → deny |
| C09-05 Validate CV ownership | confirm | verify candidate/version relationship | IDs → validated association | No external provider assumed | owner; mismatch → reject |
| C09-06 Validate CV eligibility | submit | apply relevant eligibility rules | version → result | No external provider assumed | owner; invalid → reject association |
| C09-07 Review application | inspect context | return selected public fields | context → preview | No external provider assumed | owner; stale → refresh |
| C09-08 Confirm submission | confirm | execute command transaction | request → receipt | No external provider assumed | candidate; failure → no partial record |
| C09-09 Prevent duplicate | submit again | enforce one active per profile/vacancy | keys → conflict | No external provider assumed | owner; 409 → show existing |
| C09-10 Handle concurrent submit | submit twice | lock and enforce uniqueness | requests → one active | No external provider assumed | owner; retry returns safe outcome |
| C09-11 Persist submission | confirm | create application and events | context → ID | No external provider assumed | candidate; rollback on failure |
| C09-12 Pin vacancy context | view receipt | record original vacancy version/time | version → snapshot reference | No external provider assumed | server resolved; failure → rollback |
| C09-13 Pin or associate CV | select optional owned version or later association | validate ownership and active application; preserve submission context | original selection and explicit later association | no external provider assumed | owner only; rejected write leaves previous association unchanged |
| C09-14 Record timestamp | view receipt | record server time | clock → timestamp | No external provider assumed | server; failure → rollback |
| C09-15 Notify candidate | see confirmation | record appropriate notification | event → notice | No external provider assumed | recipient; delivery failure → preserve application |
| C09-16 Expose recruiter inbox | recruiter opens inbox | filter by organisation and permission | application → permitted view | No external provider assumed | current recruiter; foreign → deny |
| C09-17 Recover interruption | check before retry | reconcile existing submission and idempotency | request key → result | No external provider assumed | owner; avoid duplicate on retry |

## CWF-10 — Application tracking

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C10-01 List applications | open My Applications | scope to owner | actor → list | No external provider assumed | owner; foreign → excluded |
| C10-02 Filter history | filter status | filter permitted records | filter → subset | No external provider assumed | owner; no match → empty |
| C10-03 Open application | open details | return owned context | ID → detail | No external provider assumed | owner; foreign → deny |
| C10-04 Display status | view current state | return current lifecycle status | record → status | No external provider assumed | owner; stale → refresh |
| C10-05 Display history | view timeline | return permitted status events | events → timeline | No external provider assumed | owner; no access → deny |
| C10-06 Show recruiter action | inspect update | exclude confidential deliberation | event → projection | No external provider assumed | owner; private content → omit |
| C10-07 Show offer | view offer | return permitted offer information | offer → detail | No external provider assumed | owner; missing → refresh |
| C10-08 Show deadline | inspect deadline | return explicit response deadline | deadline → display | No external provider assumed | owner; expired → no action |
| C10-09 Respond to offer | accept or decline | validate transition and time | response → status | No external provider assumed | owner; late → conflict |
| C10-10 Initiate withdrawal | select withdraw | request confirmation | ID → confirmation | No external provider assumed | owner; cancel → unchanged |
| C10-11 Confirm withdrawal | submit | record confirmed terminal withdrawal; revoke ordinary recruiter review under DB2-OD-009 | confirmed → withdrawn | No external provider assumed | owner; missing confirmation → 422 |
| C10-12 Handle terminal state | attempt action | deny ordinary transitions | state → denial | No external provider assumed | current authority; conflict → refresh |
| C10-13 Reapply | apply again | create new ID and context | vacancy → new application | No external provider assumed | owner; closed → deny |
| C10-14 Check terminal access | open history | apply separate candidate and recruiter rules | state → permitted projection | No external provider assumed | current policy; deny where current resource policy requires |

## CWF-11 — Assessment results

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C11-01 Check eligibility | inspect readiness | require owned validated CV and confirmed requirements | context → decision | No external provider assumed | role-specific; missing → block |
| C11-02 Execute assessment | run individual assessment | apply shared deterministic method | snapshot → result | No external provider assumed | authorised actor; failure → no completed result |
| C11-03 Persist result | view receipt | pin actual CV, evidence, confirmed requirement version, configuration, engine and time | result → assessment | No external provider assumed | scope bound; failure → rollback |
| C11-04 List assessments | open history | return owned summaries | actor → list | No external provider assumed | owner; foreign → exclude |
| C11-05 Open assessment | select version | return authorised projection | ID → summary | No external provider assumed | owner; revoked → deny |
| C11-06 Show overall | view score | return score or incomplete | result → score | No external provider assumed | owner; incomplete → no invented score |
| C11-07 Show categories | inspect scores | return approved category scores | result → categories | No external provider assumed | owner; missing → show unavailable |
| C11-08 Show coverage | inspect coverage | keep distinct from score | result → coverage | No external provider assumed | owner; unknown → unavailable |
| C11-09 Show gaps | inspect gaps | return approved missing evidence | result → gaps | No external provider assumed | owner; no evidence ≠ no experience |
| C11-10 Distinguish uncertainty | inspect uncertain inputs | separate not assessable from not evidenced | statuses → explanation | No external provider assumed | owner; unknown → no negative inference |
| C11-11 Show projects | inspect project alignment | project safe direct/related evidence | snapshot → projection | No external provider assumed | owner; private → omit |
| C11-12 Show CV source | inspect version | return exact pinned CV | ID → context | No external provider assumed | owner; later upload → unchanged |
| C11-13 Show job source | inspect version | return pinned vacancy/JD version | version → context | No external provider assumed | owner; missing → disclose gap |
| C11-14 Show method version | inspect method | return config and engine identifiers | version → context | No external provider assumed | owner; unknown → flag |
| C11-15 Explain result | read grounded explanation | project allowlisted evidence | snapshot → explanation | No external provider assumed | owner; no evidence → explicit uncertainty |
| C11-16 Challenge result | submit dispute | record version-specific challenge | reason + version → receipt | No external provider assumed | owner; foreign → deny |
| C11-17 Resolve challenge | uphold/correct/reassess | record outcome and notify; preserve versions | decision → outcome | No external provider assumed | review permission; no auto status change |
| C11-18 Preserve history | open earlier version | retain original inputs and result | version → original | No external provider assumed | current access; update → no overwrite |
| C11-19 Filter disclosure | open summary | exclude confidential recruiter/security data | snapshot → safe summary | No external provider assumed | owner; unexpected fields → omit |

## CWF-12 — Notifications

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C12-01 Create event | trigger action | record safe event transactionally | action → event | No external provider assumed | server actor; failure → consistent transaction |
| C12-02 Resolve recipient | receive update | select authorised recipients | event → recipients | No external provider assumed | current scope; no recipient → no leak |
| C12-03 Check permission | open inbox | recheck visibility | actor → allowed events | No external provider assumed | recipient; revoked → exclude |
| C12-04 Persist notice | view inbox later | deduplicate event/recipient | event + recipient → notice | No external provider assumed | recipient scoped; failure → recover |
| C12-05 List notifications | open inbox | return recipient records | actor → list | No external provider assumed | recipient; failure → retry |
| C12-06 Mark read | mark read | recheck and persist read time | ID → read | No external provider assumed | recipient; foreign → deny |
| C12-07 Navigate notice | open destination | reauthorize destination | ID → allowed detail | No external provider assumed | current owner; revoked → unavailable |
| C12-08 Handle duplicates | inspect inbox | avoid duplicate delivery for same event | event key → notice | No external provider assumed | recipient; new event distinct |
| C12-09 Handle delivery failure | view status later | preserve business transaction and retry delivery as designed | failure → retry | No external provider assumed | service only; no duplicate application |
| C12-10 Manage preferences | edit if approved | respect required notices | settings → result | No external provider assumed | owner; FR-162 Should → no mandatory scope |
| C12-11 Protect content | read notice | minimise sensitive details | event → safe text | No external provider assumed | recipient; confidential data → omit |

## CWF-13 — Privacy and sharing

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C13-01 Retrieve preference | open privacy | read owned preference | actor → setting | No external provider assumed | owner; failure → retry |
| C13-02 Display preference | view explanation | return effect and limitations | setting → display | No external provider assumed | owner; failed fetch → explicit failure |
| C13-03 Update preference | opt in/out | validate boolean and persist | choice → setting | No external provider assumed | owner; invalid → reject |
| C13-04 Validate consent | confirm choice | check actor and supported setting | choice → accepted | No external provider assumed | candidate; recruiter → 403 |
| C13-05 Record consent | save | append timestamped event | choice → event | No external provider assumed | owner; write failure → rollback |
| C13-06 Enforce protected access | open detail | check current owner/tenant permissions | actor + ID → projection | No external provider assumed | current policy; foreign → deny |
| C13-07 Separate CV access | view permitted evidence | require active authorised application; no discovery grant | application → filtered evidence | No external provider assumed | tenant/review; no access → deny |
| C13-08 Separate assessment access | view summary | apply role-specific projection | result → allowed fields | No external provider assumed | owner or permitted recruiter; private → omit |
| C13-09 Revoke access | remove unavailable actions | recheck resource-specific permission | retain separately governed records | recheck on delivery and jobs | withdrawal review revoked under DB2-OD-009; rejection assessment/evidence ends under PO-PACK-01; cancellation open |
| C13-10 Audit access | view evidence | record safe actor/time/reference | read → event | No external provider assumed | restricted audit; audit failure → governed failure |
| C13-11 Apply retention | request access | enforce approved retention and hold rules | policy → outcome | No external provider assumed | purpose bound; no invented duration |

## CWF-14 — Recruiter invitations

| Operation | React | Laravel API / domain | Persistence / input-output | Queue / infrastructure | Security and operations |
|---|---|---|---|---|---|
| C14-01 Review future scope | review concept | identify policy boundaries only | proposal → decision | No live infrastructure; policy review only | no live access; remain disabled |
| C14-02 Define permitted initiators | consider roles | document permissions for PO | proposal → review | No live infrastructure; policy review only | no live access; no approval → no invite |
| C14-03 Define response rules | consider accept/decline | document expiry and consent questions | proposal → review | No live infrastructure; policy review only | no live access; no automatic application |
| C14-04 Verify separation | review integration | ensure no implicit CV/assessment access | design → review | No live infrastructure; policy review only | no live access; no approval → no implementation |


## Final reconciliation boundaries

C09-12 owns submission context; C11-01–03 own assessment eligibility and exact input pinning. A later revision does not overwrite either context. The selection rule after an edit remains open.

In-platform candidate summary access and authorised recruiter access to application-scoped evidence are separate from report download/export, external report sharing, CV download and external CV sharing. Check file permissions separately. FR-058 PDF download is Should; PO-PACK-12 remains open for export/sharing and PO-PACK-09 remains open for discovery. General-purpose sharing is deferred under DB2-OD-011. No additional disclosure rights are granted.

Under approved DB2-OD-009, withdrawal immediately revokes ordinary recruiter review of the withdrawn application. Preserve immutable application/status history and pinned assessment versions. Retained history requires separate purpose-bound retention/compliance authorization and cannot support new assessments or other recruitment use. CV delivery requires its own current authorization at download. Existing candidate sharing grants remain independent. No universal result-view or evidence-download rule follows from withdrawal. See the [outcome matrix](CANDIDATE-FINAL-CORRECTION-REPORT.md). No retention period or implementation authorization is established.



