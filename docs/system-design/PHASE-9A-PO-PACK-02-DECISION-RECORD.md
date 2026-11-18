# HireFit — PO-PACK-02 Decision Record

**Decision:** CV requiredness and no-CV assessment behaviour  
**Decision-maker:** Product Owner  
**Date:** 18 November 2026  
**Status:** Product Owner decision recorded; documentation reconciliation completed; technical validation, Security/Privacy review and QA acceptance pending

## Approved outcome

CV submission is optional at application submission, but a supplied and validated CV is mandatory before a recruiter application can enter assessment.

1. A candidate may submit an otherwise eligible application without attaching a CV.
2. An application without a supplied CV is identifiable as awaiting CV evidence and remains ineligible for assessment.
3. Once a CV is supplied and validated, the application may become eligible for assessment, subject to all other assessment prerequisites.
4. The exact CV version used for assessment must be recorded and retained as assessment provenance.
5. A later CV upload must not silently replace or alter the CV version used in an existing assessment.

The awaiting-evidence indication is not a new application lifecycle status. Existing application states and transitions remain unchanged.

## Rationale

This preserves access to application submission for candidates without a currently supplied CV while ensuring recruiter assessment uses a validated, version-specific CV and other required evidence.

## Reconciliation record

- HF-SRS-001 v2.1 updates FR-109, FR-128 and FR-139 and removes CV submission/eligibility from the open-decision list; additional supporting documents remain a separate open question.
- HF-US-001 v2.2 updates US-049, US-050 and the open-decision list.
- HF-DB-001, HF-DB-002, HF-DB-003 and HF-DB-004 clarify that application CV references may be absent before CV evidence is supplied, but assessments require a complete validated CV/version pair. Exact constraints and write-path enforcement remain Technical Lead work.
- HF-API-001 and HF-ARCH-001 align submission, CV upload/validation and assessment initiation behavior.
- D09/D10 reflect the CV evidence gate. D11 does not depict this application/assessment workflow and remains an authorization-boundary diagram.
- The 46-table working inventory is unchanged. No new entity, table, lifecycle state, DDL or migration is approved by this record.

## Approval boundaries

This resolves Product Owner policy only. It does not constitute Technical Lead validation, Security/Privacy approval, QA acceptance, schema/ERD approval or implementation authorization. Technical Lead must validate ownership, snapshot equality, constraint/trigger concurrency and all assessment write paths. Security/Privacy review remains separate. QA must test submission without a CV, CV upload and validation, assessment blocking, eligibility after validation and preservation of earlier assessment provenance.

**Technical Lead validation:** Pending.  
**Security/Privacy review:** Pending.  
**QA acceptance:** Pending.  
**Implementation authorization:** Not granted.
