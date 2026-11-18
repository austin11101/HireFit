# HireFit — Phase 9A Technical Alternatives and Independent Evidence Plan

**Date:** 17 November 2026
**Status:** Technical recommendations for review; no design or implementation approval implied.

This plan uses HF-SRS-001 v2.1 and HF-US-001 v2.2 as the current Product Owner-approved requirements baselines. They record PO-PACK-01 and PO-PACK-02; technical recommendations do not establish technical validation, authorize schema changes, or provide runtime/Security/Privacy/QA evidence.

## 1. Technical alternatives and recommendations

### HF9A-03 — System boundary, transaction and deployment interfaces

| Option | Trade-off |
|---|---|
| A. Modular monolith API with separately deployed worker using the same application artifact; PostgreSQL is authoritative; provider-neutral queue/object-storage ports | Small operational surface and aligned with the existing architecture proposal. Requires disciplined module boundaries and worker least privilege. |
| B. Split domain services into independently deployed services | Independent scaling and fault isolation, but adds network contracts, distributed transactions, deployment/observability burden and operational cost before measured need. |
| C. Synchronous API performs long-running extraction/matching | Fewer queue components, but creates request timeouts, poor retry isolation, user-visible latency and unreliable external-provider coupling. |

**Recommendation:** A. Define module interfaces inside one backend; API and worker may deploy separately but share domain code. Persist business state and durable work intent atomically through a transactional outbox or a validated equivalent. Do not add an outbox table without separate schema justification/approval. If no approved store supports that intent, record the schema dependency and do not claim atomic delivery. Route external providers behind adapters.

### HF9A-04 — Backend module dependencies and transaction ownership

| Option | Trade-off |
|---|---|
| A. Modules own their tables and expose application-service interfaces; cross-module orchestration uses explicit use cases/events | Clear ownership and testability; some orchestration layer needed. |
| B. Shared repositories/services may be called freely across modules | Less initial structure; encourages cycles and duplicated authorization/business rules. |
| C. Database-trigger-driven cross-domain behavior | Strong database enforcement for selected invariants; hides business flow and complicates application testing/observability. |

**Recommendation:** A. Identity/authorization owns principal context; Candidate owns CV/profile/draft; Vacancy owns JD/vacancy versions; Application owns submission/state/history; Assessment owns context/results/challenge; Operations owns durable processing/notification/audit. A single application use case owns each multi-entity transaction. Use database constraints for row-local/relational invariants; use explicit services for state transition policy. Emit events only after commit or persist delivery intent atomically.

### HF9A-05 — Frontend session and API boundary

| Option | Trade-off |
|---|---|
| A. Same-site first-party web client using Laravel Sanctum's supported stateful session/CSRF flow | Avoids exposing long-lived bearer credentials to browser script; requires same-site origin/CORS/session configuration and CSRF tests. |
| B. Browser stores bearer token in local storage | Easier API-host separation, but XSS can exfiltrate token and revocation/session lifecycle is harder. |
| C. Server-side web session/BFF proxy | Strong server-side token isolation; adds a frontend server/proxy hop and operational boundary. |

**Recommendation:** Prefer A if hosting can maintain a first-party same-site origin; otherwise evaluate C. Do not select B without an explicit threat assessment. Produce evidence for CSRF, session fixation, logout/revocation, MFA, origin/CORS, file-link navigation, accessible error/loading states and expired-session recovery. Exact hosting/session configuration needs Security/Privacy review.

### HF9A-06 — Conditional domain persistence

| Concept | Alternative A | Alternative B | Recommendation and guardrail |
|---|---|---|---|
| Assessment context | Shared table with explicit discriminator and exclusive context constraints | Separate self and recruiter assessment tables | Keep shared `assessments` with explicit `assessment_type`; it shares immutable scoring/version concepts. Validate exclusive source context and same-tenant composite references. Under PO-PACK-02, a no-CV application may be submitted but cannot enter recruiter assessment until a supplied CV is validated and associated. |
| Offer deadline | Application fields + append-only status events | Separate offer aggregate | Use existing application context if it supports deadline, extension reason and event history without overwriting submitted snapshot. Separate aggregate only if concurrency/history constraints cannot be met. No default duration. |
| Draft/challenge/evidence | Existing entity extension | Dedicated relation/entity | Follow HF9A-09/10/12 recommendations below; inventory changes remain approval-gated. |

### HF9A-09 — Multiple project evidence records

