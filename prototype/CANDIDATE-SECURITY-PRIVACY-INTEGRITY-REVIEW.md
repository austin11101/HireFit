# Candidate security, privacy and integrity review

Proposed review evidence and gates. No Security/Privacy approval or legal compliance finding is recorded.

| Concern | Current evidence / risk | Required control and evidence | Owner |
|---|---|---|---|
| Identity | Public demo tokens in `web/src/main.tsx` and `DemoIdentity`; high if exposed | Restrict demo to fictional local use. Verify real session creation, expiry, logout, throttling and recovery before real accounts. | Security, TL, QA |
| Candidate ownership | `DemoController::application` checks actor ID; CV query checks candidate ID | Test every resource ID with a second candidate, forged ownership fields and revoked session. Derive identity server-side. | TL, QA |
| Tenant isolation | Application guard checks recruiter organisation and review capability; selected tests pass | Recheck current membership, capability and application status on each read/write, notification and worker action. Verify cross-tenant tests and database defence in depth separately. | Security, TL, QA |
| Files | No real file intake, quarantine, scanner or private delivery | Fail closed on invalid/unsafe/unscanned files, test private storage access and revoked downloads. Review encryption, residency, temporary data and worker sandbox. | Security/Privacy, Operations |
| CV selection | Synthetic attach validates immediately; submit always null | Verify ownership and eligibility at association and assessment, preserve exact version. No CV needed for submission. | TL, QA |
| Assessment provenance | `assess` snapshots current requirements, evidence and configuration; submission lacks a pinned vacancy version | Preserve submission context and actual assessed version separately. Test changed vacancy and CV during assessment; record engine/configuration versions. | TL, QA |
| Application lifecycle | `transition` uses explicit allowed transitions and locked transactions | Check terminal access, deadline races, reason requirements, active uniqueness and exceptional reconsideration. No CV or invitation states in application graph. | TL, QA |
| Consent | `updateConsent` stores preference and timestamped event | Consent alone grants no discovery or CV access. Test opt-out and existing application separation. Discovery remains disabled. | PO, Privacy, QA |
| Revocation | Demo denies ordinary recruiter access for rejected, withdrawn and cancelled applications | PO-PACK-01 approves revocation of ordinary assessment/evidence access after final rejection. DB2-OD-009 immediately revokes ordinary recruiter review on withdrawal. Retained records require separate purpose-bound authorization and cannot be reused for recruitment. Evaluate candidate sharing grants independently. Cancellation access remains PO-PACK-11 open. Distinguish application metadata, CV files, assessment evidence and exceptional audit/legal access. Reauthorize each delivery and job; demo denial after cancellation does not settle policy. | PO for cancellation, Security/Privacy, QA |
| Disclosure | Candidate summary omits confidential details but also approved evidence explanations; recruiter filter accepts arbitrary reference strings | Define separate allowlists, inspect sensitive free text, test malicious and private content in synthetic fixtures. Never expose other candidates or internal deliberations. | Privacy, TL, QA |
| Audit | `RecruitmentEvents` records actor, time and references; no complete independent audit assurance | Restrict audit access and test coverage, integrity and sensitive-data exclusion. Define evidence for file access and failed security operations. | Security/Privacy, Operations |
| Retention | No approved record-specific periods or legal-hold/backup rules | Obtain purpose, retention triggers, deletion/hold and access rules with Privacy/legal. No inferred default duration. Account closure and retention remain separate from access revocation. | PO, Privacy/legal |
| Availability | Compose uses synchronous queue; no CV worker or scanner exists | Verify bounded retries, dead-letter handling, recovery, orphan reconciliation and safe monitoring with Operations. | Operations, TL, QA |

Consent does not grant discovery, private CV access or assessment access. Candidate vacancy browsing and owned personal JDs are separate from recruiter candidate discovery. General-purpose sharing remains deferred under DB2-OD-011. PO-PACK-09 remains open. Candidate post-withdrawal summary access is conditional under PO-PACK-10 and depends on PO-PACK-13. No fixed retention, deletion, legal-hold or backup period is established.

Engineering must enforce current authorization and preserve evidence. Security/Privacy must independently assess disclosure and controls, and legal/privacy reviewers must assess POPIA purpose, lawful processing, minimisation, rights, retention and operators. QA must verify controls through tests. This inspection cannot establish compliance. No real candidate data was used.


## Final reconciliation boundaries

For assessment provenance, distinguish the submitted vacancy version, the confirmed version actually assessed and later revisions. No automatic latest-version selection is authorised.

In-platform candidate summary access and authorised recruiter access to application-scoped evidence are separate from report download/export, external report sharing, CV download and external CV sharing. Check file permissions separately. FR-058 PDF download is Should; PO-PACK-12 remains open for export/sharing and PO-PACK-09 remains open for discovery. General-purpose sharing is deferred under DB2-OD-011. No additional disclosure rights are granted.

Under approved DB2-OD-009, withdrawal immediately revokes ordinary recruiter review of the withdrawn application. Preserve immutable application/status history and pinned assessment versions. Retained history requires separate purpose-bound retention/compliance authorization and cannot support new assessments or other recruitment use. CV delivery requires its own current authorization at download. Existing candidate sharing grants remain independent. No universal result-view or evidence-download rule follows from withdrawal. See the [outcome matrix](CANDIDATE-FINAL-CORRECTION-REPORT.md). No retention period or implementation authorization is established.

