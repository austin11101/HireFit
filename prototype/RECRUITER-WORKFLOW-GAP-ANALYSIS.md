# Recruiter workflow gap analysis

## Scope and authority

Review of the existing local synthetic prototype against HF-SRS-001 v2.1, HF-US-001 v2.2, PO-PACK-01/02 and the recorded PO-PACK-03 restriction. See the [coverage matrix](RECRUITER-WORKFLOW-TRACEABILITY.md). Existing prototype tables and endpoints are illustrative and do not establish approved physical design or production authority.

## Correction outcome

The [implementation report](RECRUITER-WORKFLOW-IMPLEMENTATION-REPORT.md) records the completed corrections and remaining gates. Organisation and vacancy history, scoped reporting, assessment provenance and disclosure checks were improved. Withdrawal now requires explicit confirmation. The table below records the initial gap classification and remains as review evidence. See the [test report](RECRUITER-TEST-ACCEPTANCE.md) for executed checks.

| Workflow | Gap | Class | Disposition |
|---|---|---|---|
| RW01 Dashboard | Visible metrics, empty/error states and links need explicit acceptance | A/E | Reconcile counts with authorised workspace data and test |
| RW02 Organisation | Name only; no organisation history UI | A/B | Expose permitted existing audit safely; further fields need contract |
| RW02a Onboarding | Ownership creation, recovery, last-owner and suspension policy unresolved | C | Decision brief; no inferred ownership |
| RW03 Membership | Read-only directory; no approved detailed onboarding, invitations, roles or revocation rules | C/B | Prepare policy and contract proposals; do not implement new roles |
| RW04 Vacancy | Basic title/description/requirements supported; richer structured fields incomplete | A/B | Validate supported fields; document additional data needs |
| RW05 Extraction | Heuristic suggestions only, no durable processing/retry status or method version | B/F | Keep unconfirmed suggestions distinct; propose persistence/processing contract |
| RW06 Publication | Lifecycle present; version history view and closure edge cases need verification | A/E | Test active applications and offers survive closure; expose existing snapshots if authorised |
| RW07 Discovery | Consent stored, exact visible fields and post-application rules unresolved | C/F | Keep search disabled; decision brief and privacy review |
| RW08 Applications | Core transitions, offers and exceptions present; permission revocation and edge cases need testing | A/E/F | Exercise API negatives, terminality, history and notifications |
| RW09 Assessment | Synthetic evidence, pinned CV and requirement snapshots; provenance and sensitive access require verification | A/E/F | Test historical immutability, missing CV and rejection denial; secure files unavailable |
| RW10 Shortlist | Independent membership with audit; eligibility and duplicate/concurrency checks need verification | A/E | Test add/remove, cross-tenant denial and status independence |
| RW11 Reporting | Visible counts and individual audit; no dedicated history search, assessment failure reporting or full offer analytics | A/B/F | Use scoped existing events only; avoid evidence payloads |
| RW12 Notifications/settings | In-app submission/status messages; other events and read/unread completeness limited; settings read-only | A/B/D | Preserve FR-162 Should Have; channels and delivery policy remain open |

## Security and privacy

Public demo tokens cannot establish production identity or session security. The prototype uses actor-level organisation and capability flags; this cannot prove membership revocation or role-policy compliance. Reject/withdraw/cancel must deny ordinary recruiter evidence and assessment access on every route. There are no real document URLs; secure document access, retention, legal holds and independent Security/Privacy review remain outstanding. Use fictional data only.

## Scope boundaries

PO-PACK-01 revokes ordinary recruiter assessment and evidence access after rejection. PO-PACK-02 permits submission without CV and requires a validated, pinned CV before assessment. PO-PACK-03 pauses comparison and ranking. Shortlisting is independent of status. Verification and recruiter notes remain deferred under DB2-OD-027 and DB2-OD-025. Interview automation is outside MVP.

## Approval boundary

No new migration, physical schema change or persistent domain model is authorised by this task. Where existing prototype capabilities cannot represent the requirement safely, document the contract and data dependency for separate approval. Production authentication, legal retention, role policy, discovery visibility and independent QA/security approval remain outstanding.
