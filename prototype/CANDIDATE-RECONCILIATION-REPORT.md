# Candidate documentation reconciliation report

**Status** — Ready for Product Owner review of the planning baseline, with the clarified withdrawal policy recorded in the [final correction report](CANDIDATE-FINAL-CORRECTION-REPORT.md). Implementation remains unauthorised. The [findings and resolution register](CANDIDATE-CROSS-DOCUMENT-RECONCILIATION.md) records corrected documentation and remaining gates.

## Outcome

High-priority findings concerned submission versus assessment snapshots, CV validation and processing, API versus internal responsibilities, duplicate submission, terminal access, discovery, retention and dependency direction. The documentation now separates these concerns. No urgent vulnerability was introduced or remediated in code. Public demo identities and synthetic CV validation remain high risks for any real-data use.

The catalogue retains 197 CWF-01–13 entries and four future-only CWF-14 activities. Reference-only entries retain their historical IDs and delegate to the owning operation. The five operation registers retain the same 201 identifiers. The QA audit's older workflow numbering remains mapped in the technical baseline.

## Changes and dependencies

- CWF-02 owns personal profile fields, CWF-03 owns file processing, CWF-04 owns structured evidence, CWF-06 owns requirement processing and CWF-11 owns assessment evaluation. CWF-09 owns application association and submission.
- Published vacancy browsing precedes preparation and submission. C07-01 opens the view, C07-02 lists published titles and C10-01 lists owned applications. Source inspection and bounded demo assertions provide partial evidence only. See the [final correction report](CANDIDATE-FINAL-CORRECTION-REPORT.md) for coverage and gaps.
- Submission records vacancy context and optional CV selection. Assessment separately pins exact evidence, CV, applicable confirmed vacancy/JD version, configuration, engine build and timestamp. Selection of a vacancy version after an intervening edit remains a clarification.
- Request replay, business uniqueness, reapplication and transaction concurrency are separate concerns. Technical mechanisms remain proposals. One active application per candidate profile and vacancy is an approved business rule under FR-110 and SRS §5.6; the physical constraint is not approved.
- Final rejection revokes ordinary recruiter assessment/evidence access under PO-PACK-01. The earlier interim uncertainty is superseded by the clarified approved DB2-OD-009 rule. Withdrawal immediately revokes ordinary recruiter review; preserve history and evaluate resource permissions separately. PO-PACK-01 covers rejection assessment/evidence only. Cancellation access remains open under PO-PACK-11. Other outcomes and retention are separate.
- CV intake, safety, extraction, review where required, validated library version, application association and assessment pinning are distinct. No provider, new state, schema or retention period is selected.
- Viewing an approved summary in HireFit and authorised application-scoped evidence are separate from report export, external report sharing, CV download and external CV sharing. No additional rights follow from viewing. PO-PACK-09 and PO-PACK-12 remain open.

## Remaining decisions and reviews

PO-PACK-03, 06–09 and 11–17 remain open. PO-PACK-01/02 are approved policy outcomes, 04/05 are settled requirements and 10 is conditional. Comparison/ranking and candidate discovery remain disabled. Invitations are future-only. General-purpose sharing remains deferred. FR-162 is Should Have. See the [PO register](CANDIDATE-PRODUCT-OWNER-DECISIONS.md).

Technical review remains for version selection, idempotency, locking, evidence associations, CV handoff and disclosure. Security/Privacy must review access, file isolation, retention and sensitive disclosures. Legal/privacy review addresses POPIA obligations; Operations must validate recovery and service targets. QA must execute the planned cases. Target Laravel 13 / PHP 8.5 / PostgreSQL 18 compatibility remains unverified against the Laravel 12 / PHP 8.4 / PostgreSQL 17 prototype. The 46-table working inventory remains unchanged.

## Files revised

All paths are under `prototype/`.

1. `CANDIDATE-SENIOR-TECHNICAL-REVIEW.md`
2. `CANDIDATE-GRANULAR-WORKFLOW-CATALOGUE.md`
3. `CANDIDATE-CV-UPLOAD-PROCESSING-DESIGN.md`
4. `CANDIDATE-API-SERVICE-GAP-REGISTER.md`
5. `CANDIDATE-RESPONSIBILITY-MATRIX.md`
6. `CANDIDATE-SECURITY-PRIVACY-INTEGRITY-REVIEW.md`
7. `CANDIDATE-GRANULAR-TEST-STRATEGY.md`
8. `CANDIDATE-READINESS-BACKLOG.md`
9. `CANDIDATE-PRODUCT-OWNER-DECISIONS.md`

New files — `CANDIDATE-CROSS-DOCUMENT-RECONCILIATION.md` and `CANDIDATE-RECONCILIATION-REPORT.md`.

## Git and validation

Starting branch `main`, commit `9198c8b04e190ddfdd4e53458ec2b5c22ea98c41`. The nine revised files were already untracked. Other modified and untracked files were pre-existing and preserved. The index was empty at entry. No staging, commit or push was performed. No application, schema, migration or database changes were made.

Read-only checks compare operation identifiers and inspect references and whitespace. All new test cases are planned. Prior QA results remain evidence for the synthetic prototype only. No tests or database operations were executed during this reconciliation.
