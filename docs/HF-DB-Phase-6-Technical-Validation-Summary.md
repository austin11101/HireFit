# HireFit — Phase 6 Technical Validation Summary

| Document information | Details |
|---|---|
| Document ID | HF-DB-P6-001 |
| Version | 1.2 |
| Date | 16 November 2026 |
| Status | Technical Lead review completed and approved; implementation readiness remains blocked |
| Authoring role | Technical Lead review |
| Approval authority | Product Owner for business rules; Technical Lead for technical validation; Security/Privacy for security and privacy |
| Outstanding reviewers | Security/Privacy reviewer; source-specification owners. Phase 6B Product Owner clarification items are closed. |
| Scope | Read-only design review of approved decisions and current repository specifications |

## 1. Executive assessment

The current design can support the approved HireFit workflows in principle, but the specifications are not yet consistent enough for an authoritative ERD or implementation. The review found direct physical-schema conflicts with DB2-OD-030 and DB2-OD-031, stale open-decision language for application uniqueness, inconsistent application status vocabularies, incomplete idempotency and result-correction lineage, and access/API scope conflicts for recruiter notes and general-purpose sharing.

The Phase 6 Technical Lead review is **completed and approved** per the Phase 6A project context. The implementation-readiness conclusion remains **blocked**. This is a design-document review, not a claim that controls have been implemented or newly tested. Phase 6A Product Owner approvals are separate; Security/Privacy approval is not granted or inferred.

## 2. Review artefacts

1. HF-DB-Phase-6-Technical-Validation-Summary.md — overall findings and decision gates.
2. HF-DB-Phase-6-Database-Integrity-Review.md — entity, constraint, index, transaction and schema findings.
3. HF-DB-Phase-6-Application-Lifecycle-Validation.md — transition matrix and unresolved lifecycle policy.
4. HF-DB-Phase-6-Authorization-and-RLS-Review.md — resource authorization, organization isolation, RLS and access revocation.
5. HF-DB-Phase-6-Assessment-and-API-Review.md — assessment projection, corrections, API operations and contract gaps.
6. HF-DB-Phase-6-Cross-Document-Traceability.md — repository baseline and approved-decision/source traceability.
7. HF-DB-Phase-6-Technical-Open-Decisions.md — practical open decision register and approval gates.
8. HF-DB-Phase-6-Implementation-Readiness-Assessment.md — readiness verdict, blockers and next gates.

All eight are Phase 6 Technical Lead review artefacts. The review is completed and approved per the supplied project context. Product Owner and Security/Privacy approvals remain separate authorities.

## 3. Findings by severity

### High

- DB2-OD-002 / DB3-OD-007: approved active uniqueness is not implemented in the physical design; DB2 §13.1 and DB3 §6.5 still state the policy is open. Durable submission idempotency has no database persistence design.
- DB2-OD-030: physical schema limits a project to one primary evidence reference, contrary to approved relational multiple-evidence cardinality and HF-DB-001 §9.5.
- DB2-OD-031: physical project_name and project_description are NOT NULL, contrary to approval and HF-DB-001 §9.2.
- Application lifecycle values still conflict across HF-DB-001, DB2 and API. Phase 6A/6B approve explicit transitions, offer expiry, reconsideration (including exceptional reconsideration without reopening), OFFERED withdrawal, restricted cancellation states and persistent drafts; source/API/schema reconciliation remains.
- DB2-OD-020: explicit shared JD authorization path is not identified in the schema.
- DB2-OD-009: lifecycle-aware revocation for all reads/downloads/jobs is not established; a direct pre-signed URL may remain accessible after withdrawal.
- DB2-OD-010: the formal candidate challenge workflow is now Product Owner Approved; candidate-facing resource/field projection and immutable correction lineage remain unspecified technically.
- DB2-OD-011 / DB2-OD-025: API and architecture scope still describe sharing and recruiter notes after PO deferred/excluded those features.
- RLS policies are proposed and require final Security/Privacy review; no runtime database role or live policy was verified.
- The central Phase 4 Approval and Decision Matrix still has open-question rows for some decisions that its approval sections record as approved.

### Medium

- DB2-OD-017: organization-level authorization is the approved model, but “authorized vacancies” wording and role permissions need reconciliation so no per-vacancy assignment is introduced implicitly.
- DB2-OD-019: current provenance model is compatible in principle; edit behavior must preserve source evidence and completed assessment snapshots.
- DB2-OD-027: no organization-verification table/workflow conflict was found; remain deferred unless acceptance criteria change.
- DB4 migration ordering and remediation plan must be updated only after source decisions are reconciled.

## 4. Findings by required classification

| Classification | Findings |
|---|---|
| Validated | Application snapshot context and composite provenance are structurally represented; completed assessment immutability is specified; organization membership is the intended access foundation. These are document-level conclusions only. |
| Validated with conditions | DB2-OD-017 organization membership/permissions; DB2-OD-019 provenance preservation; immutable assessment input snapshots; candidate/recruiter roles separated conceptually. |
| Technical gap | Active uniqueness/index; durable idempotency; lifecycle transitions; job and download reauthorization; candidate-facing projection; correction lineage; permission matrix. |
| Specification conflict | DB2-OD-030 single evidence source; DB2-OD-031 NOT NULL fields; stale duplicate policy; status values; notes/sharing scope; DB1-to-DB2 names/cardinality. |
| Product Owner clarification | Closed by Phase 6B on 16 Nov 2026: exceptional reconsideration without vacancy reopening; candidate withdrawal from OFFERED before acceptance; cancellation source states limited to SUBMITTED, UNDER_REVIEW, SHORTLISTED and OFFERED; persistent private candidate drafts included in MVP as separate pre-submission concept. |
| Security/Privacy dependency | Restricted retained access and purpose; retention/legal basis; candidate disclosures; immediate download revocation; final RLS policies and access audit. |
| Schema impact | Partial unique index; nullable project fields; project-evidence association; possible idempotency/correction/JD-sharing representation. No table change approved. |
| API impact | Submit duplicate/replay behavior; withdrawal error/access contract; candidate assessment summary; correction/challenge; status mapping; notes/sharing scope. |
| Implementation blocker | The above unresolved items for their affected flows; overall implementation readiness is blocked. |

