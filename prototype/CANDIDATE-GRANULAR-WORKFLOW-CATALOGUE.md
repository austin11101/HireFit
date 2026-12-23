# Granular candidate workflow catalogue

Each row inherits the workflow requirement, API/service evidence, dependencies and gate shown above. Operation IDs are planning identifiers. Frontend and backend columns describe proposed responsibilities. Inputs and outputs are abbreviated in the operation and outcome columns. Audit safe actor, time, resource reference and outcome for material changes or access; avoid secrets and document text. No new endpoint or persistent model is approved by this catalogue. C02 owns personal profile fields, C03 file processing, C04 structured evidence, C06 requirement processing and C11 assessment evaluation. Reference-only rows preserve historical IDs and delegate to the named owner. C14 contains four future policy activities.

## CWF-01 — Identity

Requirements — FR-001–005, 007; US-001–003. Service area — Identity / session; demo GET /workspace. Gate — PO-PACK-14; Security. Existing evidence — DemoIdentity; main.tsx persona selector.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C01-01 Open registration | guest | show registration form | serve public entry without account data | none → form | signed-in guest route | no real route | entry unavailable → retry |
| C01-02 Submit registration | guest, form open | submit validated email/password | validate and initiate account creation | credentials → generic outcome | public, rate limited | no registration endpoint | invalid input → field errors |
| C01-03 Validate registration | submitted form | show safe field errors | validate format and password policy | fields → errors or acceptance | server validation | absent | invalid fields → no creation |
| C01-04 Handle duplicate account | existing email | show non-enumerating response | avoid duplicate and account enumeration | email → generic response | public rate limit | absent | duplicate → no second account |
| C01-05 Create account | valid registration | show pending verification where required | create identity under approved policy | validated identity → account reference | server controlled | absent | transaction failure → safe retry |
| C01-06 Verify email | valid verification link | display verification outcome | validate time-bound proof | token → verified outcome | token bound to account | absent | invalid proof → generic failure |
| C01-07 Resend verification | unverified account | offer resend with cooldown | limit and issue fresh proof under policy | request → generic acknowledgement | rate limited | absent | expired link → resend |
| C01-08 Login | registered account | submit credentials | verify credentials and account eligibility | credentials → session | server authentication | demo token only | failure → generic error |
| C01-09 Reject invalid credentials | invalid login | show generic failure | deny session and throttle | attempt → denial | no account enumeration | demo 401 only | retry within rate limit |
| C01-10 Create session | successful login | enter workspace | issue revocable session | identity → session | server establishes identity | demo token lookup | issuance failure → remain signed out |
| C01-11 Expire session | session expired | return to sign-in | deny protected requests | expired session → 401 | server checks expiry | absent | re-authenticate |
| C01-12 Logout | active session | clear workspace | revoke session | session → revoked | current session ownership | absent | revocation failure → report safely |
| C01-13 Request recovery | guest | submit email | issue recovery only under policy | email → generic acknowledgement | rate limited | absent | no enumeration |
| C01-14 Validate recovery token | recovery link | show reset form only if valid | check proof and expiry | token → valid/invalid | single account proof | absent | expired → new request |
| C01-15 Reset password | valid proof | submit new password | validate and consume proof; revoke sessions per policy | password → reset outcome | single-use proof | absent | replay denied |
| C01-16 Throttle abuse | repeated requests | show retry guidance | enforce limits on sensitive actions | attempts → allow/deny | server enforced | absent | limit → retry after window |
| C01-17 Notify account event | security event | show permitted notice | resolve owner and record safe event | event → recipient notice | owner only | account events absent | delivery failure → retry independently |

## CWF-02 — Profile

