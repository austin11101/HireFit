# HireFit — Phase 6 Authorization and RLS Review

| Document information | Details |
|---|---|
| Document ID | HF-DB-P6-004 |
| Version | 1.2 |
| Date | 16 November 2026 |
| Status | Technical Lead review completed and approved with conditions; implementation validation and Security/Privacy review remain pending |
| Authoring role | Technical Lead review — approved per Phase 6A project context |
| Approval authority | Product Owner for business rules; Technical Lead for technical validation; Security/Privacy for security/privacy |
| Outstanding reviewers | Security/Privacy review; specification owners. Phase 6B Product Owner clarifications are closed. |
| Sources | HF-ARCH-001 v2.0 §§4, 7; HF-API-001 v2.0 §§8, 11–12, 18, 23–24; HF-DB-002 v1.2 §§21–22, 28; HF-DB-003 v1.1 §§9–10; HF-SEC-001 v2.0 §§8, 13, 15–16; Phase 4/5C decisions |

## 1. Overall assessment

The Technical Lead review of the architecture principles is completed and approved with conditions per the Phase 6A project context: Laravel is the authorization boundary, memberships/permissions are organization-scoped, application relationships scope recruiter access, candidate access is separate, and PostgreSQL RLS is defense in depth. HF-DB-002 v1.2 and HF-DB-003 v1.1 describe transaction-local tenant context and require a non-owner runtime role without BYPASSRLS/superuser privileges.

These are design requirements, not evidence of implemented controls. No code, database roles or live RLS policies were inspected or executed. Policy predicates remain proposed. Therefore access control is not implementation-validated, and Security/Privacy review remains pending.

## 2. Authorization boundary matrix

| Operation | Required principal and checks | Lifecycle/data scope | Database / RLS implication | Status |
|---|---|---|---|---|
| Candidate reads own application | Authenticated user must own candidate profile on application; never trust candidate/application UUID alone | Candidate's application history; restrict recruiter-only internal fields | Separate candidate policy/path for applications and status history | Design supported; exact candidate query predicate not approved |
| Candidate reads recruiter assessment summary | Independently authorize candidate ownership of the exact application and assessment; project only approved fields | Own summary may remain available after withdrawal subject to retention/account policy | RLS can constrain row scope but not safely define response projection by itself | API projection missing; implementation blocked |
| Recruiter reads application/list | Authenticated user + active organisation membership + required permission + application organisation matches selected organisation | Organization-level membership/permissions for MVP; application must remain in a permitted access state | Organization context set only from verified membership; do not require vacancy-assignment relation | Core model consistent with DB2-OD-017; exact role permissions pending |
| Recruiter reads submitted CV | Same checks plus application relation and exact submitted CV/version | No unrelated CV versions; no other organization's application | Composite FKs provide provenance; service/RLS/file storage must enforce same scope | DB2 supports context; immediate post-withdrawal revocation needs stronger access delivery design |
| Recruiter initiates assessment | Organization permission, exact application context, currently allowed application state, submitted source versions | No client substitution of candidate/CV/vacancy/version; no new assessment after withdrawal/rejection | Composite assessment FK supports source consistency; service must gate all writes | API contract has basic check; status policy and queued-job rechecks incomplete |
| Recruiter reads results | Organization membership/permission and application-scoped assessment | Final rejection/withdrawal ends ordinary review; active review remains after vacancy closure | Assessment RLS must resolve authorized application, not only organisation_id | Policy design proposed, not final |
| Withdrawn application ordinary access | Candidate can withdraw own application; recruiter ordinary view/download/new assessment/recruitment use ends immediately | Retained records not automatically deleted; restricted role+purpose only; no reuse in assessment | Generic organisation RLS alone would continue to expose the row; policy/service must include lifecycle and access purpose | High gap; Security/Privacy review pending |
| Final rejected application | Recruiter ordinary assessment/review ends when rejection is final | Retention access remains distinct and policy-bound | Lifecycle-aware service check; no ordinary recruiter access from generic org membership alone | Approved rule, state finality semantics pending |
| Vacancy closure | Organization can close per permission; candidate application state unchanged | Closure prevents new applications but does not revoke ordinary review access for active applications | Do not bind application read access solely to vacancy accepting/open state | Approved business behavior; service tests required later |
| Restricted retained access | Explicit authorized role, approved purpose, narrow resource scope, audit event | Not ordinary recruiter access; cannot reuse data for another assessment | Separate service path and auditable purpose reference; RLS expression not approved | Security/Privacy approval required; no retention duration/legal basis approved |
| Membership removal/suspension | Re-evaluate active membership and permission on each protected operation | Revocation must affect next read/download/job; existing session must not preserve access | DB2/DB3 require active membership, transaction context; role policy needs consistent membership status | Design principle clear; session/cache invalidation details need Security review |
| Background jobs | Re-fetch current application/permission state immediately before sensitive read and before result publication | Withdrawn/rejected work cannot continue ordinary assessment; handle queued/running work and retries | Worker identity must not bypass RLS; set correct transaction-local context per job; avoid long transaction across AI call | API §23 requires revalidation; exact cancellation/publication race not designed |
| Downloads | Authorize application, membership, lifecycle and exact CV version at retrieval time | Immediate revocation after withdrawal | A pre-issued direct object-storage signed URL may remain usable until expiry and therefore violate immediate revocation | Technical gap; consider authenticated proxy/token lookup or revocable storage authorization; Security review |
| Future sharing grant | Candidate-scoped explicit grant; recipient, purpose, scope, CV version, expiry/revocation and audit; separate from application | Submission creates no grant; grant is not active MVP capability | Grant RLS and application RLS must be independent; read-time validation | DB2 grant design can remain future; API/SEC MVP scope conflicts |

