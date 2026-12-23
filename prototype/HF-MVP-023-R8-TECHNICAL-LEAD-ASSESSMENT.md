# R8 Technical Lead assessment

**IN REVIEW.** Static source and design review only. No database inspection, application changes or provisioning.

| Boundary | Source evidence | Assessment |
| --- | --- | --- |
| Account and workspace | AccountWorkspacePolicy::identity returns no workspace roles, permitsWorkspace denies. SessionAuthController regenerates session on login and invalidates on logout. | Authentication alone grants no workspace. Suspension generation and classification are not implemented by this evidence. |
| Candidate ownership | CandidateProfileController and CandidateAssessmentController resolve DemoActor. Assessment CV queries include candidate_id and job descriptions use actor-scoped storage. | Demo scoping cannot establish authenticated ownership. Do not enable authenticated candidate ownership based on email or demo IDs. |
| Tenant access | ApplicationAccess::mayReview checks recruiter role, permission flag, organisation equality and reviewable state. RecruiterDisclosure projects selected fields. API routes use DemoIdentity. | Demo boundary only. Current verified membership, tenant binding and rejection policy require independent server enforcement evidence. |
| Platform reads | routes/api.php exposes no R8 platform permission endpoints. AccountWorkspacePolicy denies workspace by default. | Both conditionally approved projections remain disabled. No proof of grant lifecycle or audit enforcement. |
| Historical evidence | AssessmentInputSnapshot captures version identifiers and requirements. CandidateAssessmentController stores inputs in the actor-scoped report. | Snapshot capture is visible in source. Cross-writer immutability and authenticated ownership remain unverified. |

## Technical disposition

PO-DEC-003 approves direction with conditions. Retain exact field allowlists and independent current authority checks. No grant issuance, recovery, classification, activation or schema implementation follows. No bounded code change was made because the missing canonical ownership and authorization models depend on separate schema and policy gates. Existing demo-only access must remain restricted to local/testing environments.

Request independently authorized sanitized target metadata and isolated synthetic enforcement tests for unique profile ownership, current membership, session generation, stale grant denial, exact purpose/projection checks, transactional audit and immutable historical references. Static inspection cannot establish these runtime invariants.
