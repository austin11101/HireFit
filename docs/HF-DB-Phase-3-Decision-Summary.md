# HireFit — Phase 3 Decision Summary

| Document information | Details |
|---|---|
| Document ID | HF-DB-P3-005 |
| Version | 1.0 |
| Status | Decision package — pending Product Owner and reviewer decisions |
| Date | 13 November 2026 |
| Baseline | HF-DB-001 v2.1; HF-DB-002 v1.2; HF-DB-003 v1.1; HF-DB-004 v1.1 |

## 1. Executive summary

HF-DB-002 v1.2 is the current authoritative **working draft**, not an approved implementation baseline. Two material conflicts should be resolved before the full ERD: project evidence cardinality and project name/description requiredness. This package recommends a relational multi-evidence association if the approved one-to-many logical requirement stands, and nullable project name/description with lifecycle-specific application validation. These are recommendations for review, not decisions made on behalf of approvers.

## 2. Decisions requested

1. **DB2-OD-030:** choose one primary evidence reference or multiple evidence links. Recommended: preserve multiple evidence links through a relational association, accepting a 47th table or an explicitly approved restructuring. This blocks the final accurate ERD.
2. **DB2-OD-031:** choose requiredness and validation stage. Recommended: nullable fields in storage, accept partial extraction, expose incompleteness, and define assessment eligibility in the application. This does not block relationship drawing but blocks final schema/API implementation.
3. Review the full open decisions and reviewer routing in [the Phase 3 Open Decision Review Register](HF-DB-Phase-3-Open-Decision-Review-Register.md).

## 3. Remaining decisions by reviewer

- **Product Owner:** reapplication/withdrawal; recruiter access after withdrawal; result visibility; sharing scope; score fields; edit history; self-assessment source scope; file deduplication; MFA; recruiter notes; account closure; organisation verification; lifecycle values; retention; audit retention; recovery objectives; project evidence cardinality and field requiredness.
- **Technical Lead:** UUID generation; taxonomies/catalogues; candidate edit workflow; search/vector; recruiter assignment; polymorphic retention; recovery/migration/release/index strategy; assessment correction; composite FK/index/delete-action validation; exact RLS/role implementation.
- **Security/Privacy:** RLS coverage and context; audit integrity/retention; application withdrawal access; candidate result disclosure; sharing authorization; deduplication privacy; MFA and recovery; account closure/retention; project evidence confidentiality; data-access and deletion safeguards.
- **Joint:** see DB2/DB3/DB004 crosswalk in the register. No unresolved decision has been approved by this package.

## 4. ERD and implementation gates

**Blocks final accurate ERD:** DB2-OD-030 and validation of the exhaustive FK/composite/cardinality/optionality matrix. A draft may be generated only after explicitly choosing and labelling the evidence assumption.

**Can remain open during a labelled draft ERD:** project field nullability, 35/11 classification, UUID strategy, RLS/roles, lifecycle transitions, retention periods, audit controls, MFA, deduplication, search/vector, recovery objectives, indexes/delete actions, migration release process and other policies that do not change current relationship topology. Some options (notes, assignment, catalogue, verification, edit history, typed retention) become ERD-blocking if selected and introduce entities/edges.

**Blocks implementation or baseline approval:** project evidence and fields; exact FKs/unique/composite constraints, FK actions and indexes; ownership and application access contracts; RLS/roles; lifecycle validation; retention/deletion; UUID strategy; score result fields; operational backup/recovery; and migration/release controls.

## 5. ERD readiness

The 46 table definitions provide a sound starting point, but the relationship summary is not an exhaustive validated edge list and project evidence multiplicity remains open. The 35/11 classification is unverified but does not alter the 46 listed names. Polymorphic retention/operational references should be annotated rather than drawn as false FKs. See [the ERD Readiness Assessment](HF-DB-Phase-3-ERD-Readiness-Assessment.md).

## 6. Review artefacts and change boundary

- [Project Evidence Design Decision](HF-DB-Phase-3-Project-Evidence-Design-Decision.md)
- [Project Information and Validation Decision](HF-DB-Phase-3-Project-Information-Validation-Decision.md)
- [Open Decision Review Register](HF-DB-Phase-3-Open-Decision-Review-Register.md)
- [ERD Readiness Assessment](HF-DB-Phase-3-ERD-Readiness-Assessment.md)

Only these five Phase 3 review artefacts were created. HF-DB-001/002/003/004, ERD files, diagrams, migrations and application code were not modified. Existing working-tree changes were preserved. No commit, push or ERD generation occurred. The package stops here pending explicit Product Owner/reviewer decisions and authorization for a later documentation revision.
