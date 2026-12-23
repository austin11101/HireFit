# Candidate experience technical baseline

**Status** — Technical Lead proposal for Product Owner review. No new policy, schema, security or implementation approval is recorded.

## 1. Candidate workflow baseline

The proposed workspace connects candidate identity, profile, evidence, CVs, vacancy discovery, applications and individual assessments. Keep the existing shared application lifecycle and scoring methodology. Use the approved HF-SRS-001 v2.1 and HF-US-001 v2.2 as authority. HF-DB-001 v2.4, HF-DB-002 v1.5, HF-DB-003 v1.4, HF-DB-004 v1.3, HF-API-001 v2.3 and HF-ARCH-001 v2.3 are working specifications, with review boundaries in [the document register](../docs/DOCUMENT-REGISTER.md).

The attachment's CWF numbering changes after CWF-06 compared with the [QA audit](CANDIDATE-WORKFLOW-QA-AUDIT.md). Preserve both histories using the crosswalk below. IDs in this proposal follow the attachment. No approved story IDs are changed.

Proposed navigation includes Dashboard, My Profile, My CVs, Professional Evidence, Find Vacancies, My Applications, My Assessments, Privacy and Visibility, Notifications and Account Settings. Saved Vacancies requires scope confirmation. Hide unimplemented features and identify demo identity clearly. Recruiter invitations remain future and policy-gated.

## 2. Requirements traceability and workflow acceptance

| Proposal ID | QA audit ID | Approved evidence | Acceptance and boundary | Current evidence / gap |
|---|---|---|---|---|
| CWF-01 Identity | CWF-01 | FR-001–005, 007; US-001–003 | Validate registration and credentials, verify email, revoke sessions on logout/expiry, protect recovery from enumeration and abuse | Public demo tokens only; real identity absent. PO-PACK-14 governs MFA policy. |
| CWF-02 Profile | CWF-02 | FR-006, 064, 071; US-004 | Validate owner edits server-side; allow independent profile maintenance; preserve submitted snapshots | Read-only demo name and consent preference. Completeness indicators are proposed, with no new submission gate. |
| CWF-03 CV | CWF-03 | FR-009–020, 073–076; US-005–008; PO-PACK-02 | Accept supported PDF/DOCX with validation, private storage and processing; review/correct extraction; distinct versions; failed processing never qualifies | Synthetic attach sets validated immediately. Proposed processing state names and scanning/retry mechanics need technical/security review. |
| CWF-04 Evidence | CWF-04 | FR-064–071, 075; US-029–031, 033 | Owner-scoped structured entries, multiple project evidence linked to candidate/CV version, nullable project name/description, no fabricated data or duplicate project counts | Seeded data only. Approved project current-state/provenance policy does not require immutable edit history. |
| CWF-05 Personal JDs | CWF-05 | FR-021–031, 032, 077–080, 127; US-009–013; DB2-OD-020 | Preserve original and version; only owned or explicitly authorised shared JD; select validated CV; assessment creates no application or recruiter visibility | Candidate path absent. Authorisation mechanism remains a technical review item. |
| CWF-06 Requirement processing | CWF-06 | FR-024–030, 079–081; US-010/011/042 | Preserve source and classify requirements; distinguish suggestions from confirmation; use confirmed version for assessment; corrections follow approved priority | Recruiter extraction returns low-confidence unconfirmed suggestions. Candidate review and persistent personal versions absent. Retry mechanics proposed. |
| CWF-07 Vacancy discovery | CWF-12 | FR-098–099, 104–106; US-046/047 | Browse published eligible vacancies, filter and inspect description/requirements without private recruiter data; no guarantee of suitability | Title search only in candidate workspace; no detail or substantive filters. Saved vacancies require scope confirmation. |
| CWF-08 Review and preparation | CWF-12 | FR-106–109; US-048/049 | Review published requirements, optionally select an owned eligible CV, or prepare a private draft without submitting | No detail, CV selection or private drafts. FR-108 requires private persistent drafts; expiry configurable without approved duration. |
| CWF-09 Submission | CWF-12 | FR-108–110; US-049; PO-PACK-02 | Recheck eligibility and active uniqueness at submit, record candidate/vacancy version/time and selected CV if any; confirm success; authorised recruiter sees application | No-CV submission and duplicate guard exist. Full submitted vacancy snapshot and selected-CV submission require verification and completion. Awaiting CV Evidence is eligibility only. |
| CWF-10 Tracking | CWF-14 | FR-111–117; US-050/051/060; SRS §5.6 | Owner list, status history, offer deadline and validated response; confirmed withdrawal terminal; reapplication gets new ID | Current status and responses exist; candidate timeline and offer deadline display incomplete. Preserve all terminal and exceptional transition rules. |
| CWF-11 Assessments | CWF-07–11 | FR-032–044, 127–137, 139, 150; US-013–021/033/034/048/050; SRS §5.7 | Individual assessments use exact CV and vacancy/JD versions, confirmed requirements, configuration and engine version; permitted explanations and challenge with preserved prior versions and outcome notice | Recruiter can compute from synthetic inputs and pin snapshot; candidate summary omits explanations and challenge. Candidate self-assessment and preview absent. |
| CWF-12 Notifications | CWF-14 | FR-113, 158–159, 162; US-068/069 | Recipient-scoped relevant events, persisted read status, safe links; distinguish offer expiry; no confidential notes | In-app events and read status exist. Verify event coverage. FR-162 preferences are Should Have; external delivery and guarantees open. |
| CWF-13 Privacy | CWF-13 | FR-118–126; US-032/071; PO-PACK-09/13 | Record preferences, enforce authorised access on every request, preserve applications on opt-out; discovery consent never grants private CV/contact access | Preference persistence only. Discovery disabled; retention, permitted fields and access policy unresolved. |
| CWF-14 Invitations | No direct prior equivalent | Attachment future concept; SRS §5.4 and PO-PACK-09 govern boundaries | Invitation must not create an application or grant CV/assessment access. Request explicit policy on initiators, expiry, response, revocation and audit | Future proposal, no approved connection lifecycle or implementation. |

