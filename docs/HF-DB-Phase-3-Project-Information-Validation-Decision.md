# HireFit — Project Information and Validation Decision

| Document information | Details |
|---|---|
| Document ID | HF-DB-P3-002 |
| Version | 1.0 |
| Status | Decision review — pending Product Owner and Technical Lead review |
| Date | 13 November 2026 |
| Baseline | HF-DB-001 v2.1; HF-DB-002 v1.2; HF-BR-001; HF-DC-001; HF-ME-001 |

## 1. Conflict

HF-DB-001 §9.2 allows `project_name` and `project_description` to be missing. HF-DB-002 v1.2 §7.6 marks both `NOT NULL` (DB2-OD-031). HF-BR-001 §8.2 and HF-DC-001 §6 preserve incomplete/uncertain evidence and say missing evidence is not proof of no experience. Imported CV text can be partial, ambiguous, or lack a formal project title.

## 2. Lifecycle considerations

An extraction may identify a project fragment before the candidate confirms or enriches it. A project record can therefore be useful with neither a formal name nor a full description, provided it has stable UUID identity, exact CV-version ownership, provenance/source type, uncertainty/confidence handling and appropriate assessment eligibility. Later candidate edits should enrich the record while retaining its source provenance. A completed assessment must preserve the inputs it actually used.

Matching can use role, contribution, dates, technologies and linked evidence when available. If evidence is insufficient, the result should be uncertain/not assessable or report coverage limitations; it must not be silently converted into a negative score or a claim of no experience. Product rules must define whether a minimum is required for a particular assessment stage.

## 3. Alternatives

| Option | Database rule | Application/API rule | Consequence |
|---|---|---|---|
| A — Require both at record creation (current physical draft) | Both `NOT NULL` | Reject partial extraction/create; require title and description immediately | Simple queries, but may discard valid partial evidence and conflicts with logical model. |
| B — Permit both to be null; validate by workflow state (recommended) | Nullable columns; retain structural/FK/date/source constraints | Accept partial extraction and candidate edits; expose completeness; apply stage-specific validation and assessability rules | Preserves incomplete evidence; adds explicit application states/validation and requires assessment behavior. |
| C — Name required, description optional | Name `NOT NULL`, description nullable | Require a generated or candidate-supplied title | Better display labels, but invented titles may misrepresent source and does not fully address incomplete extraction. |

## 4. Recommendation

Recommend Option B as the consistent logical/physical approach, subject to Product Owner approval. Do not create fake project names to satisfy storage. Keep database validation for type, provenance, same-version references and date consistency; use API/application validation for stage-specific completeness, candidate confirmation and assessment eligibility. Both layers should enforce rules that are genuine invariants, while the database should not encode subjective “enough description” judgments.

The Product Owner must decide when a project is sufficiently complete for candidate confirmation or assessment. The Technical Lead must specify API validation and how incomplete projects appear in matching and snapshots. This decision does not change ERD cardinality or table count, so it is nonblocking for drawing relationships; it blocks final schema approval and implementation of the project columns/validation contract.