## 3. Tenant context and PostgreSQL role review

HF-DB-002 §§21.3–21.5 and HF-DB-003 §§9.3–9.5 prescribe transaction-local organisation context, set only after Laravel verifies membership and permissions. The context must not be taken from a request body and must be cleared on transaction completion/rollback before pooled connection reuse. Every tenant-sensitive query within the operation must execute within that transaction. A custom PostgreSQL GUC is caller-settable by a compromised role with arbitrary SQL; the documents acknowledge that it protects mainly against omitted filters and ordinary application errors.

The app runtime must not own protected tables and must not be superuser or BYPASSRLS. FORCE ROW LEVEL SECURITY is needed where table-owner behavior is intended to be subject to policies, while superuser/BYPASSRLS remains outside row policy enforcement. Migration, runtime, backup and administrative identities must stay separate. These constraints are documented, but no repository configuration, grants, policy installation, or connection-pool behavior was verified.

DB2's proposed RLS matrix labels applications both candidate- and organization-scoped and assessments candidate- or organization-scoped depending on type. It explicitly says predicates are not final and must be reconciled with DB3's staged recommendation and approved candidate-access model. A policy applied only to organisation_id would not implement withdrawal revocation or candidate-facing field exclusion. No final SQL policy expression should be inferred from this review.

## 4. Organization membership and vacancy authorization

DB2-OD-017 is Product Owner Approved: organization-level membership and permissions for MVP; defer a separate vacancy-assignment relationship. HF-ARCH-001 §4.3 and HF-API-001 §§18.2–18.3 support active membership, permission, organisation scoping and application relationship checks. Vacancy-oriented routes and query filters may identify the selected vacancy but must not be treated as a separate vacancy-assignment grant. No vacancy-assignment table appears in HF-DB-002 v1.2.

The exact permission map for owner/admin/recruiter/reviewer is still not approved. Application-level access should require the operation-specific organization permission and the application's relationship to that organization, not an unapproved per-vacancy assignment. This is validated with conditions.

## 5. Findings

| ID | Severity | Classification | Decision | Evidence and explanation | Recommendation | Required authority | Blocks implementation? |
|---|---|---|---|---|---|---|---|
| P6-AZ-001 | High | Technical gap; Security/Privacy dependency; Implementation blocker | DB2-OD-009 | DB2 proposed applications RLS includes organization scope, while DB2/DB3/API state immediate revocation after withdrawal/final rejection. No final lifecycle-aware row/service policy is defined. | Specify separate normal recruiter and restricted retention paths; authorize every read, assessment, download, worker access and publication at time of use. | Technical Lead and Security/Privacy | Yes |
| P6-AZ-002 | High | Technical gap; Security/Privacy dependency; Implementation blocker | DB2-OD-009 | API/SEC require retrieval-time checks, but direct pre-signed download URLs can remain usable after withdrawal. | Select a retrieval mechanism capable of immediate revocation or establish a Security/Privacy-approved bound and disclose its limit; test download revocation. | Technical Lead and Security/Privacy | Yes |
| P6-AZ-003 | High | Technical gap; Security/Privacy dependency; Implementation blocker | DB2-OD-009 / DB2-OD-010 | API §23 says jobs revalidate, but no precise queue cancellation/result-publication race handling is defined. | Reauthorize before each sensitive read and before publishing result; make jobs idempotent and safe when authorization changes mid-flight. | Technical Lead and Security/Privacy | Yes |
| P6-AZ-004 | High | Specification conflict; Implementation blocker | DB2-OD-017 | Membership+permission is approved; architecture/API sometimes say “authorised vacancies,” which can be mistaken for per-vacancy assignment. | Clarify wording: selected vacancy is scope of query; access follows active organization membership, role/permission and application relationship. Do not add vacancy assignment. | Technical Lead; PO only if policy scope changes | Yes until access model is explicit |
| P6-AZ-005 | Medium | Security/Privacy dependency; Technical gap | DB2-OD-002, DB2-OD-009, DB2-OD-011 | RLS role/context principles are specified but policies are proposed; DB2 says final predicates need Security approval and runtime role testing. | Complete table-by-table policy matrix, least privilege/grant review, transaction-local context tests and separate role verification before migrations. | Security/Privacy and Technical Lead | Yes for production database |
| P6-AZ-006 | High | API impact; Security/Privacy dependency; Implementation blocker | DB2-OD-010 | Candidate needs own recruiter-generated assessment summary, but API result routes distinguish candidate results from organisation recruiter results and no explicit candidate projection for an application assessment is defined. | Define a candidate-owned endpoint/resource with field allowlist and independent authorization. Exclude internal data by construction. | Technical Lead and Security/Privacy | Yes |
| P6-AZ-007 | Medium | Specification conflict | DB2-OD-011 | General sharing is deferred, but API §8 describes sharing endpoints and SEC §15 describes it as a central MVP security requirement. | Keep table design as future capability; mark endpoints/workflows disabled from MVP until PO and Security/Privacy authorize. | Product Owner and Security/Privacy | Yes for outside-app sharing feature |

## 6. Access disposition

Organization-level access is **validated with conditions** at the design-principle level. Immediate withdrawal/rejection revocation, candidate assessment projection, direct-download invalidation and worker reauthorization remain **technical gaps / Security-Privacy dependencies**. Security/Privacy approval has not occurred. No RLS SQL or application authorization changes are included in this phase.