| Option | Trade-off |
|---|---|
| A. Add nullable `candidate_project_id` to `cv_evidence` and enforce candidate + CV-version composite integrity | Smallest change and no new table; represents zero-or-one project per evidence row and many evidence rows per project. It cannot represent one evidence row intentionally supporting multiple projects. |
| B. Add `candidate_project_evidence` association table with `(candidate_project_id, evidence_id, cv_version_id)` and composite FKs to both project and evidence provenance | Explicit many-to-many relation, uniqueness and indexes; adds one table (46→47) and migration/backfill work. |
| C. Keep one `source_evidence_id` on `candidate_projects` | Does not meet approved one-to-many evidence cardinality; reject. |

**Recommendation:** B, because evidence can be reused as source support by extracted facts and the association preserves a distinct project-to-evidence relation without overloading the evidence entity. Required invariants: project and evidence share the same candidate and exact CV version; unique project/evidence pair; indexes both directions; no evidence crosses CV versions. The table is **not added**: HF-DB-002 inventory remains 46 until the Technical Lead validates this recommendation and the required explicit table-count approval is obtained. If source analysis proves evidence must be single-project, A is the lower-change alternative.

### HF9A-10 — Persistent private application drafts

| Option | Trade-off |
|---|---|
| A. Dedicated `application_drafts` relation keyed to candidate and target vacancy/version | Models private pre-submission state separately from applications and can support concurrency/versioning and expiry; adds a table beyond 46. The key/uniqueness rule must not impose unapproved simultaneous multiplicity. |
| B. Put draft JSON on `candidate_profiles` | No new table, but awkward for drafts associated with different vacancies, independent optimistic concurrency and cleanup; weak relational ownership. |
| C. Store a draft in `applications` using `DRAFT` status | Reuses a row but conflicts with approved pre-submission semantics, submission snapshot/history and active state model; reject unless physically separated from submitted applications, which effectively recreates A. |

**Recommendation:** Keep draft state private to its candidate owner and separate from submitted applications, with no recruiter FK/access path and no assessment eligibility. FR-108/US-049 require save, resume, edit and delete of a private persistent draft, but do not specify simultaneous draft multiplicity per vacancy or require multiple target-specific drafts. The approved baseline therefore does not require one or multiple drafts for the same target. A dedicated relation is a technically coherent option for candidate-owned draft state, but its key and uniqueness policy must remain unset until the Technical Lead confirms the minimum behavior; seek a Product Owner decision only if a proposed limit or multiplicity changes the user-visible behavior. Include target vacancy/version, draft payload/version, timestamps, optional expiry (no duration selected), delete semantics and concurrency in the design. Submission creates a new application ID and a separate immutable snapshot. This remains a proposal; **no table is added and the 46-table inventory does not change**.

### HF9A-12 — Challenge and immutable result lineage

| Option | Trade-off |
|---|---|
| A. Challenge record in `audit_logs` plus linked assessment versions | No new table, but audit log is an unsuitable mutable/workflow payload and cannot cleanly enforce one-to-many challenge comments/status/outcome or reviewer-private projection. |
| B. Dedicated `assessment_challenges` entity linked to assessment/result versions, with controlled outcome events | Clear workflow, ownership, visibility and retention boundaries; adds a table and needs access/purpose design. |
| C. Encode challenge fields in `assessment_results` | Keeps records near result, but mixes immutable result with a separate actor-driven workflow and risks exposing confidential review content. |

**Recommendation:** B if challenge history requires structured submissions/review outcomes; minimum design includes candidate-owned challenge against a specific eligible result, reviewer assignment/decision, safe candidate outcome, and optional corrected assessment ID. Prior result is immutable; correction creates a new version. Do not add a table now: first confirm the existing `assessments`/`assessment_results` cardinality and whether a separate entity is essential. Any new table requires justification and approval. Security/Privacy must approve field visibility and retention; QA must validate challenge/reopen/replay paths.

### HF9A-14 — Organisation membership, roles and invitation lifecycle

**Preserved requirement:** organisation-level membership and permissions are the MVP model; a separate vacancy-assignment relation remains deferred. Organisation creation and initial ownership/permission assignment remain open Product Owner policies.

| Option | Trade-off |
|---|---|
| A. `organisation_memberships` references a role scoped to the same organisation via composite FK; invitations transition into membership through an authorized service | Enforces tenant-role consistency at the database boundary; requires composite uniqueness and carefully defined invitation transaction. |
| B. Membership references a globally shared role name only | Simpler, but cannot enforce organisation-specific permission configuration and can leak role assumptions across tenants. |
| C. Store permissions as client claims | Fast lookup but stale/revoked permissions may remain usable; cannot be trusted as authorization source. |

**Recommendation:** A, with server-side permission resolution on each sensitive operation (or a bounded cache with verified revocation). Invitation acceptance must revalidate invite token, inviter authority, invitee identity, organization state and role scope, then create/activate membership atomically. Revocation invalidates session/context/cache and is checked by file/worker paths. Do not decide who may create an organization or receives its initial owner role; leave those policy fields open.

