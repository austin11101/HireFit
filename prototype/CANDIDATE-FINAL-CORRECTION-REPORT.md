# Candidate experience final correction report

**Disposition** — Ready for Product Owner documentation review and acceptance consideration. The clarified withdrawal policy is recorded. Implementation remains unauthorised. Technical enforcement, Security/Privacy, QA, Platform Operations and ERD approval remain separate gates.

## Authority and source review

- [HF-SRS-001](../docs/SoftwareRequirementsSpecification.md) v2.1 §§5.6–5.7 and FR-110 define lifecycle, active applications and access boundaries.
- [HF-US-001](../docs/User%20StoriesandAcceptanceCriteria.md) v2.2 US-049 criteria 7, 10–12 and US-051 criteria 1–5, 7 confirm private drafts, withdrawal and history. US-050 criteria 10–15 cover candidate summaries and CV indications.
- [Phase 4 approval matrix](../docs/HF-DB-Phase-4-Approval-and-Decision-Matrix.md) DB2-OD-002 / DB3-OD-007 and DB2-OD-009 record Product Owner approval on 13 November 2026. [Phase 6B](../docs/HF-DB-Phase-6B-Final-Product-Owner-Decision-Recording-Report.md) §§2.1–2.2 records linked reconsideration and confirmed withdrawal before acceptance.
- [HF-DB-002](../docs/HF-DB-002%20%E2%80%94%20Physical%20PostgreSQL%20Database%20Schema%20v1.5.md) v1.5 §33 includes the v1.4 amendment dated 17 November 2026. It changes access-lifecycle wording only and confirms §5 has 46 tables. Phase 7B follow-up approval on 17 November applies to its recorded scope. The later amendment requires separate Technical Lead validation. Security/Privacy, ERD and implementation approval remain pending. The v1.4 paragraph describes rejection assessment access as pending at that historical point. The later v1.5 addendum and [PO-PACK-01](../docs/system-design/PHASE-9A-PO-PACK-01-DECISION-RECORD.md) resolve that policy.
- [PO-PACK-02](../docs/system-design/PHASE-9A-PO-PACK-02-DECISION-RECORD.md) settles CV requiredness. The [PO register](CANDIDATE-PRODUCT-OWNER-DECISIONS.md) retains PO-PACK-10 conditional on retention/account policy, PO-PACK-11 open for cancellation access and PO-PACK-13 open for retention and deletion.

## Access outcomes

The previous interim uncertainty is superseded by the clarified approved DB2-OD-009 rule. Withdrawal immediately revokes ordinary recruiter review of the withdrawn application. SRS §5.7 and US-051 exclude new assessment and recruitment use of that application. Preserve the original application, status history and pinned assessment versions. Retained history requires separately authorised retention/compliance access for its approved purpose and audit. It cannot be reused for a new assessment or another recruitment purpose. Existing candidate sharing grants are independent and are not automatically revoked by this decision.

| Event | Ordinary recruiter review | Assessment results and supporting evidence |
|---|---|---|
| Withdrawal | Revoked immediately under DB2-OD-009 | No new assessment or recruitment reuse of the withdrawn application; evaluate resource-specific permissions separately. |
| Final rejection | Ends under SRS §5.7 | Approved PO-PACK-01 ends ordinary viewing and downloading. Exceptional legal/audit access requires independent authorisation. |
| Cancellation | Open under PO-PACK-11 | Open; no inherited withdrawal or rejection rule. |
| Vacancy closure | Does not itself revoke active-review access | No additional rule established. |
| Other terminal outcomes | Evaluate separately | Evaluate separately. |

The [acceptance-readiness report](CANDIDATE-DOCUMENTATION-ACCEPTANCE-READINESS-REPORT.md) records the final resource-specific clarification and validation.

Application metadata, immutable status history, CV files and downloads, assessment results, supporting evidence, audit records and sharing grants have distinct access boundaries. Evaluate CV delivery under its applicable authorization and recheck at download. DB2-OD-009 grants no file rights and does not automatically revoke independent sharing grants. Avoid inferring a universal result-view or evidence-download rule from withdrawal. Check current authorization at reads, downloads, issued links, caches and queued work. Revocation does not delete records or establish retention periods. In-platform access grants no report export or external sharing rights. PO-PACK-12 remains open and FR-058 download is Should Have.

## Application lifecycle