Project scoring and evidence rules also require FR-075 and FR-130–135. Preserve skills 30%, experience 25%, education 15%, responsibilities 20% and other 10%. Distinguish not evidenced from not assessable and from absence of experience. PO-PACK-03 pauses comparison and ranking despite the FR-138 / US-056 conflict. Individual assessments remain permitted.

## 3. Candidate-to-recruiter integration map

| Handoff | Shared context | Access and acceptance |
|---|---|---|
| Vacancy publication → candidate discovery | Published vacancy version, organisation and confirmed requirements | Show only eligible public fields; closure prevents new submissions without revoking active reviews. |
| Candidate submission → recruiter inbox | Candidate, vacancy, submission time, immutable submission context and optional CV version | One active application per candidate profile/vacancy. Enforce organisation membership and review permission on every read. No assessment needed to submit. |
| Later CV → assessment | Explicit auditable association with an owned validated CV | Recruiter assessment requires all prerequisites. Pin exact inputs; a later CV never mutates earlier results. |
| Recruiter action → candidate tracking | Application status event, actor, time and required reason/deadline | Enforce SRS §5.6 on the server; expose only candidate-appropriate events. Withdrawal and final rejection revoke ordinary recruiter access. |
| Assessment → candidate summary | Versioned result and source context | Separate candidate projection from recruiter detail. Challenge preserves versions and does not change application status. |
| Discovery/invitation | Future policy-gated interaction | No access from consent alone. No automatic application, CV sharing, or ranking. |

## 4. API and permission gap register

The paths below describe working specification areas or existing prototype routes. They are planning references and do not approve new contracts.

| Area | Existing prototype | Gap / enforcement |
|---|---|---|
| Identity and profile | `GET /workspace` with demo bearer | HF-API-001 describes profile and authentication areas. Require real session, ownership, validation and recovery; no production credentials in demo. |
| CV and evidence | `POST /applications/{id}/cv` creates synthetic data | HF-API-001 describes `/cvs` and version/processing operations. Require owner-scoped upload, scan, extraction and controlled download; no public URLs. |
| Vacancies | Published titles in `/workspace`; recruiter-only `/vacancies/{id}` | Candidate-facing details and filtering missing. Restrict to published information. |
| Applications | `POST /applications`, withdrawal and offer response | Optional selected CV, private drafts, stable submission snapshot and candidate history missing. Enforce ownership, active uniqueness and transition guards. |
| Assessment | `POST /applications/{id}/assess` recruiter only; workspace summary | Candidate self-assessment, history and challenge absent. Design separate projections and version-specific authorisation against HF-API-001 §30.3. |
| Privacy and notifications | `GET/PUT /discovery-consent`, `GET /notifications`, read action | Enforce recipient/owner access, audit changes; no discovery endpoint until approved. External delivery remains open. |

## 5. Security and privacy dependencies

| Dependency | Evidence required | Owner / gate |
|---|---|---|
| Identity | Real session invalidation, rate limits, recovery enumeration tests, account ownership | Security and Technical Lead; PO-PACK-14 for MFA policy |
| File processing | Private storage and authorised retrieval, type/size checks, malware handling, failed processing isolation, file provenance | Security/Privacy and Platform Operations; no real CVs before review |
| Tenant isolation | Cross-candidate and cross-organisation denials, current permissions on reads, notifications and background jobs | Security/Privacy and QA |
| Disclosure and revocation | Candidate allowlist, rejection/withdrawal revocation, separate exceptional legal access, no private data in links | Security/Privacy, Technical Lead and QA; PO-PACK-01 settled |
| Retention | Record-specific purpose, deletion, legal hold, audit and backup rules | PO-PACK-13 with Privacy/legal; no invented durations |
| Integrity | CV ownership and exact version, immutable assessment inputs, concurrency and reapplication checks | Technical Lead and QA; PO-PACK-02 settled |