### HF9A-16 — API contract specification

| Option | Trade-off |
|---|---|
| A. OpenAPI contract plus requirement/authorization matrix | Machine-checkable client/server contract and codegen potential; requires maintaining schemas and security annotations. |
| B. Markdown endpoint tables with complete schemas and examples | Easy to review, but drift is harder to detect and contract testing needs manual tooling. |
| C. Implementation-first behavior | Fast initial coding, but contradicts design review boundaries and makes access/status semantics implicit; reject for current phase. |

**Recommendation:** A as the contract source with a concise Markdown traceability table. For each operation capture actor, resource/tenant scope, permission, request/response schema, validation, status/error codes, pagination, idempotency, rate limit, audit event and data projection. Reflect PO-PACK-02: CV is optional in submission payloads; no-CV applications await evidence and cannot enter assessment; a supplied, validated CV is required before assessment and its version is pinned. Apply PO-PACK-01 Option A: ordinary recruiter assessment/evidence view and download end after final rejection; exceptional audit/legal access remains separately authorized and subject to Security/Privacy review. Comparison/ranking remains conditional under PO-PACK-03. No endpoint implementation is authorized.

### HF9A-17 — Notification preferences scope and priority

HF-SRS-001 v2.0 FR-162 is **Should Have**. It does not become a mandatory MVP release gate through this review. Notification behavior and failure handling required elsewhere in the SRS still apply independently. Recommended planning disposition: retain preference management at Should Have and do not make its absence block the core notification flows. Do not persist preference data until release scope, supported channels and authorization are confirmed. If the team elects to include FR-162 in MVP, validate an existing persistence mapping or submit a separately justified schema proposal. Technical Lead does not decide release scope.

### HF9A-20 — Durable jobs, notifications and offer expiry

| Option | Trade-off |
|---|---|
| A. Transactional outbox + idempotent worker | Strong commit/delivery intent relation; may need a new table or approved use of an existing durable table and cleanup policy. |
| B. Direct queue publish after database commit | Simple but process failure between commit and publish can lose work. |
| C. Reconciliation poller over durable business state | No atomic enqueue table required if records include enough state; adds polling latency/query load and requires duplicate-safe processing. |

**Recommendation:** A when an approved table can safely represent work intent; otherwise C with an explicit bounded poll/recovery design. Reject B as the sole reliability path for required work. For each job, persist stable job identity/resource version, attempt state, next-attempt time and sanitized error class; reauthorize before acting; use bounded exponential backoff, dead-letter/operator queue and idempotent effects. Offer acceptance/extension/expiry must serialize on the same application state and compare the current deadline inside the state transaction. No table or mechanism is selected for implementation here.

### HF9A-21 — Application state enforcement without changing the approved graph

| Option | Trade-off |
|---|---|
| A. Status text constrained to approved values + append-only history + domain transition service + transaction/row lock + partial unique index for active states | Straightforward and queryable; DB check and unique index enforce allowed values/active uniqueness, while service validates actor/reason/edge. Requires safe legacy mapping and concurrency tests. |
| B. State reference table and transition matrix | More configurable and relational; additional reference data and joins, and does not alone enforce actor/reason policy. |
| C. Event-sourced state derived entirely from history | Strong audit trail; more complexity for current-state queries, corrections and migration; unsuitable absent team need/evidence. |

**Recommendation:** A. Preserve the approved graph exactly. Every command reads current state under concurrency control, authorizes actor and edge, writes current status plus one append-only history row and durable notification intent atomically. Enforce one active application per candidate/vacancy across `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED`, `OFFERED`; terminal states do not reactivate. Handle reconsideration as a new linked ID. Map legacy values only after a reviewed data inventory; do not silently translate `HIRED` into an application state. Run race tests for submit, transition, expiry/acceptance and extension.

## 2. Independent evidence plan

The following are evidence requests, not claims of evidence completion. A document describing a control does not prove the deployed system enforces it.

### HF9A-15 — Tenant isolation and authorization

| Evidence item | Producer | Verification / artifact | State |
|---|---|---|---|
| Resource/action × role × tenant authorization matrix covering candidate, member, recruiter, org admin, platform support and workers | Technical Lead + Security/Privacy | Reviewed matrix mapped to API operations and DB tables | Required; not supplied |
| Database role/grant inventory: owner, runtime API, worker, migration, support; `BYPASSRLS`, owner and FORCE behavior | Platform Operations | Captured grants/role configuration from test deployment | Required; not supplied |
| Trusted tenant context with connection-pool reuse and transaction rollback tests | Engineering + QA | Automated integration evidence: tenant A context cannot leak to tenant B request/job | Required; not run |
| Cross-tenant negative tests for reads/writes, exports, file links, cache, background tasks, notification replay and support tools | QA + Security/Privacy | Test run results with denied access and audit evidence | Required; not run |
| Revocation latency and cache/job invalidation behavior | Technical Lead + QA | Membership/share revocation tests against open sessions, queued work and signed links | Required; not run |

