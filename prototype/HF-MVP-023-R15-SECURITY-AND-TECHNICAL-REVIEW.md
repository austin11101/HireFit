# R15 operator checks and technical review

Docker 29.8.2 showed R11 stopped. The operator checked the recorded container ID, image, volume, loopback binding and bridge, started R11, ran a read-only catalog transaction and Laravel verification, and stopped R11 in cleanup. The dedicated bridge had one attachment and internal=false. The source returned hirefit_r11_dev, version 180006, zero public relations, zero other connection-enabled databases accessible by the app role and zero direct memberships. Laravel 12.77.0 connected as hirefit_r11_app. CONNECT true. Superuser, createdb, createrole, replication, bypass RLS, database CREATE, TEMPORARY and public CREATE false.

Both credential files have four inherited ACL entries each. Effective file access, Docker metadata exposure, rotation, registry provenance beyond local digest, outbound isolation and independent live verification remain open. No host security changes made.

## R14 independent findings

IR1. Bigint matches local Laravel migration source only. No UUID conversion. Require explicit first and last names at onboarding. No demo linkage. The local subset excludes full structured history.

IR2. New composite keys bind JD version to its owner and enforce candidate ownership absent a share. When shared, lock the authorization and check current purpose and revocation. Submission now pins exact vacancy version under the tenant key. Preserve it separately from assessment version and require explicit authorization for changed inputs.

IR3. The challenge FK now requires an eligible correction or reassessment outcome. Keep reviewer authorization, current version checks and atomic audit under the application lock. No reassignment or overwrite. Reject stale challenges and any attempt to bypass authorization by omitting a challenge.

IR4. Runtime remains CONNECT only. No table grants. Require restricted write interfaces, no direct audit/history updates, redacted reviewer access, durable denial handling and locked current authority checks before later activation.

IR5. Exclude Laravel discovery and its ledger. A reviewed single-transaction runner with external checksums is required before release. No runner executed. Test T01–T15 from the [matrix](HF-MVP-023-R14-CONSTRAINT-AND-CONCURRENCY-MATRIX.md) plus foreign JD without share, revoked share, wrong submission version and an upheld challenge on a separately authorized synthetic clone. All remain unexecuted.