FR-110 permits at most one active submitted application per candidate profile and vacancy. SRS §5.6 defines SUBMITTED, UNDER_REVIEW, SHORTLISTED and OFFERED awaiting response as active. US-049 criteria 7, 10 and 11 exclude private drafts. Withdrawal and rejection are terminal. US-051 criterion 7 permits a new application after withdrawal only while the vacancy accepts applications. Rejected reapplication requires approved reopening or authorised reconsideration subject to eligibility. Phase 6B §2.1 permits exceptional authorised reconsideration without formal reopening and creates a new linked ID. Historical records remain unchanged. Reopening never reactivates them.

C09-09/10/17 separate business uniqueness, concurrent submission and same-request replay. Physical enforcement remains a technical proposal. No unique constraint is approved here.

## Documents changed

All paths are under `prototype/`.

| Document | Correction |
|---|---|
| CANDIDATE-SENIOR-TECHNICAL-REVIEW.md | Separate approved withdrawal review revocation from rejection evidence access. |
| CANDIDATE-GRANULAR-WORKFLOW-CATALOGUE.md | Align C10-11/14 and C13-09 with approved boundaries. |
| CANDIDATE-CV-UPLOAD-PROCESSING-DESIGN.md | Recheck file permissions and protect retained history. |
| CANDIDATE-API-SERVICE-GAP-REGISTER.md | Specify proposed authorization checks without approving endpoints. |
| CANDIDATE-RESPONSIBILITY-MATRIX.md | Separate review, evidence, delivery and retained-record responsibilities. |
| CANDIDATE-SECURITY-PRIVACY-INTEGRITY-REVIEW.md | Record independent sharing grants, restricted retention and outstanding review. |
| CANDIDATE-GRANULAR-TEST-STRATEGY.md | Plan withdrawal, rejection, cancellation, grant independence, closure and worker checks. |
| CANDIDATE-READINESS-BACKLOG.md | Keep authorization-boundary validation pending. |
| CANDIDATE-PRODUCT-OWNER-DECISIONS.md | Record DB2-OD-009 approval and preserve open decisions. |
| CANDIDATE-CROSS-DOCUMENT-RECONCILIATION.md | Resolve CR-06 while preserving earlier interim uncertainty as history. |
| CANDIDATE-RECONCILIATION-REPORT.md | Align disposition and policy summary. |
| CANDIDATE-FINAL-CORRECTION-REPORT.md | Update this existing report with the clarified outcome and validation. |

## Evidence and outstanding gates

Source inspection supports bounded demo behaviour only. `DemoController::workspace` filters candidate applications and published vacancies; its recruiter filter denies all three terminal statuses. This demo denial cannot establish policy for cancellation. `DemoIdentity::handle` resolves the demo actor. `PrototypeWorkflowTest::test_access_is_scoped_and_demo_access_can_be_disabled` checks selected counts and authentication. `test_rejection_and_withdrawal_revoke_recruiter_access` covers selected demo access paths. No tests or builds were executed in this pass.

- Product Owner — PO-PACK-03, 06–09 and 11–17 remain open where recorded. PO-PACK-10 is conditional. PO-PACK-01/02 and DB2-OD-009 are approved policy decisions.
- Technical Lead — validate later amendments, resource-specific enforcement at read, download, cache and worker boundaries, version selection, concurrency and idempotency. Phase 7B approval retains its original scope.
- Security/Privacy — independently review retained purposes, audit, file delivery, candidate sharing and access revocation. No retention duration or legal conclusion is approved.
- QA — execute isolated positive and negative access, history, grant independence, vacancy closure, cancellation, download and background-job scenarios. Earlier synthetic demo evidence remains limited.
- Platform Operations — validate recovery, monitoring and service targets. The 46-table working inventory has no final ERD approval. No implementation is authorised.

## Git provenance and validation

Entry branch `main`, HEAD `9198c8b04e190ddfdd4e53458ec2b5c22ea98c41`, index empty. All eleven reconciliation documents and this report already existed as untracked files. Git cannot establish their earlier authorship. Entry hashes were captured for all 53 modified or untracked files.

