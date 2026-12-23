# Recruiter security and privacy gap review

Scope: static review of the local prototype against HF-SRS-001 v2.1, HF-US-001 v2.2 and PO-PACK-01/02. No production certification or independent Security/Privacy approval is implied.

## Correction verification

The independent static re-review confirmed structural response allowlisting and notification visibility rechecks. Review capability is checked on protected application routes, including history. Submission notifications target reviewers. Assessment creation and viewing now record audit events. Automated evidence is in the test acceptance report.

Notification metadata for withdrawal retains the vacancy title and terminal status without an application link. Privacy reviewers must validate this minimal operational disclosure. Free-text reference content still requires source-level authorization and redaction before real data is used. Public demo identities, capability flags and absent membership lifecycle cannot prove production revocation.

| Priority | Evidence | Risk and action |
|---|---|---|
| Critical | DemoIdentity.php: token lookup; web/src/main.tsx: personas; compose.yaml: HIREFIT_DEMO_ENABLED | Public demo tokens identify any actor. Keep local, fictional data only. Production requires authenticated sessions, revocation and approved organisation membership enforcement. |
| High | DemoController::application, workspace, evidence, assess; RecruitmentController::history | Server checks organisation and review capability; rejected, withdrawn and cancelled applications are excluded from ordinary access. Add regression tests for revoked capability, direct endpoints and stale links. No original document URL endpoint exists, so secure document access remains unverified. |
| High | RecruitmentController::reconsiderations and DemoController::reconsider | Exceptional management permission exposes rejected candidate names and creates linked applications. Limit to independently authorised exception actors, record purpose and review against PO-PACK-01; original evidence stays inaccessible. |
| High | RecruiterDisclosure; DemoController::workspace and evidence | Structural allowlists now limit returned fields. Free-text references still need source-level privacy validation before real data. |
| Medium | RecruitmentController::notifications and readNotification | Listing and read now recheck current visibility; revoked review capability removes application notifications. Test access after permission changes. |
| Medium | DemoController::submit, transition, assess; RecruitmentEvents::record | Submission and status changes generate in-app notifications and assessment creation records an audit event. Failure handling, scheduling and delivery remain unverified. |
| Medium | RecruitmentController::updateConsent | Opt-in/out is persisted with an event, but discovery remains disabled. Exact visible fields and post-application/withdrawal rules require PO decision. Keep discovery unavailable and separate from application access. |
| Medium | DemoController::attach, assess | Synthetic validated CV versions and assessment snapshots are preserved. Real uploads, validation, secure storage, scanning, expiring access and retention require separately approved design and independent testing. |
| Medium | RecruitmentController::vacancies, vacancyDetails, organisation | Scoped reads are present. Role flags are illustrative and membership suspension/revocation workflows are absent. Confirm all protected operations recheck active membership; test tenant isolation and permission changes. |
| Medium | RecruitmentController::history and DemoController::updateOrganisation | Ordinary history is application-scoped; organisation edits have separate audit rows without a read UI. Define restricted audit access and retention, and prevent audit records becoming a route to restricted evidence. |

## Boundaries and verification

PO-PACK-02 permits CV-free submission and requires validated CV before assessment. Existing assessment records pin the CV and snapshot vacancy requirements. PO-PACK-03 keeps comparison and ranking paused. Organisation onboarding, ownership, membership policy and candidate visibility remain open. POPIA-related purpose limitation, retention and access controls require Security/Privacy and legal review. No retention period is inferred.

This is static evidence. QA must independently exercise cross-tenant access, revoked membership, restricted direct URLs, invalid transitions and consent changes. Platform Operations must verify deployed authentication, logging, monitoring, expiry scheduling and backup controls. No schema changes or approval status changes were made by this review.
