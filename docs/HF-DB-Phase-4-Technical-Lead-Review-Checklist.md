# HireFit — Phase 4 Technical Lead Review Checklist

| Document information | Details |
|---|---|
| Document ID | HF-DB-P4-002 |
| Version | 1.0 |
| Status | Technical review checklist — pending review |
| Date | 13 November 2026 |
| Baseline | HF-DB-002 v1.2; HF-DB-003 v1.1; HF-DB-004 v1.1 |

No item below is marked technically approved. Resolve or record a bounded assumption before implementation.

## 1. Keys and relationship integrity

- [ ] Confirm every table's declared PK, including Laravel-compatible `sessions` and `password_reset_tokens` exceptions; confirm UUID consistency and generation decision DB2-OD-001/DB004-OD-001.
- [ ] Produce exhaustive FK matrix: source/target columns, referenced unique key, nullability/cardinality, `MATCH` semantics, delete/update action, deferrability and supporting index.
- [ ] Validate HF-DB-003 v1.1 refinements: organization-scoped role composite; application `submitted_cv_id`; CV/evidence `cv_version_id`; assessment application/CV/vacancy/organization context; assessment evidence `assessment_id` and version; sharing ownership and exactly-one-recipient.
- [ ] Confirm candidate project and `cv_evidence` same-CV composite key design. If DB2-OD-030 approves many-to-many evidence links, approve association key/unique rules and explicitly authorize inventory change from 46 to 47 (unless a documented mapping avoids it).
- [ ] Confirm `project_evaluations` uniqueness prevents a project being counted twice per assessment requirement and that related/direct classifications remain separate.
- [ ] Confirm unique constraints for application re-submission only after PO rule DB2-OD-002/DB3-OD-007.
- [ ] Validate polymorphic references (`retention_records`, notifications/jobs/audit where applicable): document that they are not FK-enforced or approve typed alternatives (DB2-OD-018).

## 2. Indexes and query paths

- [ ] Map every FK to an index or document justified alternative; include composite FK leading columns and tenant filters.
- [ ] Review unique/partial indexes against approved lifecycle semantics (active memberships, active applications, unrevoked grants, active vacancies).
- [ ] Check assessment lookups by assessment, requirement, CV version, evidence, project, organization and application.
- [ ] Decide advanced native search indexes and defer vector/extension until measured (DB2-OD-015; DB3-OD-006).
- [ ] Identify production indexes that require nontransactional concurrent creation (DB004-OD-008), failure detection and recovery.

## 3. Lifecycle, transaction and concurrency

- [ ] Reconcile DB2 §25.1 values with API lifecycle routes; define allowed transitions, actor and transaction boundaries (DB2-OD-021).
- [ ] Confirm assessment completion transaction freezes assessment inputs, requirement/evidence/evaluation children and results; corrections create auditable new result/assessment path (DB2-OD-029).
- [ ] Define idempotency and locking for application submit/withdraw/reapply, sharing grant/revoke, assessment creation/completion and candidate edits.
- [ ] Confirm source-version immutability and CV extraction retry behavior do not mutate historical assessments.
- [ ] Decide whether project edit history is required (DB2-OD-019) and ensure migration does not fabricate prior events.
- [ ] Review UUID generation for queue/outbox and offline object creation, including collision/error handling.

## 4. PostgreSQL and Laravel implementation

- [ ] Verify PostgreSQL 18 semantics used by CHECK, composite FK, partial unique index, JSONB, `MATCH SIMPLE`, trigger and nontransactional index operations.
- [ ] Confirm no FK action can cascade-delete immutable application/assessment/audit history contrary to retention requirements.
- [ ] Define constraint/trigger/function naming and schema ownership; runtime must not own protected tables or have superuser/`BYPASSRLS`.
- [ ] Confirm Laravel models/services can persist composite integrity safely and use approved functions for protected state transitions.
- [ ] Establish migration order from HF-DB-004 v1.1 and its dependencies; no migration should precede approved physical baseline.
- [ ] Define fresh-install and expand/backfill/contract path; flag records that cannot be backfilled without invented provenance.
- [ ] Set backup, restore test, RPO/RTO and production release process (DB2-OD-016; DB004-OD-006/010).

## 5. Approval record to complete

For each checkbox, record reviewer, date, evidence/reference, status (approved, rejected, deferred, action required) and any conditions. The current documents do not authorize filling these fields. Technical review does not substitute for Product Owner or Security/Privacy review.