Requirements — FR-006, 064, 071. Service area — personal profile presentation. Gate — identity; C04 owns structured evidence and C13 owns visibility. Existing evidence — PortalViews profile overview; GET /workspace.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C02-01 Initialise profile | authenticated candidate | open profile | resolve or initialise own profile | actor → profile | owner only | demo name only | missing profile → safe empty form |
| C02-02 Retrieve profile | profile exists | view details | return permitted own fields | actor → profile | owner only | workspace name | failure → retry |
| C02-03 Edit personal details | own profile | edit contact fields | validate permitted fields | fields → validated changes | owner only | absent | invalid → preserve edits |
| C02-04 Edit headline | own profile | enter headline | validate length and text | headline → change | owner only | absent | invalid → field error |
| C02-05 Edit summary | own profile | enter summary | validate text | summary → change | owner only | absent | invalid → field error |
| C02-06 Reference to C04-01 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C04-01 | see C04-01 | same owner policy | reference only | verify owning operation; no duplicate write |
| C02-07 Reference to C04-02 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C04-02 | see C04-02 | same owner policy | reference only | verify owning operation; no duplicate write |
| C02-08 Reference to C04-02 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C04-02 | see C04-02 | same owner policy | reference only | verify owning operation; no duplicate write |
| C02-09 Reference to C04-04 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C04-04 | see C04-04 | same owner policy | reference only | verify owning operation; no duplicate write |
| C02-10 Reference to C04-05 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C04-05 | see C04-05 | same owner policy | reference only | verify owning operation; no duplicate write |
| C02-11 Reference to C04-03 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C04-03 | see C04-03 | same owner policy | reference only | verify owning operation; no duplicate write |
| C02-12 Reference to C04-06 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C04-06 | see C04-06 | same owner policy | reference only | verify owning operation; no duplicate write |
| C02-13 Validate profile | edited form | submit changes | validate server-side | fields → errors/result | owner only | absent | reject invalid fields |
| C02-14 Save profile | valid changes | save | persist current state without altering snapshots | changes → saved profile | owner only | absent | failure → retain draft locally |
| C02-15 Show completeness | profile loaded | inspect indicator if approved | derive display without application gate | fields → indicator | owner only | absent | missing data → explain optionality |
| C02-16 Control visibility | profile loaded | open visibility settings | apply separate consent policy | preference → outcome | owner only | discovery-consent | failure → no optimistic grant |
| C02-17 Handle concurrent edits | two sessions | save stale profile | detect conflict or safely merge under reviewed design | version + edits → conflict/result | owner only | absent | reload and reconcile |

## CWF-03 — CV lifecycle

