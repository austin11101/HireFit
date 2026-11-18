# HireFit System Design — Initial Review Set

**Status:** Conceptual proposals for Product Owner, Technical Lead and Security/Privacy review; not approved implementation specifications.

## Detailed design documents

- [Detailed system architecture](DETAILED-SYSTEM-ARCHITECTURE.md)
- [Backend component design](BACKEND-COMPONENT-DESIGN.md)
- [Frontend architecture](FRONTEND-ARCHITECTURE.md)
- [Logical domain model](LOGICAL-DOMAIN-MODEL.md)
- [Proposed database design](PROPOSED-DATABASE-DESIGN.md)
- [CV processing](CV-PROCESSING-DESIGN.md)
- [Matching and assessment engine](MATCHING-AND-ASSESSMENT-ENGINE-DESIGN.md)
- [Application workflow](APPLICATION-WORKFLOW-DESIGN.md)
- [Security and tenant isolation](SECURITY-AND-TENANT-ISOLATION-DESIGN.md)
- [Deployment architecture](DEPLOYMENT-ARCHITECTURE.md)
- [Design decision register](DESIGN-DECISION-REGISTER.md)
- [Diagram index](DIAGRAM-INDEX.md) — D00 contact sheet, D01–D12 sources, rendered SVG/PNGs, requirements traceability and review dependencies.
- [Phase 8B execution and validation report](PHASE-8B-EXECUTION-AND-VALIDATION-REPORT.md)
- [Phase 9A Technical Design Review Report](PHASE-9A-TECHNICAL-DESIGN-REVIEW-REPORT.md) — independent review recommendation and design-area assessment; no formal Technical Lead decision recorded.
- [Phase 9A Technical Design Findings Register](PHASE-9A-TECHNICAL-DESIGN-FINDINGS-REGISTER.md) — uniquely identified findings, corrections, decisions and approval dependencies for D00–D12 and working specifications.
- [Phase 9A Correction and Closure Report](PHASE-9A-CORRECTION-AND-CLOSURE-REPORT.md) — corrections produced, proposed closure dispositions and revised recommendation.
- [Phase 9A Technical Alternatives and Independent Evidence Plan](PHASE-9A-TECHNICAL-ALTERNATIVES-AND-EVIDENCE-PLAN.md) — technical options, trade-offs, recommendations and evidence owners.
- [Phase 9A Remaining Corrections and Decision Preparation](PHASE-9A-REMAINING-CORRECTIONS-REPORT.md) — assessment integrity and FR-108 reconciliation, remaining finding/evidence status and approval boundary.
- [Phase 9A Product Owner Decision Briefs](PHASE-9A-PO-DECISION-BRIEFS.md) — PO-PACK-01/02 decisions recorded; PO-PACK-03 and separate organisation creation/initial permission questions remain open.
- [Phase 9A PO-PACK-01 Decision Record](PHASE-9A-PO-PACK-01-DECISION-RECORD.md) — explicit approval, scope and separate technical/security/QA gates.
- [Phase 9A PO-PACK-02 Decision Record](PHASE-9A-PO-PACK-02-DECISION-RECORD.md) — optional CV submission, mandatory supplied/validated CV before assessment, and immutable assessment-version provenance.
- Phase 8B-R correction report: no corresponding report file is present in the current repository; corrections visible in current design documents remain proposed pending formal review.

## Initial conceptual documents

1. [System context](SYSTEM-CONTEXT.md) — actors, external dependencies, interactions and trust boundaries.
2. [High-level architecture](HIGH-LEVEL-ARCHITECTURE.md) — maintainable MVP boundaries and component diagram.
3. [Initial domain model](INITIAL-DOMAIN-MODEL.md) — conceptual entities and relationships; not a physical schema.
4. [Initial data architecture assessment](INITIAL-DATA-ARCHITECTURE.md) — ownership, tenancy, documents, versioning and lifecycle constraints.
5. [Design decisions](../OPEN-DESIGN-DECISIONS.md) — alternatives, initial recommendations and approval state.

Confirmed Product Owner requirements are labeled as requirements; proposed architecture choices remain proposals. Security-sensitive paths need independent review. D06 maps the complete 46-table HF-DB-002 v1.5 inventory and selected relationship paths, marking unresolved physical choices; it is not an authoritative ERD. No deployable microservice decomposition or migration is established here.