## 6. Product Owner decision register

| Decision | Status and dependency |
|---|---|
| PO-PACK-01 / 02 | Approved rejection access revocation and optional submission CV with mandatory validated CV before assessment. Technical and independent reviews remain separate. |
| PO-PACK-03 | Open conflict on comparison; ranking paused. No comparative scoring or leaderboards. |
| PO-PACK-04 / 05 | Requirements resolve edits and challenge outcomes. Preserve snapshots and prior versions; technical mechanisms pending. |
| PO-PACK-06 / 07 / 08 | Open recruiter registration, initial organisation ownership and detailed capabilities. Resolve together before real onboarding. |
| PO-PACK-09 | Open discovery fields, post-application visibility and CV access. Discovery disabled. Decide invitation permissions, expiry and responses separately before any connection work. |
| PO-PACK-10 / 11 | Post-withdrawal candidate summary access is conditional on retention/account policy. Cancellation access remains open. |
| PO-PACK-12 / 13 | Export/sharing and retention/deletion/legal hold open. PDF is Should Have; do not infer sharing permission. |
| PO-PACK-14 / 15 / 16 / 17 | Authentication cohorts, taxonomy/search governance, notification channels and operations targets, monetisation remain open. Sequence relevant decisions with Security/Privacy and Operations. |

Saved vacancies, extra navigation labels, proposed CV processing states and invitation flows require scope or technical review as applicable. They do not create new approved states or persistent entities. Organisation verification and recruiter notes remain deferred.

## 7. Prioritised backlog

| Phase | Work | Entry gate and exit evidence |
|---|---|---|
| C1 Identity | Real account, secure session and recovery, candidate ownership | Resolve relevant authentication policy; Security review and negative access tests. |
| C2 Profile | Structured owner-scoped editing and evidence | Align with approved profile rules; validate ownership and immutable historical contexts. |
| C3 CV | Secure upload, scan, parse, review, versions and failure handling | Storage/retention review; invalid file, cross-owner and version-pinning tests. |
| C4 Vacancy/application | Published search/details, optional CV, private drafts, submission and history | Reconcile recruiter contracts; duplicate, concurrency, closure, withdrawal and offer tests. |
| C5 Assessment transparency | Individual summaries, provenance and challenge | Disclosure review; prove same deterministic scoring and no automatic application status changes. |
| C6 Personal assessments | Owned/authorised JD, confirmation and individual assessment | DB2-OD-020 boundary; prove no application or recruiter access is created. |
| C7 Connections | Discovery and invitations only after explicit decisions | PO and Privacy approval of visibility, sharing, invitation and revocation. No ranking implied. |

This is a dependency order for review. No migrations, physical schema change, new persistent model or application implementation is authorised by this baseline.

## 8. Test and acceptance strategy

For each phase require unit, API, ownership/tenant, integration and browser evidence. Test success, invalid input, missing information, loading/error/empty states, keyboard and mobile operation. Exercise denied access directly at the API, not only through hidden controls. Use isolated synthetic test data.

| Test group | Required evidence |
|---|---|
| Identity | Invalid credentials, expired/revoked session, recovery enumeration resistance, cross-candidate denial |
| CV/evidence | Invalid types and sizes, unsafe/failed scan, failed parsing, retry, owner checks, replacement preserving assessment versions |
| Application | No-CV submission, selected owned CV, private draft isolation, duplicate/concurrent submit, closed vacancy, confirmed withdrawal, offer deadlines and terminal history |
| Assessment | Validated-CV gate, exact CV/vacancy/configuration provenance, reference calculation, missing versus not assessable, candidate disclosure and challenge |
| Privacy | Consent event and opt-out, no discovery endpoint, tenant denial, revocation on rejection/withdrawal, notification recipient and link checks |
| Integration | Candidate submission appears only in authorised organisation inbox; recruiter transition appears in candidate history; later CV does not rewrite prior assessment |

Current isolated tests and limitations are recorded in the [QA audit](CANDIDATE-WORKFLOW-QA-AUDIT.md). Passing prototype tests do not establish production acceptance. Each later authorised phase should produce an implementation report, API/integration evidence, tests, QA findings, defect/remediation register, updated traceability and outstanding approvals.

## Review disposition

Request Product Owner review of scope and unresolved policy, Technical Lead review of mechanisms, independent Security/Privacy review and QA acceptance evidence. No approval is recorded here. Preserve existing documents and the 46-table working inventory pending separately authorised design decisions.