Requirements — FR-009–020, 073–076, 109, 128, 139; US-005–008, 049. Service area — CV library / processing / application evidence. Gate — PO-PACK-02; SD-10; Security/Privacy. Existing evidence — DemoController::attach synthetic only; POST /applications/{id}/cv.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C03-01 Open CV library | signed in | open My CVs | list owned versions | actor → versions | owner only | workspace metadata | empty → upload guidance |
| C03-02 Select file | library open | choose local document | no server action yet | file → local selection | local only | absent | cancel → no upload |
| C03-03 Check extension | file selected | see format hint | server independently checks contents | name → warning | client advisory | absent | unsupported → reselect |
| C03-04 Check size | file selected | see size feedback | server enforces configured limit | size → warning | client advisory | absent | oversize → reselect |
| C03-05 Preview selection | file selected | inspect filename/size | no persistence | local metadata → preview | local only | absent | cancel clears selection |
| C03-06 Confirm upload | selection valid locally | submit file | authenticate, validate and receive securely | file → processing receipt | owner only | synthetic attach only | timeout → check receipt before retry |
| C03-07 Validate contents | upload received | wait | check content, MIME, size and document integrity | bytes → accept/reject | server authoritative | absent | malformed → reject |
| C03-08 Deduplicate upload | retry or duplicate | retry safely | apply reviewed idempotency policy | request key + digest → receipt | owner only | absent | conflicting reuse → reject |
| C03-09 Store temporary file | valid envelope | see pending | private quarantine and ownership binding | bytes → private reference | restricted storage | absent | storage failure → no eligibility |
| C03-10 Check integrity | file stored privately | wait | verify checksum and ownership | digest → integrity result | service only | absent | mismatch → quarantine |
| C03-11 Scan file | quarantined file | see pending | scan before parsing | reference → verdict | scanner scoped | absent | unsafe/unavailable → remain ineligible |
| C03-12 Release for parsing | clean verdict | see processing | dispatch only clean immutable file reference | verdict → job | service only | absent | dispatch failure → retry safely |
| C03-13 Dispatch extraction | clean file | view status | queue idempotent job after durable acceptance | version → job receipt | service only | absent | queue unavailable → pending failure |
| C03-14 Extract document | job authorised | view progress | parse supported clean content | file → text/partial/error | worker checks ownership | absent | timeout/corruption → failure |
| C03-15 Map extracted fields | text available | review suggestions | map source-backed structured data | text → suggestions + uncertainty | owner projection | absent | partial → mark unknown |
| C03-16 Persist extraction | result ready | refresh status | persist source and version without overwriting reviewed data | suggestions → result | owner/version check | absent | stale job → discard write |
| C03-17 Review extracted data | result available | inspect fields and uncertainty | return owner-scoped extraction | version → review data | owner only | absent | failed load → retry |
| C03-18 Reference to C04-02 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C04-02 | see C04-02 | same owner policy | reference only | verify owning operation; no duplicate write |
| C03-19 Reference to C04-03 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C04-03 | see C04-03 | same owner policy | reference only | verify owning operation; no duplicate write |
| C03-20 Reference to C04-04 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C04-04 | see C04-04 | same owner policy | reference only | verify owning operation; no duplicate write |
| C03-21 Reference to C04-13 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C04-13 | see C04-13 | same owner policy | reference only | verify owning operation; no duplicate write |
| C03-22 Confirm review | review complete | confirm permitted corrections | validate and persist reviewed structure | version + corrections → result | owner only | absent | stale version → conflict |
| C03-23 Determine validation | processing complete | view eligibility | evaluate explicit integrity and review criteria | checks → eligibility | server authoritative | demo validated flag | failed check → ineligible |
| C03-24 List versions | owned CVs | browse versions | order owned versions | actor → version list | owner only | workspace cvVersions | empty/failure → appropriate state |
| C03-25 Select current version | multiple versions | choose eligible version | validate selection without changing history | version ID → selected context | owner only | absent | ineligible → reject |
| C03-26 Replace CV | existing version | upload replacement | create distinct version; preserve prior references | new file → new version | owner only | synthetic attach | failed replacement → old version unchanged |
| C03-27 Retrieve historical version | owned history | open version | return permitted version metadata | version ID → metadata | owner only | workspace metadata | other owner → deny |
| C03-28 Associate with application | active owned application | select owned validated CV | record explicit later association without changing submission | application + CV → association | owner and lifecycle | synthetic attach | foreign or terminal → deny |
| C03-29 Reference to C11-03 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C11-03 | see C11-03 | same owner policy | reference only | verify owning operation; no duplicate write |
| C03-30 Download CV | authorised purpose | request file | reauthorize delivery and audit | version → protected stream | owner or explicit application permission | absent | revoked → deny |
| C03-31 Reprocess failed CV | recoverable failure | request retry | recheck owner, scan and retry limits | version → new attempt | owner only | absent | unsafe → deny retry until safe |
| C03-32 Handle concurrent uploads | parallel requests | submit two files | allocate distinct versions transactionally | two uploads → unique receipts | owner only | demo version lock | conflict → safe retry |
| C03-33 Handle access loss | account revoked during processing | attempt read | stop disclosure and reevaluate job authority | revocation → denied access | current account policy | absent | quarantine or cleanup per policy |
| C03-34 Delete CV | owned version | request deletion | respect references and retention | request → outcome | owner and retention policy | absent | referenced version → governed response |

## CWF-04 — Professional evidence

Requirements — FR-064–071, 075, 130–135; US-029–031, 033. Service area — Profile / evidence / assessment. Gate — DB2-OD-019/030/031. Existing evidence — EvidenceMetrics; seeded evidence.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C04-01 Add employment | own profile | add record | validate dates and source | employment → record | owner | absent | invalid range → reject |
| C04-02 Correct employment | owned record | edit dates | update current view only | record + edits → result | owner | absent | conflict → reload |
| C04-03 Add skill | own profile | enter skill | validate taxonomy/source | skill → record | owner | absent | duplicate → reconcile |
| C04-04 Add qualification | own profile | enter qualification | validate structured fields | qualification → record | owner | absent | invalid → reject |
| C04-05 Add certification | own profile | enter certification | validate details | certification → record | owner | absent | invalid dates → reject |
| C04-06 Add project | own profile | enter optional details | preserve nullable name/description | project → record | owner | absent | missing → retain incomplete |
| C04-07 Add multiple evidence | owned project | attach references | preserve multiple records | references → association | owner and CV match | demo references | wrong owner → deny |
| C04-08 Link CV source | owned CV version | select source | verify candidate/version equality | project + CV → link | owner | absent | mismatch → reject |
| C04-09 Validate evidence | edited evidence | save | validate completeness per use | fields → validation | owner | absent | incomplete → retain where allowed |
| C04-10 Reference to C11-02 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C11-02 | see C11-02 | same owner policy | reference only | verify owning operation; no duplicate write |
| C04-11 Reference to C11-02 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C11-02 | see C11-02 | same owner policy | reference only | verify owning operation; no duplicate write |
| C04-12 Reference to C11-02 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C11-02 | see C11-02 | same owner policy | reference only | verify owning operation; no duplicate write |
| C04-13 Correct evidence | owned entry | correct information | change future profile without rewriting past results | edit → current state | owner | absent | past snapshot unchanged |

