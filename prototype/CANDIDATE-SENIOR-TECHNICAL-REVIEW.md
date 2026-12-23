# Senior Technical Lead review — candidate experience

## Assessment

**Recommendation — review the reconciled planning baseline before implementation.** The catalogue and CV design provide proposed operation-level detail. No workflow has production approval.

The strongest foundations are shared deterministic scoring, scoped demo application access, persisted transition events and assessment snapshots. The implementation is a local prototype. It uses Laravel 12, PHP 8.4 and PostgreSQL 17 in Compose, compared with the requested target Laravel 13, PHP 8.5 and PostgreSQL 18. Validate target compatibility separately. The prototype uses public tokens, seeded CV evidence and synchronous computation. It provides no real upload, scanner, parser, account session or candidate self-assessment. Target compatibility is unverified. Validate authentication/session behaviour, private streaming, queue retries, dependency support, PostgreSQL constraints and locks, and concurrent submissions and version allocation on the target stack.

## Evidence and authority

Branch `main`, commit `9198c8b04e190ddfdd4e53458ec2b5c22ea98c41`. The tree contained pre-existing modified and untracked documentation, prototype code, tests and a migration. All were preserved. No AGENTS.md was found by recursive search. This review adds planning documents only.

The [document register](../docs/DOCUMENT-REGISTER.md) confirms HF-SRS-001 v2.1 and HF-US-001 v2.2 as approved requirements. HF-DB-001 v2.4, HF-DB-002 v1.5, HF-DB-003 v1.4, HF-DB-004 v1.3, HF-API-001 v2.3 and HF-ARCH-001 v2.3 are working specifications. The register also lists HF-DB-MAP-001 v2.0. Phase 7B follow-up approval on 17 November remains valid at its recorded scope; later amendments and mechanisms require separate review. Security/Privacy and QA approval remain pending. See [requirements register](../docs/REQUIREMENTS-REGISTER.md), [open decisions](../docs/OPEN-DESIGN-DECISIONS.md) and [PO decision pack](../docs/HF-DB-Phase-5A-Remaining-Product-Owner-Decisions.md).

The [technical baseline](CANDIDATE-EXPERIENCE-TECHNICAL-BASELINE.md) and [QA audit](CANDIDATE-WORKFLOW-QA-AUDIT.md) use different CWF numbering after 06. The accompanying catalogue follows the proposal and maps to the audit. The audit's classification totals describe the prototype and are not formal acceptance.

## Material findings

| ID | Finding | Action and gate |
|---|---|---|
| TL-C01 | High — public demo bearer tokens in `web/src/main.tsx` and `DemoIdentity::handle` permit persona impersonation when demo access is enabled | Keep fictional data local and demo disabled for real use. Establish real identity and revocation with Security review. |
| TL-C02 | High — `DemoController::attach` marks seeded evidence validated without a file, scan or parser | No real CV intake until private storage, scan isolation, processing and ownership tests pass. |
| TL-C03 | High — `submit` accepts only vacancyId and stores a null CV; no submitted vacancy snapshot/version is recorded at submission | Reconcile FR-109 and US-049 with explicit optional selection and immutable submission context. Preserve later CV association separately. |
| TL-C04 | High — `assess` snapshots the current vacancy version at assessment time, which can differ from submission context | Define applicable version selection against SRS §5.5–5.7 and US-049; pin actual inputs, retain both contexts where required. Validate race behaviour. |
| TL-C05 | Medium — candidate projection strips requirement explanations and gaps, while US-050 requires an allowlisted evidence summary | Separate candidate and recruiter projections with Security/Privacy review; implement approved challenge and version preservation. |
| TL-C06 | Medium — demo controllers combine authorisation, lifecycle, persistence, event creation and scoring orchestration | Separate request validation, current access policy, transactional commands, projections and processing adapters. Keep domain rules shared across portals. |
| TL-C07 | Medium — `DiscoveryConsent` may display loading after a failed fetch; assessment button checks CV alone while backend also checks confirmed requirements | Represent failure and retry explicitly; expose eligibility without treating frontend checks as authority. |
| TL-C08 | Medium — no production scanner/queue, file access or session expiry evidence. Compose queue is synchronous | Specify safe failure and retry boundaries, then independently validate infrastructure. |
| TL-C09 | Medium — `assess` records `configuration_version` and the calculator's version constant, with no separate engine build identifier shown in the saved snapshot | Reconcile FR-139's separate scoring-configuration and matching-engine version requirements. Establish reproducible engine identity and test historical replay before approval. |
| TL-C10 | Medium — `DemoController::attach` updates the application CV pointer without an explicit recruitment event; submission context is not retained separately | Record a safe auditable association action and preserve the original submission context under PO-PACK-02. Test replacement and concurrent assessment. |

## Conflicts and boundaries

