# HireFit — Phase 9A Correction and Closure Report

> **Subsequent decision update — 18 November 2026:** The Product Owner has approved PO-PACK-02 and the controlled requirements baselines now specify optional CV at submission and a validated-CV assessment prerequisite. Any statement below that this behavior remains undecided is historical and superseded. This does not close or accept technical findings; Technical Lead, Security/Privacy and QA review remain outstanding.

**Date:** 17 November 2026
**Status:** Technical corrections and closure proposals prepared for review
**Technical Lead approval:** Not recorded
**Overall recommendation:** **Not Approved at this review** remains unchanged

## 1. Scope and safeguards

This Phase 9A follow-up addresses the Technical Lead's findings programme. Approved HF-SRS-001 v2.0 and HF-US-001 v2.0 were not edited. The 46-table inventory remains unchanged. PO-PACK-01, PO-PACK-02, PO-PACK-03, organisation creation/initial ownership and other unresolved Product Owner policy were not resolved. No DDL, migration, database execution or application implementation was produced.

**Subsequent decision update:** PO-PACK-01 was explicitly resolved by the Product Owner on 17 November 2026 in favor of Option A. The later [decision record](PHASE-9A-PO-PACK-01-DECISION-RECORD.md), HF-US-001 v2.1 and [remaining corrections report](PHASE-9A-REMAINING-CORRECTIONS-REPORT.md) supersede this report's then-current PO-PACK-01 status. This historical report is retained as written for audit trail.

## 2. Corrections and diagram updates

### HF9A-07 — Assessment context

Inspection found that HF-DB-002 v1.5 §15.1 already contained an `assessment_type` discriminator and separate candidate-self/recruiter-application context rules. The original finding description saying `job_description_version_id` was unconditionally NOT NULL was stale relative to the current working copy: the column is nullable and the context notes require it only for `candidate_self`.

The working specification was clarified further:

- Candidate self-assessment requires its CV identity/version and an authorized exact JD version, with application/vacancy/organisation fields absent.
- Recruiter assessment requires application, vacancy version and organisation context; JD-version context is absent.
- If its application has a CV, the assessment must bind the same CV/version pair. Whether no-CV recruiter assessment is supported remains conditional on PO-PACK-02; no policy is selected.
- The assessment context check must enforce mutually exclusive fields and reject partial nullable CV pairs. A CV-requiredness policy is not inferred from this technical invariant.
- HF-DB-003 §§7.1–7.2 previously contained stale, illustrative SQL using `assessment_context` and a composite application key that could not enforce the required nullable-CV branch. Those examples have now been replaced by proposed integrity prose matching HF-DB-002 v1.5; no SQL/DDL was generated. The updated prose separates application existence, non-null assessment context, CV ownership and conditional cross-row CV equality, and retains PO-PACK-02.

The finding remains for formal Technical Lead validation of composite FKs and constraints; no SQL/DDL was generated.

### HF9A-08 — Nullable submitted CV/version pair

HF-DB-002 v1.5 §13.1 now expressly requires the pair to be both NULL or both present whenever optional CV submission is permitted. One-sided identifiers are invalid. Existing ownership/version composite references continue to apply when present. This does not decide whether CV submission is mandatory; PO-PACK-02 remains open. The schema records that pair completeness alone does not prove a nullable assessment composite FK matches the application under `MATCH SIMPLE`.

### Diagrams

D09 now labels the source as a JD or vacancy requirement snapshot with context-dependent versioning. D10 states that no-CV assessment eligibility remains conditional on PO-PACK-02. D06 remains a 46-table relationship map and no physical evidence-association option is drawn as selected. All affected rendered SVG/PNG outputs were regenerated from editable sources.

## 3. Technical alternatives and recommendations

Detailed alternatives, trade-offs and recommendations for HF9A-03–06, 09–10, 12, 14, 16, 20 and 21 are in [Technical Alternatives and Independent Evidence Plan](PHASE-9A-TECHNICAL-ALTERNATIVES-AND-EVIDENCE-PLAN.md).

