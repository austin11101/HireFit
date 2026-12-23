# Recruiter user story validation

## Scope

Local synthetic prototype review against HF-US-001 v2.2 and HF-SRS-001 v2.1. This report records implementation and test coverage, including remaining gaps. Formal acceptance remains pending.

The latest reconciliation is recorded in the [workflow matrix](RECRUITER-WORKFLOW-TRACEABILITY.md), [implementation report](RECRUITER-WORKFLOW-IMPLEMENTATION-REPORT.md) and [test report](RECRUITER-TEST-ACCEPTANCE.md). Organisation and vacancy histories, scoped reporting and structural disclosure controls have been improved. Withdrawal now requires explicit confirmation.

## Coverage

| Story | Current coverage |
|---|---|
| US-035 | Open policy. Organisation creation and initial ownership remain unresolved. |
| US-036 | Partial. Scoped organisation name editing, validation and audit implemented. Other organisation details remain unavailable. |
| US-037–038 | Partial. Scoped directory available. Membership request, invitation and permission policy remain open. |
| US-039 | Deferred under DB2-OD-027. |
| US-040–041 | Partial. Draft creation, editing, validation, version snapshots and tenant checks implemented. Additional vacancy fields remain limited. |
| US-042 | Partial. Local rule-based suggestions retain source description and require explicit confirmation. Extraction quality and richer project criteria need validation. |
| US-043–045 | Partial. Publish, close, archive, permission-gated reopen, details, status filtering and visible counts implemented. Broader publication eligibility needs validation. |
| US-052–054 | Discovery and search remain blocked by unresolved visibility boundaries. Individual application assessment uses validated CVs and version snapshots. |
| US-055, US-057 | Partial. Individual results, scoped synthetic evidence and access audit available. Secure original document access and evidence verification remain unimplemented. |
| US-056, US-063 | Paused under PO-PACK-03. |
| US-058–059 | Separate shortlist entries, duplicate prevention, removal and actor audit implemented. Shortlisting does not change application status. |
| US-060 | Partial. Status validation, audit history, notifications, offer deadlines, extensions, responses, expiry, permission-gated cancellation and linked reconsideration implemented. Expiry runs on workspace access or via the demo command. Independent acceptance and production scheduling remain pending. |
| US-061 | Deferred under DB2-OD-025. |
| US-062, US-064 | Partial. Evidence scores, coverage and limitations displayed. |
| US-065–067 | Partial. Visible metrics and individual history available. Dedicated search and interview counts remain unavailable. |
| US-068–070 | Partial. Scoped in-app application notifications and read state implemented. Other account events and delivery channels remain incomplete. |
| US-071 | Partial. Candidate discovery opt-in/out is persisted and audited. Discovery remains disabled pending the visibility decision. |

## Validation

The isolated PostgreSQL suite covers vacancy lifecycle, cross-organisation denial, independent shortlist behaviour, status reasons, offers, expiry, withdrawal and reconsideration, consent, audit and cancellation permissions. Frontend tests cover filtering and metrics. TypeScript and Docker production builds are checked separately.

## Boundaries

Public demo identities are unsuitable for production. Demo capabilities are illustrative and do not settle organisation ownership or detailed role policy. No production security, QA acceptance or schema approval is implied. Use fictional data only.