## CWF-05 — Personal job descriptions

Requirements — FR-021–031, 032, 077–080, 127; US-009–013. Service area — JD management / self-assessment. Gate — DB2-OD-020; SD-07. Existing evidence — No candidate JD routes.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C05-01 Add description | candidate signed in | paste source | preserve owned original | text → JD version | owner | absent | empty → reject |
| C05-02 Edit description | owned JD | edit text | version changes without overwriting originals | text → new version | owner | absent | conflict → reload |
| C05-03 Preserve source | source accepted | inspect original | retain source reference | text → original | owner | absent | storage failure → no success |
| C05-04 Reference to C06-03 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C06-03 | see C06-03 | same owner policy | reference only | verify owning operation; no duplicate write |
| C05-05 Reference to C06-07 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C06-07 | see C06-07 | same owner policy | reference only | verify owning operation; no duplicate write |
| C05-06 Reference to C06-08 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C06-08 | see C06-08 | same owner policy | reference only | verify owning operation; no duplicate write |
| C05-07 Reference to C06-09 | relevant owner workflow | navigate or delegate | no separate implementation; delegate to C06-09 | see C06-09 | same owner policy | reference only | verify owning operation; no duplicate write |
| C05-08 List descriptions | signed in | open saved JDs | return owned and authorised items | actor → list | owner or explicit grant | absent | no grant → deny |
| C05-09 Use shared description | grant exists | select shared JD | verify current explicit authorisation | grant + version → allowed | current grant | absent | revoked → deny |
| C05-10 Deny private JD | other owner | request foreign JD | deny without disclosure | foreign ID → denial | owner/grant | absent | no existence disclosure |

## CWF-06 — Requirement processing

Requirements — FR-024–030, 079–081; US-010/011/042. Service area — Extraction / review. Gate — CWF-05 or vacancy; SD-15. Existing evidence — RecruitmentController::extract.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C06-01 Submit source | owned source | request processing | validate source and authority | text → request | owner or authorised recruiter | recruiter extract | empty → reject |
| C06-02 Create processing request | valid source | see pending | track attempt if asynchronous | source version → receipt | scope bound | sync only | dispatch failure → no confirmation |
| C06-03 Extract requirements | valid source | view suggestions | extract source-backed candidates | text → suggestions | scope bound | line heuristic | failure → retry |
| C06-04 Classify priority | suggestions | inspect priority | assign proposed mandatory/preferred/optional labels | text → labels | scope bound | regex heuristic | ambiguous → uncertain |
| C06-05 Flag uncertainty | suggestions | inspect confidence | mark uncertainty without claiming verification | suggestions → confidence | scope bound | low confidence | unknown → review |
| C06-06 Present suggestions | review permitted | open list | return unconfirmed output | version → list | owner or recruiter | vacancy UI | failure → retry |
| C06-07 Review requirements | list visible | review source | keep suggestions distinct | list → review | scope bound | vacancy UI | missing → no confirmation |
| C06-08 Correct classification | review open | edit suggestion | validate allowed categories | edit → draft | scope bound | vacancy UI | invalid → reject |
| C06-09 Confirm requirements | review complete | confirm | record explicit confirmation | draft → confirmed version | scope bound | vacancy update | stale → conflict |
| C06-10 Persist confirmed version | confirmed | save | preserve version and source | confirmed → version | scope bound | vacancy snapshots | write failure → rollback |
| C06-11 Retry processing | failed attempt | retry | recheck authority and avoid duplicates | attempt → outcome | scope bound | absent | repeated failure → visible error |
| C06-12 Use confirmed requirements | assessment request | run assessment | reject unconfirmed input | version → snapshot | assessment permission | assess checks confirmed | unconfirmed → 409 |

## CWF-07 — Vacancy discovery