## 5. Decision validation summary

| Decision | Technical result | Key reason | Required before implementation |
|---|---|---|---|
| DB2-OD-002 / DB3-OD-007 | Technical Lead review approved; implementation blocked | Approved transition, reconsideration, offer-expiry, withdrawal-after-offer and cancellation rules are recorded; current schema/API lacks canonical status mapping, active unique index and durable idempotency design. | Reconcile states/history/offer representation, draft boundary, uniqueness and idempotency; serialize vacancy closure/submission. No PO clarification remains for Phase 6B items. |
| DB2-OD-009 | Validated with conditions; Security/Privacy dependency; implementation blocked | DB/service model can distinguish ordinary access from retention access, but no final lifecycle-aware policy; direct URLs/jobs can outlive revocation. | Define restricted purpose/roles, per-access checks, download and job behavior, audit and retention review. |
| DB2-OD-010 | Technical Lead review approved; implementation blocked | Summary and formal challenge workflow are Product Owner Approved; existing result/evidence tables supply many fields, but candidate endpoint/projection and correction lineage are unspecified; category mapping needs alignment. | Reconcile candidate field allowlist/resource, authorization, category semantics, challenge audit, outcome notice and immutable correction version. |
| DB2-OD-011 | Validated as deferred scope; implementation blocked for sharing | Existing grant table can remain future capability, but API/SEC documents imply sharing is current MVP. | Disable MVP endpoints; explicit future PO approval and Security/Privacy review before enablement. |

## 6. Impact on seven Phase 5A approvals

- **DB2-OD-017:** technically coherent if authorization remains organization membership + permission + application-to-organization relation. Do not add a vacancy-assignment requirement. Role permissions and wording need TL validation.
- **DB2-OD-019:** preserve provenance in current project data; no history table needed based on current requirement. Ensure corrections retain original evidence and do not mutate immutable completed assessments.
- **DB2-OD-020:** ownership path is feasible; explicit shared JD path is not identified and needs technical investigation/possible PO clarification before shared-JD support.
- **DB2-OD-025:** DB2 physical schema omits recruiter notes, but DB1/API/architecture still contain them; mark out of MVP in a later controlled source revision.
- **DB2-OD-027:** no physical verification entity found; deferral has no current schema conflict.
- **DB2-OD-030:** current DB2 design contradicts approved cardinality; resolve association and explicitly revise 46 to 47 only if a new table is chosen.
- **DB2-OD-031:** current DB2 fields contradict approved nullable storage; align column nullability and keep eligibility workflow-specific.

## 7. Readiness and approval boundaries

- **Database:** not ready for migrations; unresolved index, nullable columns, evidence relation, idempotency and possible correction/JD-sharing representation.
- **API/service:** not ready for implementation; status mapping, retry/conflict contract, candidate result projection and lifecycle-aware access need controlled design.
- **Authorization/RLS:** principle-level design passes with conditions; implementation/security validation blocked pending final role/policy/download/worker design.
- **Authoritative ERD:** not ready. DB1/DB2 mappings and DB2-OD-030/031 conflicts must be resolved; status and authorization edges must be explicit.
- **Implementation readiness:** blocked. No source revision, ERD, migration, DDL, SQL, application code, tests, or implementation was authorized.
- **Inventory:** remains 46; no additions or removals occurred.

## 8. Decisions and actions required before Phase 7

1. Product Owner clarifications from Phase 6A are closed by the four Phase 6B approvals; preserve all prior decisions unchanged.
2. Reconcile approved lifecycle values, offer deadlines/extensions, linked reconsideration and challenge lineage across DB1/DB2/DB3/DB4/API/ME.
3. Preserve Technical Lead approval of the prior review; carry its recommendations for active uniqueness, durable idempotency, DB2-OD-030 association and DB2-OD-031 nullability into a separately authorized source-spec revision.
4. Security/Privacy separately reviews withdrawal/rejection access, retention purposes, candidate result disclosure, download/job revocation, audit and RLS before implementation.
5. Reconcile recruiter-notes exclusion and outside-sharing deferral across API/architecture/security scope.
6. Prepare an authoritative ERD only after source reconciliation; explicitly approve 46-to-47 only if DB2-OD-030's final physical design adds a table.
7. Obtain separate implementation authorization before source changes, ERD production, migrations, API or application work.

## 9. Validation scope and limitations

Repository document content and Git status were inspected. The Technical Lead review is completed and approved per the Phase 6A project context; no new technical testing was performed for Phase 6A. This was not a code or running-database review: no migrations/schema were executed, no RLS policies or database role grants were observed in operation, and no application-code behavior was inspected. No concurrency, API, download, queue or assessment tests were run. The findings therefore validate or block specifications, not deployed behavior.
