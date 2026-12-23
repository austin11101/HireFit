# R9 authentication and identity review

The Laravel authentication path remains the account identity source. SessionAuthController regenerates sessions on login, invalidates logout sessions and requires verified email for account name updates. R9 rechecks verification under the account row lock before updating. Revision checks still reject conflicting changes. Email verification alone grants no workspace access.

AccountWorkspacePolicy returns no workspace roles. CandidateProfileController resolves DemoActor and CandidateProfileStore uses demo-scoped encrypted files. Neither establishes authenticated candidate ownership. No email or demo-ID linking is permitted. Keep onboarding and authenticated candidate profile access disabled until the unique matching user FK, classification evidence and server lifecycle checks are separately authorized and verified.

AccountProfile cancels pending requests on identity change or unmount. The auth client suppresses expiry events from aborted responses. This protects client state and cannot reverse a server mutation. Suspension generation, reactivation and revoked entitlement checks remain unimplemented and require target evidence.

The demo review gate checks role, permission, organisation and status. Rejected and withdrawn states are excluded. Declined is a distinct terminal outcome in the SRS and retains its prior behavior. Candidate CV and assessment queries are demo-scoped, and historical immutability needs independent persistence tests. No new access rights were introduced.

Frontend tests passed 27/27. PHP and backend feature tests were not run. Registration, verification, password recovery, server CSRF, account suspension, foreign ownership and concurrent updates require authorized server-side verification. No database was accessed.
