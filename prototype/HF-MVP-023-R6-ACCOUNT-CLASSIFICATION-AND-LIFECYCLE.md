# R6 account classification and lifecycle

PO-DEC-002 D5 approves derived labels. Laravel authentication identifies an account. Workspace authority is derived separately from current verified relationships, never from a label or email match.

| State or relationship | Consequence |
| --- | --- |
| Registered account | No workspace by authentication alone. |
| Active verified account explicitly onboarding | Create or retrieve one private profile by authenticated user ID. Unique non-null matching canonical user FK. Never link demo actors by email or ID. |
| Active recruiter membership | Only approved same-organisation permissions while organisation and account are active. |
| Active platform grant | Only individually approved read scope during its current interval. |
| Suspended or closed account | Deny all protected operations. Increment session generation under account lock. |
| Reactivated account | Require fresh authentication and eligibility checks. Never restore revoked grants or memberships. |

Existing accounts default to pending classification. Require verified identity, evidence reference, authorized classifier, explicit decision and audit before activation. Classification authority and evidence criteria must be documented and verified. No bulk activation or inferred privileges.

The prototype migration declares users.id through Laravel id(), while HF-DB-002 v1.5 uses UUID. Preserve the actual canonical key type and stop on incompatibility. Runtime schema has not been inspected. The current candidate profile controller uses demo identity. It cannot establish authenticated ownership. Proposed account routes must resolve the owner exclusively from the server session, lock the user, recheck eligibility and create or return the unique profile atomically.

Check account status and session generation at every protected request and inside mutation boundaries. Logout and suspension invalidate the relevant session context. Clear client private state on failed revalidation and discard stale responses. Profile changes never rewrite CV versions, submitted applications or assessment snapshots. Historical routes remain disabled until ownership/version mapping is reviewed.
