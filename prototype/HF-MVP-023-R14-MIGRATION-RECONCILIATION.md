# R14 migration reconciliation v1.0

Only verification/r14-migrations is under review. R13 originals are unchanged. The [inventory](HF-MVP-023-R14-46-TABLE-RECONCILIATION.md) gives exact columns, nullability, keys and indexes. Use [ordered hashes](HF-MVP-023-R14-MIGRATION-CHECKSUMS.txt) before review. All files passed PHP parsing. PostgreSQL 18 syntax and Laravel transaction behavior were reviewed statically. No database compatibility test was executed.

| Order | Dependency and postcondition | Classification and issue |
|---|---|---|
| 000000 | Empty public schema → users, normalized unique email | BLOCKED BY UNRESOLVED DESIGN. Confirm bigint vs working UUID, ledger and auth dependencies. |
| 000001 | Users → pending classification and nonnegative session generation | BLOCKED BY UNRESOLVED DESIGN. Depends on approved identity target. |
| 000002 | Users → one private profile, operator authority binding and catalogue | REQUIRES REVISION. Complete structured profile field mapping. |
| 000003 | Users and authority → roles, membership, recovery | BLOCKED BY UNRESOLVED DESIGN. Verify operator recovery and tenant writer boundaries. |
| 000004 | Authority and catalogue → request, approvals and grants | BLOCKED BY UNRESOLVED DESIGN. Prior-grant FK follows grant table. Dual approval, matching times and independence require locked service checks. |
| 000005 | Membership and recovery → ownership history, receipts and audit | REQUIRES REVISION. Supply restricted writer and redacted-reader privilege manifest. |
| 000006 | Profiles and organisations → versioned CVs, projects and vacancies | BLOCKED BY UNRESOLVED DESIGN. Install selection and current pointers after versions. Confirm extraction mapping. |
| 000007 | All version keys → drafts, applications, evidence, history, JD, private and formal assessments | REQUIRES REVISION. Bind submitted vacancy version explicitly and review JSON content contract. Challenge FK follows challenge table. |

Run only a separately authorized exact allowlist, with a target-specific migration owner, fixed public search path, collision checks and reviewed lock budgets. Standard Laravel migration discovery could add a migrations ledger and import prototype files. Exclude both from the 33-table scope. For this proposal require a separately reviewed runner with external hash ledger and one PostgreSQL transaction across all eight up methods. Abort before commit on object, ACL or checksum drift. Avoid automatic retries after uncertain commit. Inspect metadata first. No destructive up operations identified. All down methods throw. DDL on existing parents can block concurrent access. Quiesce writers, roll back failures before commit and require separate reviewed forward correction or restore after commit.

Application role must have no ownership, DDL, grant option, raw audit reads or unrestricted history updates. Use narrow service paths for mutations, append-only audit/event access and single-decision challenge changes. Keep permissions denied until privileges are reviewed and tested.