### HF9A-18 — Retention, audit and data lifecycle

| Data class | Lifecycle questions to resolve | Required evidence owner |
|---|---|---|
| User/profile and organization membership | Account closure, legal holds, membership revocation, identifier minimization | Product Owner + Security/Privacy/legal |
| CV/JD original objects and extracted/derived data | Retention trigger, deletion across versions, provider copy, quarantine, backup expiry | Security/Privacy + Platform Operations |
| Applications, snapshots, status history and assessments | Purpose after withdrawal/rejection/cancellation, candidate/recruiter access, anonymization vs deletion | Product Owner + Security/Privacy |
| Challenges and reviewer material | Candidate-visible vs restricted fields, retention, appeal/dispute hold | Product Owner + Security/Privacy |
| Jobs, queue payloads and notifications | Expiry, retry/dead-letter cleanup, sensitive payload minimization | Technical Lead + Platform Operations |
| Audit and processing activity records | Append-only privilege, tamper detection, access, correlation and retention | Security/Privacy + Platform Operations |
| Backups and logs | Backup lifecycle, restore access, deletion propagation limits, log redaction | Platform Operations + Security/Privacy |

Evidence package must include approved purpose/retention schedule (durations remain unset until approved), deletion/anonymization dependency graph, legal-hold procedure, privilege matrix, append-only/tamper control test, deletion/restore exercise and residual-data report. Database design alone cannot prove backup, object-store, provider, log or deployed audit behavior.

### HF9A-19 — CV processing and file security

| Control/evidence | Producer | Required proof |
|---|---|---|
| Upload authorization and scoped URL threat review | Security/Privacy + Technical Lead | Scope, TTL, object key/version binding, replay and unauthorized overwrite tests |
| Type/signature/size validation and quarantine state machine | Engineering + QA | Malformed, spoofed MIME, oversized, partial and duplicate upload tests |
| Malware scanner/provider and fail-closed behavior | Security/Privacy + Platform Operations | Scanner configuration, unavailable/timeout/unscannable test outcomes; no extraction job on unsafe object |
| Private storage, encryption/key custody and access grants | Platform Operations + Security/Privacy | Environment configuration evidence, access log and link expiry/revocation tests |
| Worker reauthorization and idempotent extraction | Engineering + QA | Retry, duplicate message, revoked user, deleted/closed account, stale version and parser outage tests |
| Data minimization/vendor processing | Security/Privacy | Provider/subprocessor review, residency, transfer, prompt/payload minimization and deletion terms |
| Candidate correction and provenance | QA + Technical Lead | Source span/version linkage; accepted/edit/rejected suggestion tests; no silent overwrite |

### HF9A-23 — Deployment and operational readiness

| Evidence | Producer | Acceptance artifact |
|---|---|---|
| Selected hosting region, service topology, cost envelope and capacity assumptions | Product/Platform Operations | Approved deployment decision and documented assumptions |
| SLO, RPO, RTO and service ownership | Product/Operations + Technical Lead | Approved measurable targets, alert owner and escalation path |
| Backup restore and database/object consistency exercise | Platform Operations + QA | Timed restore record with integrity checks and result |
| Queue outage, retry backlog and poison-message recovery | Platform Operations + QA | Failure injection result, recovery steps and duplicate-effect check |
| Monitoring/logging/tracing and redaction | Platform Operations + Security/Privacy | Dashboards/alerts, tested thresholds, sample redacted telemetry |
| Secrets, patching, vulnerability and incident access | Security/Privacy + Platform Operations | Configuration evidence, rotation/revocation record and incident-access audit |
| Deployment rollback and migration recovery readiness | Platform Operations + Technical Lead | Reviewed runbook and rehearsed non-production recovery (no migration execution authorized in this task) |

## 3. Review boundaries

PO-PACK-01 is resolved at Product Owner policy level by Option A (17 November 2026). PO-PACK-02 is resolved (18 November 2026): CV optional at submission; recruiter application assessment requires a supplied and validated CV; assessment version is pinned. Technical enforcement/integrity validation, Security/Privacy review and QA evidence remain outstanding for both decisions. PO-PACK-03, organisation creation/initial permissions and other open Product Owner policy remain unresolved. The 46-table inventory remains unchanged. No DDL, migration, database execution or application implementation is included.
