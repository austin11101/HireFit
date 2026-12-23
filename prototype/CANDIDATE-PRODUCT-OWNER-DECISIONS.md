# Candidate experience Product Owner decisions

Only unresolved product choices are listed. Technical mechanisms and independent review are tracked separately. Source — [decision pack §12](../docs/HF-DB-Phase-5A-Remaining-Product-Owner-Decisions.md) and HF-SRS-001 §20 / HF-US-001 §20. Options remain proposals.

| ID | Question and rationale | Workflows and implications | Privacy / dependency / can work proceed |
|---|---|---|---|
| PO-PACK-03 | Resolve SRS FR-138 vs US-056 comparison priority and role limits | CWF-11; same-vacancy comparison or defer; ranking separately explicit | Fairness and disclosure risk. Individual assessments proceed; comparison and ranking paused pending PO and research. |
| PO-PACK-06 | Who may register as recruiter, invite or approve membership? | CWF-01/13; invitation-only vs request and approval | Prevent unauthorised access; depends on 07/08. Candidate-only planning can proceed. |
| PO-PACK-07 | Who creates an organisation and receives initial ownership? Approved sources conflict | CWF-01/13; assisted onboarding vs controlled self-service | Ownership takeover risk; resolve with 06/08. No first-owner assumption. |
| PO-PACK-08 | Which organisation roles and capabilities are permitted? | CWF-07–11/13; define minimal capabilities and delegation | Access and revocation boundary; membership is already approved, vacancy assignment deferred. Existing policy planning proceeds. |
| PO-PACK-09 | Which fields can be discovered, by whom, and what happens after application or withdrawal? | CWF-13/14; minimal opt-in vs granular fields; separate CV access | Sensitive profile exposure; Privacy review before discovery. Application-scoped work can proceed independently. Invitations need their own policy. |
| PO-PACK-11 | Who can access cancelled application records? | CWF-10/11; restricted purpose-bound access vs no ordinary access | Depends on 13 and roles; cancellation rules already settled, access policy remains open. |
| PO-PACK-12 | May assessment reports be exported or shared externally? | CWF-11; account-only vs controlled export | Copies cannot be reliably revoked. PDF is Should; summary work can proceed. |
| PO-PACK-13 | What purpose-specific retention, deletion, closure and legal hold rules apply? | CWF-03/09/11/13; record-specific schedule and hold controls | Privacy/legal input required before real data use; technical planning can proceed without durations. |
| PO-PACK-14 | Which users require MFA and what recovery/lockout policy applies? | CWF-01; risk-based vs broader mandatory cohorts | Security review needed; basic identity contract design can proceed. |
| PO-PACK-15 | Who governs taxonomies and semantic search? | CWF-04/06/07/11; curated catalogues vs reviewed expansion | Bias and provenance; title search planning proceeds without a vector provider. Comparison stays separate. |
| PO-PACK-16 | Which notification channels and service/recovery targets apply? | CWF-12; in-app vs additional channels, delivery and operations targets | Limit sensitive payloads; Operations and Privacy input. FR-162 preferences remain Should. In-app acceptance planning proceeds. |
| PO-PACK-17 | When does monetisation enter scope? | Commercial launch; defer or define payer and launch model | No payment data or billing implied. No candidate workflow dependency. |

PO-PACK-01 approves revocation of ordinary recruiter assessment/evidence access after final rejection. DB2-OD-009, approved 13 November, immediately revokes ordinary recruiter review on withdrawal. The earlier interim uncertainty is superseded. Cancellation access remains open under PO-PACK-11. PO-PACK-02 approves optional CV submission and mandatory validated CV before assessment. PO-PACK-04/05 are settled by the approved baseline. PO-PACK-10 is conditional on retention/account policy. DB2-OD-020 permits owned or explicitly authorised shared JDs, and DB2-OD-030/031 settle multiple project evidence and nullable project fields. No new approval is inferred.

## Interim boundaries

- PO-PACK-03 remains open on the FR-138 / US-056 conflict. No comparison, ranking, leaderboard or ranking-based recommendations while paused. Individual assessments remain permitted.
- PO-PACK-06/07/08 remain open for registration, first ownership and capabilities. Organisation membership and permissions are approved at the organisation level; no vacancy assignment or automatic first-owner grant is inferred.
- PO-PACK-09 keeps candidate discovery disabled. A preference is not a grant to view CVs, profiles or assessment evidence. General-purpose sharing is deferred. Invitations are future only and require separate decisions.
- PO-PACK-11 leaves cancelled-record access open. PO-PACK-12 leaves export/sharing open, and PDF download remains Should.
- PO-PACK-13 leaves retention, deletion, legal holds and backups open. No period or permanent preservation rule is selected.
- PO-PACK-14 leaves MFA cohorts, recovery and lockout policy open. Basic identity contract design can proceed with Security review.
- PO-PACK-15 leaves taxonomy and semantic search governance open. Basic published vacancy browsing can proceed without semantic search.
- PO-PACK-16 leaves channels and service targets open. FR-162 preferences remain Should. PO-PACK-17 leaves monetisation open, with no billing implementation implied.

Technical Lead decisions on version selection, idempotency, storage and workers are separate from these product choices. Security/Privacy, Legal where relevant, Operations and QA provide independent evidence.


## Final reconciliation boundaries

Assessment version selection after an intervening vacancy edit remains open for clarification. The original submission version, confirmed version actually assessed and subsequent revisions are distinct.

In-platform candidate summary access and authorised recruiter access to application-scoped evidence are separate from report download/export, external report sharing, CV download and external CV sharing. Check file permissions separately. FR-058 PDF download is Should; PO-PACK-12 remains open for export/sharing and PO-PACK-09 remains open for discovery. General-purpose sharing is deferred under DB2-OD-011. No additional disclosure rights are granted.

Under approved DB2-OD-009, withdrawal immediately revokes ordinary recruiter review of the withdrawn application. Preserve immutable application/status history and pinned assessment versions. Retained history requires separate purpose-bound retention/compliance authorization and cannot support new assessments or other recruitment use. CV delivery requires its own current authorization at download. Existing candidate sharing grants remain independent. No universal result-view or evidence-download rule follows from withdrawal. See the [outcome matrix](CANDIDATE-FINAL-CORRECTION-REPORT.md). No retention period or implementation authorization is established.

