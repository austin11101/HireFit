# R4 QA acceptance plan

All cases use synthetic accounts A and B, organisations X and Y, and an independently authorised operator O. No test has been executed. Each case requires redacted request/response, audit correlation and persisted-state evidence where applicable. Status NOT RUN pending separate authorisation.

| ID | Reference | Preconditions and action | Expected |
| --- | --- | --- | --- |
| A01 | Admin lifecycle | O issues approved scope to A | Allowed only with independent authority, expiry and audit |
| A02 | Admin lifecycle | A attempts self-grant or unapproved scope | 403, no grant, denial recorded |
| A03 | Admin lifecycle | Read at expiry and after revocation | 403 at boundary, no private data |
| A04 | Admin lifecycle | Concurrent renew/revoke on same grant | Serialized result, no overlapping effective grants |
| A05 | Admin lifecycle | Operator authority missing or revoked | 403, no mutation |
| R01 | Recruiter lifecycle | A registers without membership | No organisation ownership or recruiter access |
| R02 | Recruiter lifecycle | O creates X with B as explicit owner, retry same key | One organisation and owner, same result |
| R03 | Recruiter lifecycle | Retry key with changed payload | 409, no additional mutation |
| R04 | Recruiter lifecycle | Suspend, reactivate and revoke membership | Each transition requires authority, revoked access denied |
| R05 | Recruiter lifecycle | Transfer last owner concurrently with suspension | No unaudited owner change, deny or suspend organisation safely |
| R06 | Recruiter lifecycle | Recover ownerless X without operator authority | 403, X remains denied |
| R07 | Security design | X member requests Y resource or file | 404, no disclosure |
| R08 | Recruiter lifecycle | Suspend X, retry old session then reactivate | Denied while suspended, reactivation grants no new membership |
| C01 | Candidate lifecycle | Unverified or suspended A onboards | 403, no profile |
| C02 | Candidate lifecycle | Verified A reads before onboarding | 404, no creation |
| C03 | Candidate lifecycle | Concurrent explicit onboarding for A | One private owned profile |
| C04 | Candidate lifecycle | B attempts A profile using supplied ID | 404 or 403, no mutation |
| C05 | Candidate lifecycle | A edits then signs out and back in | Persisted profile, unchanged historical snapshots |
| C06 | Candidate lifecycle | A saves stale revision | 409, no overwrite |
| C07 | Candidate lifecycle | Suspend and reactivate A with old session | Old session denied, fresh authentication required |
| S01 | Security design | Forged selector or direct API without permission | Server denies, no escalation |
| S02 | Security design | Audit append fails during mutation | Mutation rolled back, no success |
| S03 | Security design | Denial after transaction rollback | Restricted denial evidence persists, no secrets |
| S04 | Security design | CSRF missing on mutation | Rejected, no write |
| S05 | Security design | Delayed private response after logout | Client discards response |
| D01 | Physical design | Invalid user FK, duplicate profile or cross-tenant role | Constraint rejects each, no orphan |
| D02 | Physical design | Inject failure after membership before ownership event | Whole transaction rolls back |
| D03 | Physical design | Concurrent grant insertion when no grant exists | At most one overlapping effective grant |
| D04 | Physical design | Fail after receipt or audit write | No partial mutation or receipt |
| P01 | Platform design | Production flag or wrong target identity | Provisioning denied before connection |
| P02 | Platform design | Restore and cleanup rehearsal | Isolated restore verified, resources and credentials removed |
| X01 | Existing workflows | Run existing authentication and application regression | Existing approved transitions and denial rules unchanged |

## Execution layers

Static design review covers traceability only. Unit tests cover pure policy, interval boundaries and client stale responses. Feature tests cover HTTP authorization, CSRF, validation and error codes. Integration tests cover Laravel session and service boundaries. PostgreSQL constraint and concurrent connection tests cover D01–04 and lifecycle races. Browser end-to-end tests cover the three personas, persistence and logout. Platform independently verifies isolation, restore, secrets and cleanup.

Each execution must record test ID, version, environment identity, actual result, evidence, timestamp and reviewer. PASS and FAIL require execution evidence. BLOCKED applies when a prerequisite prevents execution. No database, browser or operational test is authorised by this plan.