Requirements — FR-098/099, 104–107; US-046–048. Service area — published vacancy read. Gate — identity and publication; PO-PACK-15 applies to advanced taxonomy, not basic browsing. Existing evidence — workspace published titles; recruiter-only vacancyDetails.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C07-01 Open discovery | candidate workspace | open Find Vacancies | retrieve public eligible list | actor → list | published only | workspace | failure → retry |
| C07-02 List published | discovery open | browse | filter status and public fields | query → page | published only | workspace title/status | none → empty |
| C07-03 Search title | list open | enter title | filter permitted data | text → results | published only | client title filter | no match → empty |
| C07-04 Apply filters | list open | select relevant filters | validate supported filters | filters → results | published only | absent | invalid → reject |
| C07-05 Paginate results | large list | next page | bound queries and stable order | cursor/page → results | published only | absent | stale page → refresh |
| C07-06 Open details | published vacancy | open card | return public description and requirements | ID → public detail | published only | candidate path absent | closed → unavailable |
| C07-07 Display requirements | detail available | review requirements | return confirmed public version | version → requirements | published only | absent | unconfirmed → not available |
| C07-08 Show organisation | detail available | view public employer | project public organisation fields | ID → public info | minimised | absent | missing → omit |
| C07-09 Handle closed vacancy | vacancy closed | open old link | deny new submission | ID → unavailable | status check | submit checks status | refresh list |
| C07-10 Handle changed vacancy | version changed | refresh detail | show current version | version → current detail | published only | absent | stale → inform |
| C07-11 Return to results | detail open | back to search | preserve safe query state | query → list | published only | absent | refresh on return |

## CWF-08 — Application preparation

Requirements — FR-106–109; US-049. Service area — Private drafts / vacancy context. Gate — CWF-07/03; SD-03. Existing evidence — No draft path.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C08-01 Open vacancy | published vacancy | open detail | check publication | ID → public detail | published only | absent | closed → unavailable |
| C08-02 Review description | detail open | read description | return public source | version → description | published only | absent | failure → retry |
| C08-03 Review mandatory | detail open | inspect mandatory | project confirmed requirements | version → mandatory | published only | absent | unconfirmed → omit |
| C08-04 Review preferred | detail open | inspect preferred | project confirmed preferences | version → preferred | published only | absent | unconfirmed → omit |
| C08-05 Select optional CV | owned library | choose CV or none | verify ownership and eligibility | ID/null → selection | owner | absent | invalid → reselect |
| C08-06 Prepare draft | eligible vacancy | start preparation | keep private and separate from submitted status | context → draft view | owner | absent | failure → no submission |
| C08-07 Save draft | draft edits | save | persist privately | fields → draft | owner | absent | failure → retry |
| C08-08 Resume draft | owned draft | reopen | retrieve owner draft | ID → draft | owner | absent | foreign → deny |
| C08-09 Update draft | owned draft | edit | validate and save | changes → draft | owner | absent | conflict → reload |
| C08-10 Handle closure | vacancy changed | review draft | recheck at submission | version/status → warning | owner | absent | closed → block submit |
| C08-11 Delete draft | owned draft | delete or abandon | remove only private draft per policy | ID → outcome | owner | absent | foreign → deny |

## CWF-09 — Submission

