# R17 independent Database Architect review

**Agreement limited to static integrity of the [R16 drafts](verification/r16-migrations).** No migration or down method invoked. No database contact. No R17 replacement required under the controls below.

## Exact SHA-256 results

The [manifest](HF-MVP-023-R16-MIGRATION-CHECKSUMS.txt) matched 40a58440de94cf1cb1b5d64b5c03b00d06349bdb14d9ebc86ed990b65cfade60. Each digest below matched the bytes independently read in sequence.

~~~
498e3e7c6ee7a3dbd5019874bccef23c43e680a5136c8a6ac8d3080b442f2b7d  2027_01_01_000000_create_canonical_users.php
de7acdc3e44b0b78916ca2716a1c8a317f27273720c5bb562083d2d04655a455  2027_01_01_000001_add_account_lifecycle.php
2a8984889ff7c174cfeecd1edebcf7413f09f5642ad87fc4573677a8acb47e26  2027_01_01_000002_create_identity_and_authority.php
1096310515af2092bea912dee8a051609843e6509ee9f77a1fd6e58d2b79f57b  2027_01_01_000003_create_organisation_boundaries.php
1f48caae18df9d4fc3696cb9ede160289eab5d63298e4c3195c5fc2d955bc999  2027_01_01_000004_create_grant_lifecycle.php
a23fae28225e209700f62028a5914d8ddb33419ad75ac1abed8de0330342c6d3  2027_01_01_000005_create_ownership_events_and_audit.php
0a23d136ed1c27761ade7b79306eb20bf413ad72ce67f3de6d524f886af82751  2027_01_01_000006_create_cv_and_vacancy_versions.php
fd3633a9fe10b822e83772dfd409e5e608bea9186df90a98eabc5a3100a569ea  2027_01_01_000007_create_application_and_assessment_history.php
~~~

## Dependency and constraint review

A separate Python text scan sorted the eight files, required ordinal 000000 through 000007 and exact manifest rows, collected primary and unique tuples in declaration order and compared every REFERENCES target against the accumulated keys including the current statement. All 82 target signatures matched, including 43 composite. Explicit index targets existed by name. Also reran [R16 offline assertions](verification/r16-review.py). Neither check validates server parsing, data types, permissions, actual concurrency or query plans.

- 000000–2 create users, add pending lifecycle, then private unique user profiles, operator mandates and permission catalogue. No activated identities follow.
- 000003 tenant/role pairs bind memberships and role permissions. Recovery successor references membership in that organisation. Approval case hash and mandate tuple must match. These constraints cannot prove caller identity or current membership.
- 000004 installs prior grant reference after grant creation. Request-bound non-null parties exclude requester and recipient as approvers. Distinct approvers and purposes per request, matching hash and generated purpose references require both approvals. Issued request times must match, with positive duration at most 60 minutes. Require locked server-time checks before issue and on every use, inclusive start and exclusive expiry. Reject future issuance because revocation cannot predate start. Cancel pending requests instead. Require fresh authority and approvals on renewal and reject stale or revoked mandates. Do not assume automatic expiry enforcement by a time-range check.
- 000005 recovery events require a same-tenant successor, approved case and two distinct purpose-bound approvals. Ordinary events omit case pointers. Independent eligibility, conflicts, disputes and authority appointments remain external gates. Deny recovery until satisfied. Audit PUBLIC revoke cannot alone enforce append-only history.
- 000006 adds current pointers after versions exist. Project references bind candidate and CV version. 000007 binds submission to tenant vacancy version. Later assessment links exact supplied candidate CV and same tenant vacancy. Require locked CV validation and explicit changed-input authorization. Application/version uniqueness plus predecessor tuple guards continuity. Challenge link added after both sides exist. Eligible outcomes bind to predecessor when supplied. Reject omission of required challenge or stale authorization in service. Private self-assessment requires owner version absent explicit share, or separate vacancy context. Check active share under lock.
- All eight down methods explicitly throw. No automatic reversal after commit. Require single external transaction with abort on error, catalog and privilege checks before commit, no partial retry after uncertain commit, independently verified restore path. No failure injection or runtime validation performed.

See [scope review](HF-MVP-023-R17-46-TABLE-RECONCILIATION.md). Execution withheld.
