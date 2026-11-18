# HireFit — Phase 5C Application Lifecycle and Access Matrix

| Document information | Details |
|---|---|
| Document ID | HF-DB-P5C-002 |
| Version | 1.0 |
| Status | Product Owner policy decisions recorded — technical and Security/Privacy review pending |
| Date | 13 November 2026 |
| Baseline | HF-DB-002 v1.2 §§13, 14, 21, 24; HF-API-001 v2.0 §11; HF-SEC-001 v2.0 §§8, 13, 15 |

This matrix reflects Product Owner decisions approved 13 November 2026, but technical enforcement and Security/Privacy review remain pending. “Candidate” means the candidate who owns/submitted the application. “Recruiter” means an authenticated active member with required permissions of the receiving organization. The matrix is not implementation authorization.

| Application/vacancy state | Candidate permissions (proposed) | Recruiter permissions (proposed) | Restricted retention/security access | Prohibited or gated operations |
|---|---|---|---|---|
| Draft / not submitted | View/edit own draft and selected CV before submission; draft deletion subject to product rules. | No candidate/application access. | Operational processing only as required for owned draft; audit restricted. | No recruiter listing, download or assessment. |
| Submitted (`submitted`); vacancy accepting | View own application/snapshot; may withdraw; view approved status and, if available, controlled own-application assessment summary. | Read only application-authorized data and exact submitted CV/version; may update permitted status and create assessment from application context. | Restricted access only for approved purpose. | No unrelated CVs/private assessments, cross-organization access, candidate-data edits or arbitrary-ID assessment inputs. |
| Under review (`under_review`) | View status; may withdraw; see only approved assessment summary for own application. | Continue scoped review/assessment while application remains active. | Same restricted basis. | No recruiter-only or security/moderation disclosure; no invalid transition. |
| Shortlisted (`shortlisted`) | View status; may withdraw; candidate-visible assessment summary remains scoped to own application. | Continue scoped review under active application purpose. | Same restricted basis. | No unrelated data or access outside organization/permission. |
| Offer pending (`offered`, awaiting candidate response) | View offer/status and own assessment summary; accept or decline through approved workflow. | Ordinary review continues pending response; cannot treat offer as terminal until candidate responds. | Same restricted basis. | Pending offer remains an active application and blocks another application to same vacancy. |
| Accepted / declined (`accepted`, `declined`) | View own final outcome/history and approved assessment summary, subject to retention/account access. | Final outcome ends ordinary recruiter assessment/review access under the approved terminal-state policy; access for retained records only if separately authorized. | Approved restricted purpose and role; audit access. | No new assessment/recruitment use of closed record. |
| Rejected (`rejected`, final) | View own outcome/history and approved summary subject to retention/account-access policy; correction/challenge route. | Final rejection ends ordinary recruiter assessment and review access. | Retained records only through specifically authorized role/purpose; auditable. | No ordinary review or new assessment after final rejection. Reconsideration requires organization formally reopening vacancy or authorizing reconsideration. |
| Withdrawn (`withdrawn`, terminal for that application) | View own withdrawal, status history and approved assessment summary subject to retention/account-access policy; may submit a new application only if vacancy accepts. | Ordinary viewing, download, new assessment and recruitment use immediately revoked. | Retained snapshots/assessments/status history are not automatically deleted; restricted approved-purpose access only, auditable and not reusable for another assessment. | Do not reactivate old application; new application does not restore access to it. |
| Vacancy closed/paused/filled/expired | View own existing application/history; no new submission unless vacancy is formally reopened and accepts applications. | Vacancy closure alone does not revoke ordinary recruiter access to existing applications still under active review. Rejected/withdrawn state rules continue to apply. | Restricted access as approved if records are retained. | No new submission while not accepting. Closure does not itself delete records or revoke access to active-review applications. |
| Reapplication after withdrawal (new row) | If vacancy accepts, submit with new application ID, immutable snapshot, independent status and assessment history. | Access only to new application under its own authorization; withdrawn application remains inaccessible for ordinary review. | Old retained record only under approved restricted purpose. | Do not reactivate/overwrite old row or attach new assessment to old snapshot. |
| Outside-application sharing in MVP | No general-purpose grant creation/use in MVP. Application access remains available under its independent rules. | No access through general-purpose sharing feature in MVP. | Existing grant records, if any, handled under separately approved policy; no new capability enabled. | Submission never creates a grant; no sharing entity/table is added or removed by this decision. |
| Future sharing grant expired/revoked (future capability) | View own grant history as policy permits. | No future access under that grant; application access may independently continue if separately authorized. | Audit record retained under future approved policy. | No read/download based only on expired/revoked grant. |
| Account closed / privacy request | Access follows authenticated closure workflow; request status/export as applicable. | Access depends on active application purpose and closure/retention decision; old membership alone grants no general access. | Compliance/privacy roles only under approved policy. | No blanket cascade deletion; no retained-record access without basis. |

## 1. Cross-cutting authorization checks

Every recruiter operation must verify authentication, active organization membership, permission, organization-to-application relationship, application status/purpose, candidate-data scope, withdrawal/revocation restrictions and exact snapshot/version. Check authorization at every list/read/download/assessment/background-job boundary. Do not rely on a UUID, application status alone or RLS tenant variable alone. These enforcement mechanisms remain subject to Technical Lead validation; RLS and restricted-retention access require Security/Privacy review.

RLS remains proposed defense in depth: HF-DB-002 v1.2 §21 and HF-DB-003 v1.1 §§9–10 call for ownership-specific policies and transaction-local tenant context; exact policies and coverage remain pending. Candidate and recruiter access need separate policy branches or tightly controlled service/function paths. The Product Owner policy does not approve any RLS policy or implementation.

## 2. Approved Product Owner decisions and pending validation

- DB2-OD-002/DB3-OD-007: Product Owner approved 13 November 2026; TL must validate status transition mapping, transactional uniqueness/concurrency and idempotent retry behavior.
- DB2-OD-009: Product Owner approved 13 November 2026; TL and Security/Privacy reviews pending for per-boundary revocation and restricted retained access.
- DB2-OD-010: Product Owner approved 13 November 2026; TL and Security/Privacy review pending for response projection and disclosure boundary.
- DB2-OD-011: Product Owner approved 13 November 2026; sharing outside applications is deferred from MVP; future activation requires new PO authorization and Security/Privacy review.