Requirements — FR-108–110; US-049; SRS §5.6. Service area — Application command / transaction. Gate — PO-PACK-02; SD-02/03. Existing evidence — DemoController::submit.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C09-01 Initiate application | published vacancy | select Apply | prepare without submission | vacancy → context | candidate | workspace | closed → unavailable |
| C09-02 Validate identity | submission request | confirm | resolve actor server-side | session → actor | candidate only | DemoIdentity | unauthenticated → 401 |
| C09-03 Validate vacancy | request locked | submit | check accepting status | vacancy → eligibility | published/open | submit lock | closed → 409 |
| C09-04 Select optional CV | review open | choose or omit | accept null or owned version | CV ID/null → selection | owner | null only | foreign → deny |
| C09-05 Validate CV ownership | CV supplied | confirm | verify candidate/version relationship | IDs → validated association | owner | absent | mismatch → reject |
| C09-06 Validate CV eligibility | CV supplied | submit | apply relevant eligibility rules | version → result | owner | absent | invalid → reject association |
| C09-07 Review application | preparation ready | inspect context | return selected public fields | context → preview | owner | absent | stale → refresh |
| C09-08 Confirm submission | reviewed context | confirm | execute command transaction | request → receipt | candidate | submit | failure → no partial record |
| C09-09 Prevent duplicate | active application exists | submit again | enforce one active per profile/vacancy | keys → conflict | owner | submit | 409 → show existing |
| C09-10 Handle concurrent submit | parallel requests | submit twice | lock and enforce uniqueness | requests → one active | owner | transaction locks | retry returns safe outcome |
| C09-11 Persist submission | eligible request | confirm | create application and events | context → ID | candidate | submit | rollback on failure |
| C09-12 Pin vacancy context | submission accepted | view receipt | record original vacancy version/time | version → snapshot reference | server resolved | not recorded at submit | failure → rollback |
| C09-13 Pin or associate CV | submission or active owned application | select owned version or none at submission; explicitly associate later | preserve original selection and audit later association | CV ID/null + application → association | candidate owns both | submit always null; attach synthetic | foreign/terminal → deny; prior snapshots unchanged |
| C09-14 Record timestamp | transaction active | view receipt | record server time | clock → timestamp | server | created_at | failure → rollback |
| C09-15 Notify candidate | submission saved | see confirmation | record appropriate notification | event → notice | recipient | recruiter recipients only on submit | delivery failure → preserve application |
| C09-16 Expose recruiter inbox | application submitted | recruiter opens inbox | filter by organisation and permission | application → permitted view | current recruiter | workspace | foreign → deny |
| C09-17 Recover interruption | response lost | check before retry | reconcile existing submission and idempotency | request key → result | owner | duplicate guard only | avoid duplicate on retry |

## CWF-10 — Application tracking

Requirements — FR-111–117; US-050/051/060; SRS §5.6. Service area — Application lifecycle / history. Gate — PO-PACK-01/10/11. Existing evidence — workspace, withdraw, offer-response.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C10-01 List applications | signed in | open My Applications | scope to owner | actor → list | owner | workspace | foreign → excluded |
| C10-02 Filter history | list loaded | filter status | filter permitted records | filter → subset | owner | client filter | no match → empty |
| C10-03 Open application | owned application | open details | return owned context | ID → detail | owner | workspace | foreign → deny |
| C10-04 Display status | detail open | view current state | return current lifecycle status | record → status | owner | workspace | stale → refresh |
| C10-05 Display history | events exist | view timeline | return permitted status events | events → timeline | owner | recruiter-only history | no access → deny |
| C10-06 Show recruiter action | permitted event | inspect update | exclude confidential deliberation | event → projection | owner | notifications partial | private content → omit |
| C10-07 Show offer | offered | view offer | return permitted offer information | offer → detail | owner | status only | missing → refresh |
| C10-08 Show deadline | offered | inspect deadline | return explicit response deadline | deadline → display | owner | workspace field | expired → no action |
| C10-09 Respond to offer | offered before expiry | accept or decline | validate transition and time | response → status | owner | offer-response | late → conflict |
| C10-10 Initiate withdrawal | active application | select withdraw | request confirmation | ID → confirmation | owner | UI confirm | cancel → unchanged |
| C10-11 Confirm withdrawal | confirmed | submit | record confirmed terminal withdrawal; revoke ordinary recruiter review under DB2-OD-009 | confirmed → withdrawn | owner | withdraw | missing confirmation → 422 |
| C10-12 Handle terminal state | terminal application | attempt action | deny ordinary transitions | state → denial | current authority | transition guard | conflict → refresh |
| C10-13 Reapply | withdrawn and open vacancy | apply again | create new ID and context | vacancy → new application | owner | submit | closed → deny |
| C10-14 Check terminal access | rejected/withdrawn | open history | apply separate candidate and recruiter rules | state → permitted projection | current policy | workspace filters | deny where current resource policy requires |

## CWF-11 — Assessment results