- SRS FR-138 is Must while US-056 retains pending comparison criteria. PO-PACK-03 remains open and comparative ranking stays paused. Individual assessments are permitted.
- FR-109 and FR-128/139 settle optional submission and mandatory validated CV before assessment. Awaiting CV Evidence is an eligibility indication. No new application state is approved.
- FR-108 and US-049 require private persistent drafts. They create no submitted application or assessment, and no fixed expiry is approved.
- PO-PACK-01 revokes ordinary recruiter assessment/evidence access after final rejection. DB2-OD-009 immediately revokes ordinary recruiter review access on withdrawal; it does not delete history or authorize reuse. Apply resource-specific authorization independently of PO-PACK-01. Retention does not grant access. PO-PACK-10 leaves candidate post-withdrawal access conditional.
- FR-018 correction is Should; FR-071 structured profile correction is Must. Follow each scope. FR-162 notification preferences are Should. Saved vacancies and invitations have no established mandatory MVP workflow.
- HF-API-001 is a working contract and contains historical endpoint examples. Prototype routes differ. Its §30 governs earlier draft conflicts. No endpoint shape here is approved.
- DB2-OD-030 requires multiple project evidence records; physical representation remains conditional. The 46-table working inventory is unchanged. No physical schema or ERD approval follows from this review.
- PO-PACK-07 has an approved-source conflict on organisation creation and first ownership. Do not infer first-owner assignment. PO-PACK-09 discovery and PO-PACK-13/14 policy remain open.

## Cross-workflow design recommendations

Use authenticated server-derived actor identity and current permissions on every resource read and write. Check ownership independently from organisation membership. Recheck at file delivery, notification navigation and worker execution. Keep candidate projections separate from recruiter evidence. Never trust a client candidate ID as authority. See the [reconciliation register](CANDIDATE-CROSS-DOCUMENT-RECONCILIATION.md) for decisions and remaining gates.

Keep original files distinct from extracted and corrected structured data. Submission preserves vacancy version and whether a CV was supplied. Assessment separately pins confirmed requirements, CV, evidence, scoring configuration, engine build and timestamp. Resolve applicable vacancy-version selection after edits before implementing. Profile edits affect future use and preserve history. Review transactional locking and retry strategy against DB3. Audit safe references and coordinate storage/database recovery without claiming atomicity.

## Readiness and verification

The catalogue contains 197 current workflow entries and four future-only activities, 201 identifiers across 14 workflows. Reference-only entries preserve IDs without duplicate implementation. C07-01 opens the discovery view, C07-02 lists published titles and C10-01 lists owned applications. Only bounded demo behaviour is verified; full acceptance requires QA. The API, responsibility, test and backlog registers use the same IDs.

Ready for independent planning and test design — existing deterministic calculation tests, lifecycle and ownership acceptance design, UI error-state design and contract reconciliation. Implementation of real identity, CV processing and personal assessment requires the relevant gates. Discovery and invitations remain blocked or deferred. The [backlog](CANDIDATE-READINESS-BACKLOG.md) specifies operation-level gates.

Inspected React navigation and views, `backend/routes/api.php`, `DemoController`, `RecruitmentController`, `DemoIdentity`, service classes, seeders, test files and Compose. The prior [QA audit](CANDIDATE-WORKFLOW-QA-AUDIT.md) records 24 backend tests / 167 assertions, 6 frontend tests and TypeScript passing in isolated testing. This review used source inspection and that recorded evidence. It did not rerun those tests or verify browser accessibility, real files, concurrency under load or deployment. No database operations were performed.

Review disposition — Product Owner scope decisions, Technical Lead mechanism review, Security/Privacy review and independent QA evidence remain distinct. No formal approvals, schema changes, migrations, application code or Git staging were made.


## Final reconciliation boundaries

Keep selection of the assessment requirement version open after an intervening edit. The demo reads the current vacancy; this is not an approved selection rule.

In-platform candidate summary access and authorised recruiter access to application-scoped evidence are separate from report download/export, external report sharing, CV download and external CV sharing. Check file permissions separately. FR-058 PDF download is Should; PO-PACK-12 remains open for export/sharing and PO-PACK-09 remains open for discovery. General-purpose sharing is deferred under DB2-OD-011. No additional disclosure rights are granted.

Under approved DB2-OD-009, withdrawal immediately revokes ordinary recruiter review of the withdrawn application. Preserve immutable application/status history and pinned assessment versions. Retained history requires separate purpose-bound retention/compliance authorization and cannot support new assessments or other recruitment use. CV delivery requires its own current authorization at download. Existing candidate sharing grants remain independent. No universal result-view or evidence-download rule follows from withdrawal. See the [outcome matrix](CANDIDATE-FINAL-CORRECTION-REPORT.md). No retention period or implementation authorization is established.

