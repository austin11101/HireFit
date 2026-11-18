# HireFit — PO-PACK-01 Decision Record

**Decision:** Final recruiter assessment access after rejection  
**Decision-maker:** Product Owner  
**Date:** 17 November 2026  
**Status:** Product Owner decision recorded and documentation reconciliation completed; Technical Lead validation, Security/Privacy review and QA acceptance pending

## Approved outcome

**Option A — Revoke ordinary recruiter assessment access after final rejection.**

When an application reaches final rejection:

1. Ordinary recruiter review access to the application assessment and its supporting assessment evidence ends.
2. Recruiters must no longer view or download that material through ordinary recruitment workflows.
3. Exceptional audit or legal access must be independently authorised and is not ordinary recruiter access.
4. This decision establishes no retention, deletion or legal-hold period.
5. Candidate access to the candidate's own permitted assessment summary remains governed by the separately approved candidate-access policy.
6. Withdrawal remains a distinct lifecycle event with its existing approved access-revocation rules.

## Rationale

This establishes a least-privilege boundary after final rejection, avoids continued ordinary recruiter access, and separates access revocation from retention and deletion.

## Reconciliation scope

- HF-US-001 §20 item 11 and the US-050 note are reconciled through controlled revision HF-US-001 v2.1. HF-SRS-001 v2.0 remains unchanged.
- HF-DB-001, HF-DB-002, HF-DB-003, HF-DB-004, HF-API-001 and HF-ARCH-001 working access/lifecycle statements are updated to this policy.
- D09, D10 and D11 proposal sources and rendered outputs reflect the access boundary.
- Security/tenant-isolation design, the access matrix, audit rules and test scenarios are updated or listed as validation work.

## Approval boundary and follow-up

This record resolves Product Owner policy only. It does not constitute Technical Lead validation, Security/Privacy approval, QA acceptance, schema/ERD approval or implementation authorization. Technical Lead must validate enforcement across requests, downloads, issued links, caches and queued work. Security/Privacy must review exceptional audit/legal access and retained-record purposes. QA must provide positive/negative access and revocation evidence. Retention, deletion and legal-hold periods remain separate open decisions.

**Product Owner decision:** Option A — received explicitly in project conversation on 17 November 2026.  
**Technical Lead validation:** Pending.  
**Security/Privacy review:** Pending.  
**QA acceptance:** Pending.  
**Implementation authorization:** Not granted.