Requirements — FR-032–044, 127–137, 139, 150; US-013–021, 033/034/048/050. Service area — Assessment / scoring / disclosure. Gate — PO-PACK-01–05; SD-05/11. Existing evidence — MatchCalculator; DemoController::assess.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C11-01 Check eligibility | assessment requested | inspect readiness | require owned validated CV and confirmed requirements | context → decision | role-specific | assess | missing → block |
| C11-02 Execute assessment | eligible context | run individual assessment | apply shared deterministic method | snapshot → result | authorised actor | recruiter assess | failure → no completed result |
| C11-03 Persist result | calculation succeeds | view receipt | pin actual CV, evidence, confirmed requirement version, configuration, engine and time | result → assessment | scope bound | assess | failure → rollback |
| C11-04 List assessments | owner signed in | open history | return owned summaries | actor → list | owner | workspace partial | foreign → exclude |
| C11-05 Open assessment | owned result | select version | return authorised projection | ID → summary | owner | workspace | revoked → deny |
| C11-06 Show overall | complete result | view score | return score or incomplete | result → score | owner | Results | incomplete → no invented score |
| C11-07 Show categories | result available | inspect scores | return approved category scores | result → categories | owner | Results | missing → show unavailable |
| C11-08 Show coverage | result available | inspect coverage | keep distinct from score | result → coverage | owner | Results | unknown → unavailable |
| C11-09 Show gaps | result available | inspect gaps | return approved missing evidence | result → gaps | owner | stripped for candidate | no evidence ≠ no experience |
| C11-10 Distinguish uncertainty | result available | inspect uncertain inputs | separate not assessable from not evidenced | statuses → explanation | owner | calculator statuses | unknown → no negative inference |
| C11-11 Show projects | permitted evidence | inspect project alignment | project safe direct/related evidence | snapshot → projection | owner | recruiter only metrics | private → omit |
| C11-12 Show CV source | result available | inspect version | return exact pinned CV | ID → context | owner | workspace cvVersionId | later upload → unchanged |
| C11-13 Show job source | result available | inspect version | return pinned vacancy/JD version | version → context | owner | workspace vacancyVersion | missing → disclose gap |
| C11-14 Show method version | result available | inspect method | return config and engine identifiers | version → context | owner | configurationVersion | unknown → flag |
| C11-15 Explain result | summary open | read grounded explanation | project allowlisted evidence | snapshot → explanation | owner | candidate summary limited | no evidence → explicit uncertainty |
| C11-16 Challenge result | own application assessment | submit dispute | record version-specific challenge | reason + version → receipt | owner | absent | foreign → deny |
| C11-17 Resolve challenge | authorised reviewer | uphold/correct/reassess | record outcome and notify; preserve versions | decision → outcome | review permission | absent | no auto status change |
| C11-18 Preserve history | new version exists | open earlier version | retain original inputs and result | version → original | current access | snapshots | update → no overwrite |
| C11-19 Filter disclosure | candidate request | open summary | exclude confidential recruiter/security data | snapshot → safe summary | owner | workspace strips details | unexpected fields → omit |

## CWF-12 — Notifications

Requirements — FR-113, 158–159, 162; US-068/069. Service area — Events / notifications. Gate — PO-PACK-16; FR-162 Should. Existing evidence — Notifications.tsx; RecruitmentEvents.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C12-01 Create event | qualifying action | trigger action | record safe event transactionally | action → event | server actor | RecruitmentEvents | failure → consistent transaction |
| C12-02 Resolve recipient | event created | receive update | select authorised recipients | event → recipients | current scope | RecruitmentEvents | no recipient → no leak |
| C12-03 Check permission | notification request | open inbox | recheck visibility | actor → allowed events | recipient | notifications | revoked → exclude |
| C12-04 Persist notice | event eligible | view inbox later | deduplicate event/recipient | event + recipient → notice | recipient scoped | insertOrIgnore | failure → recover |
| C12-05 List notifications | signed in | open inbox | return recipient records | actor → list | recipient | GET notifications | failure → retry |
| C12-06 Mark read | owned notice | mark read | recheck and persist read time | ID → read | recipient | POST read | foreign → deny |
| C12-07 Navigate notice | visible link | open destination | reauthorize destination | ID → allowed detail | current owner | Notifications | revoked → unavailable |
| C12-08 Handle duplicates | same event retried | inspect inbox | avoid duplicate delivery for same event | event key → notice | recipient | unique per event | new event distinct |
| C12-09 Handle delivery failure | delivery fails | view status later | preserve business transaction and retry delivery as designed | failure → retry | service only | external delivery absent | no duplicate application |
| C12-10 Manage preferences | supported channel | edit if approved | respect required notices | settings → result | owner | absent | FR-162 Should → no mandatory scope |
| C12-11 Protect content | notice available | read notice | minimise sensitive details | event → safe text | recipient | notifications | confidential data → omit |