Key recommendations for review:

- Keep a modular monolith and separate worker deployment; choose transactional outbox or validated reconciliation only after confirming an approved persistence mechanism.
- Use module-owned interfaces and explicit transaction owners; avoid unrestricted cross-module calls.
- Prefer first-party Sanctum session/CSRF or a server-side BFF after hosting constraints are known; avoid browser local-storage bearer tokens absent threat approval.
- Recommend an explicit project/evidence association table to support flexible relational cardinality and provenance. It would increase the inventory from 46 to 47, so it is not included pending Technical Lead validation and explicit inventory approval. A constrained evidence-row FK remains the lower-change alternative if evidence is proven single-project.
- Recommend keeping persistent private drafts separate from submitted applications. FR-108 requires the ability to save, resume, edit and delete a candidate's own private persistent draft(s), but does not specify simultaneous-draft multiplicity per vacancy, nor require multiple target-specific drafts. A dedicated relation remains a technical alternative, not a selected structure or approved 47th table.
- Recommend structured challenge records only if current assessment/result version entities cannot support challenge history and restricted fields; do not conflate challenges with audit logs.
- Preserve organisation-level roles and permissions; use same-organisation composite references and server-side authorization. Leave organisation creation and initial owner assignment open.
- Prefer an OpenAPI contract with endpoint/requirement/authorization traceability, and durable idempotent queue processing with reauthorization and bounded recovery.
- Preserve the exact approved application state graph; recommend constrained status values, append-only history, serialized transitions and one-active uniqueness enforcement. No graph edge is changed.

## 4. Independent evidence prepared

The evidence plan defines owners and artifacts for:

- **HF9A-15:** authorization matrix, DB role/grant inventory, trusted-context/pool reuse tests, cross-tenant negative tests and revocation evidence.
- **HF9A-18:** lifecycle inventory across profile, documents, applications, assessments, challenges, jobs, notifications, audit, backups and logs; retention durations remain unselected.
- **HF9A-19:** upload scope, quarantine, scanning, storage, worker authorization, idempotency, provider review and candidate provenance evidence.
- **HF9A-23:** hosting/capacity, SLO/RPO/RTO, restore exercise, queue recovery, monitoring, secret/access controls and runbook evidence.

These are evidence requests, not completed runtime tests. Security/Privacy must supply independent threat, privacy, provider, retention and control reviews. QA must supply negative, lifecycle, concurrency and recovery test results. Platform Operations must supply deployed role/configuration, monitoring, restore and recovery evidence. Documentation alone cannot demonstrate those controls.

## 5. Notification preference scope

HF-SRS-001 v2.0 FR-162 is **Should Have**. This follow-up retains that priority and does not make notification preference management a mandatory MVP gate. The feature remains conditional on release planning; essential notification behavior and failure handling required elsewhere remain separate. No preference table or implementation is added.

## 6. Findings register update and proposed closure

The findings register now includes per-finding current status, produced correction/evidence, exact references, validation, remaining dependencies and a proposed closure status. No finding is marked **Accepted** or **Closed**; formal reviewer outcome fields remain blank.

Technical source checks performed: assessment context rules and nullable pair semantics are present in HF-DB-002; the stale illustrative field name and optional-CV caveat are identified in HF-DB-003; PO-dependent cases remain explicitly unresolved; D09/D10 sources are regenerated; 46 names remain in D06. See the register for per-finding validation. No runtime tests, database tests, migrations or security/QA evidence are claimed.

## 7. Revised recommendation

**Not Approved at this review.** The corrections reduce ambiguity but do not validate physical constraints, challenge/draft/evidence persistence, tenant controls, API contracts, queue reliability or deployment operations. Formal Technical Lead review remains outstanding. Security/Privacy, QA and Platform Operations evidence are also outstanding. This report does not record a decision on behalf of the Technical Lead.