```text
 M docs/DOCUMENT-REGISTER.md
 M docs/MatchingEngineTechnicalDesignSpecification.md
 M prototype/backend/app/Http/Controllers/DemoController.php
 M prototype/backend/database/seeders/DemoSeeder.php
 M prototype/backend/database/seeders/DemoShowcaseSeeder.php
 M prototype/backend/routes/api.php
 M prototype/backend/routes/console.php
 M prototype/backend/tests/Feature/PrototypeWorkflowTest.php
 M prototype/web/src/PortalViews.tsx
 M prototype/web/src/main.tsx
 M prototype/web/src/style.css
 M prototype/web/src/types.ts
?? docs/MATCH-SCORING-CALIBRATION-AND-VALIDATION.md
?? docs/MATCH-SCORING-RESEARCH-AND-DESIGN.md
?? docs/PROTOTYPE-BUILD-READINESS-ASSESSMENT.md
?? docs/system-design/diagrams/source/__pycache__/render_diagrams.cpython-313.pyc
?? prototype/CANDIDATE-API-SERVICE-GAP-REGISTER.md
?? prototype/CANDIDATE-CROSS-DOCUMENT-RECONCILIATION.md
?? prototype/CANDIDATE-CV-UPLOAD-PROCESSING-DESIGN.md
?? prototype/CANDIDATE-EXPERIENCE-TECHNICAL-BASELINE.md
?? prototype/CANDIDATE-GRANULAR-TEST-STRATEGY.md
?? prototype/CANDIDATE-GRANULAR-WORKFLOW-CATALOGUE.md
?? prototype/CANDIDATE-PRODUCT-OWNER-DECISIONS.md
?? prototype/CANDIDATE-READINESS-BACKLOG.md
?? prototype/CANDIDATE-RECONCILIATION-REPORT.md
?? prototype/CANDIDATE-RESPONSIBILITY-MATRIX.md
?? prototype/CANDIDATE-SECURITY-PRIVACY-INTEGRITY-REVIEW.md
?? prototype/CANDIDATE-SENIOR-TECHNICAL-REVIEW.md
?? prototype/CANDIDATE-WORKFLOW-QA-AUDIT.md
?? prototype/RECRUITER-EXPERIENCE-IMPLEMENTATION.md
?? prototype/RECRUITER-OUTSTANDING-API-REQUIREMENTS.md
?? prototype/RECRUITER-PO-DECISION-BRIEFS.md
?? prototype/RECRUITER-SECURITY-PRIVACY-GAPS.md
?? prototype/RECRUITER-TEST-ACCEPTANCE.md
?? prototype/RECRUITER-USER-STORY-VALIDATION.md
?? prototype/RECRUITER-WORKFLOW-GAP-ANALYSIS.md
?? prototype/RECRUITER-WORKFLOW-IMPLEMENTATION-REPORT.md
?? prototype/RECRUITER-WORKFLOW-TRACEABILITY.md
?? prototype/backend/app/Http/Controllers/RecruitmentController.php
?? prototype/backend/app/Services/ExpireOffers.php
?? prototype/backend/app/Services/RecruiterDisclosure.php
?? prototype/backend/app/Services/RecruitmentEvents.php
?? prototype/backend/database/migrations/2026_12_18_000001_extend_prototype_recruitment_workflows.php
?? prototype/backend/tests/Feature/RecruiterDisclosureTest.php
?? prototype/backend/tests/Feature/RecruitmentWorkflowsTest.php
?? prototype/web/src/DiscoveryConsent.tsx
?? prototype/web/src/Notifications.tsx
?? prototype/web/src/Reconsiderations.tsx
?? prototype/web/src/RecruiterViews.tsx
?? prototype/web/src/VacancyManager.tsx
?? prototype/web/src/recruiterLogic.ts
?? prototype/web/tests/recruiterLogic.test.mjs
```

## Validation results

All five operation registers contain 201 unique IDs, with zero set differences. Each contains the same 197 current and four future-only entries. The existing IDs were preserved during editing. Local Markdown file targets in all twelve documents resolve, including URL-encoded paths. Anchors and external URLs were not checked. All twelve documents have zero trailing-whitespace lines.

`git diff --check` passed with existing line-ending warnings. Git excludes untracked files from that check, so the separate whitespace scan covered the edited documents. Entry and exit SHA-256 comparisons identified changes only in the twelve named documents, with no removed paths. The index remained empty.

No application code, routes, tests, seeders, configuration, infrastructure, requirements, database structures, migrations, ERDs or inventories were modified. No database operations, tests, builds, staging, commits, amendments or pushes were performed. No technical, Security/Privacy, QA, ERD or implementation approval was granted.
