# HireFit — Phase 9A Remaining Corrections and Decision Preparation

> **Subsequent decision update — 18 November 2026:** PO-PACK-02 is now Product Owner approved and reconciled to HF-SRS-001 v2.1 / HF-US-001 v2.2. References below to that policy as open are historical as of the original report and are superseded for current requirements. Technical enforcement, Security/Privacy review and QA evidence remain outstanding; the overall design status is unchanged.

**Date:** 17 November 2026  
**Status:** Documentation corrections prepared; independent verification and formal disposition remain outstanding  
**Technical Lead approval:** Not recorded  
**Overall recommendation:** **Not Approved**

## 1. Scope and authority

This follow-up originally used HF-SRS-001 v2.0 and HF-US-001 v2.0 as the approved baseline. After the PO-PACK-01 decision, HF-US-001 v2.1 is the current controlled story baseline and supersedes v2.0 for the access correction; HF-SRS-001 v2.0 remains unchanged. HF-DB-002 v1.5, HF-DB-003 v1.4 and HF-DB-MAP-001 v2.0 remain working design documents, not approved implementation specifications.

The 46-table inventory is unchanged. No DDL, migration, database operation, application code, or formal finding outcome was produced. No finding is Accepted or Closed. This work distinguishes specification correction from Technical Lead verification and from independent runtime/security/QA/operations evidence.

## 2. HF9A-07/08 — assessment integrity correction

### 2.1 Integrity guarantees now separated

HF-DB-002 v1.5 §15.1 and §19.6 now specify four separate properties for recruiter assessments:

1. **Application existence:** an independent `assessments.application_id` foreign key references `applications(id)` regardless of nullable CV values.
2. **Assessment-to-application ownership/context:** a separate composite relationship uses only the required, non-NULL application ID, candidate profile, vacancy version and organisation. The referenced application key is `(id, candidate_profile_id, submitted_vacancy_version_id, organisation_id)`; CV columns are excluded.
3. **CV existence and ownership:** the assessment CV reference must identify a CV owned by the assessment candidate, and the CV version must belong to that CV, using the existing composite ownership references.
4. **Assessment-context consistency:** the assessment CV ID/version pair must equal the application snapshot pair, including both pairs NULL where that state is permitted.

The proposed conditional cross-row enforcement is a constraint trigger with a concurrency-safe check of the immutable application snapshot. A normalized relationship is an alternative only if it preserves the same guarantees without assuming an unapproved table. The trigger is a recommendation, not an approved mechanism; the Technical Lead must validate locking/concurrency, update paths, application immutability and all write paths before the schema can claim enforcement.

### 2.2 PostgreSQL `MATCH SIMPLE` conclusion and limits

The independent verification correctly described the default: a composite foreign key using `MATCH SIMPLE` skips the reference check when any referencing component is NULL. Thus a composite FK containing nullable assessment CV columns cannot also be relied on as the sole application existence/context check on the no-CV path. An all-or-none CV pair CHECK rejects half-pairs, but does not establish that the assessment pair matches the application's pair.

The proposed separate application FK and non-null context FK remove that bypass for application identity and context. Conditional equality between two records still cannot be expressed by a row-local CHECK or ordinary FK in this nullable shape; the recommended trigger must be verified. `MATCH FULL` does not express equality to application values and does not replace the separate references. No-CV assessment eligibility remains open under PO-PACK-02; nothing here requires a CV.

HF-DB-003 v1.4 §§7.1–7.2 now state the separated guarantees in prose; the stale illustrative SQL examples were removed, with no SQL/DDL produced. HF-DB-MAP-001 v2.0 now traces all four guarantees to the assessment entity. D06 remains unchanged because it is a 46-table overview rather than a constraint-level ERD and is explicitly proposed. D09/D10 retain the conditional no-CV branch; D09–D11 were subsequently updated for PO-PACK-01.

## 3. HF9A-10 — FR-108 draft multiplicity reconciliation

Approved SRS v2.0 FR-108 requires that job seekers save, resume, edit and delete their own private persistent application drafts. It states drafts are pre-submission, recruiter-invisible, create no assessment and do not consume active-application allowance; expiry is configurable with no approved duration. Approved US-049 criteria 10–14 repeat those properties. Neither approved source says how many drafts may exist simultaneously for the same target vacancy, nor requires multiple target-specific drafts.

