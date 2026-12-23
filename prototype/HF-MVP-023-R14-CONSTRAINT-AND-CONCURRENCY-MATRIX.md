# Transaction and constraint matrix

These are proposed controls. Each numbered row is a regression case. Except for reads, lock the identified records and commit change, receipt and success audit together. On failure roll back and record a restricted denial independently. Use stable ascending user IDs, then organisations, then child keys. Restart if the lock set changes. Recheck current authority after waiting. Deny stale session generations.

| Test | Database boundary | Service and serialization | Failure oracle |
|---|---|---|---|
| T01 | Unique non-null bigint user FK and private visibility | Lock eligible verified user for explicit concurrent onboarding | One profile, duplicate request returns same owner |
| T02 | Profile revision and session generation | Resolve authenticated owner, check revision, lock account on suspension and require fresh login after reactivation | Foreign read/write denied, stale edit conflicts, old session fails |
| T03 | Unique tenant/user and composite tenant/role | Lock tenant and current membership for revocation and resource reads including downloads | Cross-tenant assignment fails, subsequent access denied |
| T04 | Unique organisation/event sequence and scoped successor | Serialize transfer against suspension, check current owner and eligible successor | Last owner removal denied, unavoidable loss suspends access |
| T05 | Recovery case and successor FK, independent approval keys | Lock evidence and mandates, reject changed digest, stale evidence and dispute | No restoration without policy and dual approval |
| T06 | Four-state active partial unique index, separate drafts | Lock profile and vacancy for competing submissions | One active submission, private draft invisible and excluded |
| T07 | Terminal status domain, reconsideration tuple and self FK | Lock application, apply SRS §5.6 graph, reason, confirmation and deadline rules | No reopening, eligible reapplication gets fresh ID and snapshots |
| T08 | Application and evidence composite FKs | Lock validated owned CV and approved JD versions, preserve snapshots | Missing CV allows submission only, mismatched or unvalidated inputs block assessment |
| T09 | Predecessor version and challenge pair FKs | Lock application and challenge, verify reviewer, append version and decision | No reassignment, duplicate outcome or prior overwrite |
| T10 | State history and owner keys | Recheck every ordinary read, download and assessment after withdrawal and final rejection | No recruiter evidence access, exceptional access separately authorized |
| T11 | Unique request/approver and purpose, matching hash | Lock requester, recipient and current authorities, reject circular mandates and self approval | No issuance on missing or conflicting approvals |
| T12 | Positive interval up to 60 minutes, unique request grant | Serialize recipient/scope, require fresh dual approvals and matching times on renewal | Exact server expiry denies, no overlap or auto-renew |
| T13 | Revocation tuple and catalogue allowlist | Recheck revocation and purpose on each call, keep both reads disabled | Next call denied, no wildcard or mutation |
| T14 | Actor FK and scoped receipt uniqueness | Fail success append under transaction, restrict audit DML and reviewer projections | No partial commit, no raw read or audit edits, denial sink failure alerts |
| T15 | Self-assessment owner/version FK and context exclusivity | Lock sharing authorization, verify owner when absent, recheck revocation | No foreign JD, preview disclosure or recruitment reuse |
