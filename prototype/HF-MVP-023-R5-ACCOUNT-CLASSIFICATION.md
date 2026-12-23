# R5 account classification

**Decision update —** [PO-DEC-002](HF-MVP-023-PO-DEC-002-RECORD.md) approves Option A, derived labels. Existing-account classification and reactivation require verified evidence. Options below are historical.

| Classification | Meaning and authority |
| --- | --- |
| Ordinary registered account | Authentication identity only. No workspace entitlement. |
| MVP Candidate | Active verified account explicitly entering onboarding, with one private owned profile at most. |
| MVP Recruiter | Account with explicit active organisation membership and scoped permissions. |
| MVP Admin test account | Synthetic account with independently granted expiring platform permissions. No Super Admin authority. |
| Organisation owner | Explicit current ownership of one organisation through eligible membership. |
| Platform permission grantor | Separately appointed independent operator. Cannot derive authority from platform or organisation grants. |
| Production privileged account | Separate production governance, outside MVP scope. No automatic mapping. |

Option A: derive display labels from current persisted relationships. Option B: store separate persona labels for navigation, always rechecking entitlements. A reduces stale labels. B can simplify navigation but introduces synchronization risk. Recommend A. Multiple eligible memberships remain separate and explicitly scoped.

Proposed decision wording — Classifications are display labels derived from verified identity and current independently authorized relationships. No label grants access. Approve [status classification authority] for existing accounts and [reactivation procedure]. Do not automatically classify existing accounts as active.

Account lifecycle status, onboarding, membership and operator authorization are independent controls. Status reactivation requires fresh approval and authentication. Retain historical references and apply approved retention.