Therefore the baseline requires persistent private draft behavior, but **neither one nor multiple simultaneous drafts per target is a specified cardinality**. The Correction and Closure Report’s former assertion that FR-108 required “multiple target-specific persistent drafts” was incorrect and has been corrected. The Technical Alternatives Plan is aligned: a dedicated draft relation can support separate candidate-owned pre-submission state but its target key/uniqueness rule is not selected. A Product Owner decision is not needed to preserve the baseline; one is needed only if a proposed cap/multiplicity introduces user-visible policy beyond it. Technical Lead must choose a data representation that meets the explicit behaviors without silently asserting same-target multiplicity. No draft table is added to the 46-table inventory.

## 4. Other findings: corrected material versus outstanding evidence

| Finding(s) | Current work/evidence | Remaining status or dependency |
|---|---|---|
| HF9A-03–05 | Alternatives Plan §1 retains modular monolith/worker boundaries, ownership interfaces and session/API options; D02–D04 and architecture documents remain proposed. | Hosting/security/session choices, module contract detail, API/client and accessibility evidence remain Technical Lead, Security/Privacy, QA and Platform Operations work. Documentation does not prove runtime properties. |
| HF9A-06 | Alternatives Plan §1 retains conditional persistence alternatives; no schema object selected. | Final persistence cannot be approved while dependent product policies and Technical Lead validation are open. |
| HF9A-09 | Multiple project evidence business requirement retained; association alternatives, candidate/CV version ownership, pair uniqueness and indexing recommendation documented. | Physical association remains unselected; keep 46 tables. A 47th table would require separate design justification and explicit inventory approval. |
| HF9A-12 | Challenge/result-lineage alternatives preserve prior result versions and restricted review data; no new entity selected. | Existing assessment/result cardinalities and candidate-safe/reviewer-only projections need Technical Lead and Security/Privacy review; QA lifecycle evidence required. |
| HF9A-14 | Same-organisation composite role model and server-side authorization recommendation retained; creation/initial-owner policy remains separate and open. | Technical Lead validates constraints and revocation; Security/Privacy and QA evidence; PO-PACK-06–08 remain open for onboarding/roles. |
| HF9A-15 | Evidence plan enumerates access matrix, roles/grants, trusted tenant context, pool reuse, cross-tenant denials and revocation. | No test result or Security/Privacy approval supplied. Security/Privacy, QA, Technical Lead and Platform Operations evidence required. |
| HF9A-16 | OpenAPI plus endpoint/requirement/authorization matrix remains recommended. | Contract matrix and API-owner/TL review are not supplied; PO-dependent behaviors remain conditional; Security/Privacy and QA review required. |
| HF9A-17 | FR-162 remains Should Have in the approved SRS; preference persistence is conditional on release scope. | Product/release scope decision if included; no promotion to Must/MVP or new table. |
| HF9A-18 | Evidence plan covers lifecycle, retention, audit, provider data, backups, logs and deletion. | PO policy plus Security/Privacy/legal and Operations evidence are outstanding; periods remain unset. |
| HF9A-19 | CV processing evidence plan covers upload scope, quarantine, scanning, private storage, reauthorization, retries and provenance. | Scanner/storage/provider configuration, threat review and QA failure-path evidence not supplied. |
| HF9A-20 | Queue alternatives and idempotency, bounded retry, reauthorization, poison-message and expiry-race requirements documented. | Mechanism not selected or demonstrated; Platform Operations and QA recovery evidence remain outstanding. |
| HF9A-21 | Approved lifecycle graph remains unchanged in HF-DB-002 §33.1, workflow design and D07; enforcement alternatives remain proposals. | Technical Lead must validate persisted state/history, uniqueness and concurrency mechanism; QA transition/race tests not supplied. |
| HF9A-23 | Deployment evidence plan names topology, capacity, targets, restore, queue recovery, monitoring, secrets and incident controls. | Platform Operations/product targets and independent QA/Security/Privacy evidence absent. |
| HF9A-11/22 | PO-PACK-02/03 remain open; CV policy and comparison/ranking scope not inferred. | Product Owner decisions, then affected technical/security/QA review. |
| HF9A-13 | PO-PACK-01 is now resolved by Option A; ordinary recruiter assessment/evidence view/download ends after final rejection. | Technical Lead validation, Security/Privacy review of exceptional access/retention, and QA revocation evidence remain pending. Finding is not accepted or closed. |
| HF9A-24 | Diagram proposal/source-render inventory remains as previously verified. No diagram was changed in this correction. | Verification of current files and formal design disposition still required. |