## CWF-13 — Privacy and sharing

Requirements — FR-118–126; US-032/071; SRS §5.4. Service area — Consent / access policy. Gate — PO-PACK-09/13; DB2-OD-011. Existing evidence — discovery-consent; RecruiterDisclosure.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C13-01 Retrieve preference | signed in | open privacy | read owned preference | actor → setting | owner | GET discovery-consent | failure → retry |
| C13-02 Display preference | setting loaded | view explanation | return effect and limitations | setting → display | owner | DiscoveryConsent | failed fetch → explicit failure |
| C13-03 Update preference | setting loaded | opt in/out | validate boolean and persist | choice → setting | owner | PUT discovery-consent | invalid → reject |
| C13-04 Validate consent | update request | confirm choice | check actor and supported setting | choice → accepted | candidate | updateConsent | recruiter → 403 |
| C13-05 Record consent | change accepted | save | append timestamped event | choice → event | owner | consent events | write failure → rollback |
| C13-06 Enforce protected access | resource requested | open detail | check current owner/tenant permissions | actor + ID → projection | current policy | application guard | foreign → deny |
| C13-07 Separate CV access | recruiter requests | view permitted evidence | require active authorised application; no discovery grant | application → filtered evidence | tenant/review | evidence | no access → deny |
| C13-08 Separate assessment access | result requested | view summary | apply role-specific projection | result → allowed fields | owner or permitted recruiter | workspace | private → omit |
| C13-09 Revoke access | rejection or withdrawal | enforce distinct current access rules | deny ordinary assessment/evidence after rejection; revoke ordinary recruiter review on withdrawal under DB2-OD-009 | actor + resource → scoped denial | current policy | application guard | cancellation remains PO-PACK-11 open; other outcomes separate; stale link denied where policy requires |
| C13-10 Audit access | authorised read | view evidence | record safe actor/time/reference | read → event | restricted audit | evidence_viewed | audit failure → governed failure |
| C13-11 Apply retention | record reaches policy boundary | request access | enforce approved retention and hold rules | policy → outcome | purpose bound | not established | no invented duration |

## CWF-14 — Recruiter invitations

Requirements — Future concept; SRS §5.4; PO-PACK-09. Service area — Policy-gated future connection. Gate — PO approval required. Existing evidence — No invitation routes.

| Operation | Preconditions | React action | Laravel responsibility | Input → output | Permission | Existing evidence | Failure / recovery and acceptance |
|---|---|---|---|---|---|---|---|
| C14-01 Review future scope | planning only | review concept | identify policy boundaries only | proposal → decision | no live access | absent | remain disabled |
| C14-02 Define permitted initiators | policy review | consider roles | document permissions for PO | proposal → review | no live access | absent | no approval → no invite |
| C14-03 Define response rules | policy review | consider accept/decline | document expiry and consent questions | proposal → review | no live access | absent | no automatic application |
| C14-04 Verify separation | future design | review integration | ensure no implicit CV/assessment access | design → review | no live access | absent | no approval → no implementation |

## Catalogue count

The 197 CWF-01–13 entries include reference-only rows and internal operations. CWF-14 contains four future policy-review activities. Neither count represents authorised implementation work.

201 entries across 14 workflows. CWF-14 entries are policy review activities only. See the companion test strategy and backlog for verification and gates.


## Final reconciliation boundaries

C09-12 records submission context; C11-01–03 require a confirmed assessment context and pin the actual inputs. Selection after an intervening edit remains open.

In-platform candidate summary access and authorised recruiter access to application-scoped evidence are separate from report download/export, external report sharing, CV download and external CV sharing. Check file permissions separately. FR-058 PDF download is Should; PO-PACK-12 remains open for export/sharing and PO-PACK-09 remains open for discovery. General-purpose sharing is deferred under DB2-OD-011. No additional disclosure rights are granted.

Under approved DB2-OD-009, withdrawal immediately revokes ordinary recruiter review of the withdrawn application. Preserve immutable application/status history and pinned assessment versions. Retained history requires separate purpose-bound retention/compliance authorization and cannot support new assessments or other recruitment use. CV delivery requires its own current authorization at download. Existing candidate sharing grants remain independent. No universal result-view or evidence-download rule follows from withdrawal. See the [outcome matrix](CANDIDATE-FINAL-CORRECTION-REPORT.md). No retention period or implementation authorization is established.