## 5. Product Owner decision and approval dependencies

The [Phase 9A PO Decision Briefs](PHASE-9A-PO-DECISION-BRIEFS.md) record PO-PACK-01 as approved and retain PO-PACK-02/03 as open. The [PO-PACK-01 decision record](PHASE-9A-PO-PACK-01-DECISION-RECORD.md) captures the approved outcome. Organisation creation and initial ownership/permissions are separate PO-PACK-06/07/08 matters and remain open; DB2-OD-017’s approved organisation-level membership/no vacancy-assignment outcome is preserved.

Independent evidence owners and artifacts are enumerated in [Technical Alternatives and Independent Evidence Plan](PHASE-9A-TECHNICAL-ALTERNATIVES-AND-EVIDENCE-PLAN.md) §§2–3. In particular, Security/Privacy, QA and Platform Operations are required to provide actual evidence; documentation alone does not establish isolation, retention, file security, deployment reliability or recovery. The Phase 7B Technical Lead follow-up approval does not cover this Phase 9A proposed design review.

## 6. Outstanding independent evidence checklist

| Finding | Evidence still required | Producer/reviewer | State |
|---|---|---|---|
| HF9A-15 | Approved role/action/tenant matrix; deployed role/grant inventory; transaction-local tenant context and connection-pool reuse tests; cross-tenant negative tests for API, files, cache, workers and support; revocation latency evidence. | Technical Lead, Security/Privacy, QA, Platform Operations | Required; not supplied/run. |
| HF9A-18 | Approved purpose/retention schedule and legal-hold policy; deletion/anonymization dependency map including objects/providers/backups/logs; append-only/tamper test; deletion/restore exercise and residual-data report. | Product Owner, Security/Privacy/legal, Platform Operations, QA | Required; policy/evidence outstanding; durations unset. |
| HF9A-19 | Upload/scoped URL threat review; content/signature/quarantine negative tests; scanner configuration/failure evidence; private storage/key/access proof; worker reauthorization/idempotency tests; provider/subprocessor and provenance review. | Security/Privacy, Platform Operations, QA, Technical Lead | Required; not supplied/run. |
| HF9A-23 | Hosting region/topology/capacity decision; approved SLO/RPO/RTO and owners; timed DB/object restore; queue outage/recovery exercise; tested monitoring/redaction, secrets and incident access; rollback/recovery runbook. | Product/Platform Operations, Technical Lead, Security/Privacy, QA | Required; not supplied/run. |
| HF9A-07/08 | Constraint semantics, concurrency and every write path validated against PostgreSQL; both-CV and no-CV branches, mismatch and partial-pair negative tests. | Technical Lead and QA | Required; no DB execution/test result in this task. |
| HF9A-16/20/21 | Complete API contract matrix; queue/retry/idempotency/expiry race proof; application transition and uniqueness concurrency tests. | API owner, Technical Lead, QA, Platform Operations | Required; design recommendations exist, evidence absent. |

## 7. Validation and disposition

Non-destructive checks completed:

- HF-DB-002 v1.5 contains **46** table-definition subsections in the table-definition range; its §34.2 states the 46-table group inventory. HF-DB-MAP-001 v2.0 §6 contains **46** physical-table mapping rows.
- D01–D12 each have exactly one source SVG, rendered SVG and PNG; all SVGs parse as XML, each source/rendered SVG pair is byte-identical, and all PNG signatures are valid. D00 contact-sheet PNG signature is valid. D09–D11 are subsequently updated for PO-PACK-01, with rendered outputs regenerated; see the decision record and diagram index.
- Local Markdown link targets were checked in eight affected/new documents: **0 missing internal targets**.
- `git diff --check` passes. Git emitted only existing LF-to-CRLF conversion notices for working-copy documents.
- HF-SRS-001 v2.0 was not edited. HF-US-001 v2.1 was produced as a controlled change recording the explicit PO-PACK-01 decision; v2.0 is superseded for that correction. No DDL, migration, database execution, application code or runtime test was produced.

These checks establish document structure and file integrity only; they do not validate PostgreSQL enforcement, runtime behavior, security controls or external review evidence.

**Recommendation: Not Approved.** HF9A-07/08 are corrected at specification level, not technically validated. HF9A-10 wording is reconciled. The other open design and evidence findings remain as shown above. Submit this material for independent verification and formal Technical Lead disposition; do not treat this report as approval or implementation authorization.
