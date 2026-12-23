# R13 backup and restore verification

**Local empty-database restore passed, based on execution evidence supplied by the operator.** This review did not independently execute backup or restore. It does not establish disaster recovery readiness.

## Recorded evidence

The operator ran `prototype/verification/r13-restore-check.ps1` against the positively identified R11 source. The source was `hirefit_r11_dev`, PostgreSQL 18.6, with zero visible non-system relations before and after. The disposable restore database was `hirefit_restore_r13`, PostgreSQL 18.6, with zero visible non-system relations.

The archive was copied and its SHA-256 matched `A5A96127E425833D17750649DE39E0D23FBA38D80CC20399117BAFFEC3B6D359`. Archive listing and restore succeeded. The disposable container `hirefit-r13-restore-34192187626d`, ID `55bf58ea785dda22293308c338519573bee2665f4c46974c066637b95f56e65f`, was removed after verification.

## Scope and limitations

The restore used `--no-owner --no-privileges`. It does not verify restoration of ownership, grants, role membership, application permissions, populated records, historical evidence or audit integrity. Matching visible relation counts cannot prove every source property remained unchanged. The source inspection was read-only.

This local exercise does not establish scheduled backups, off-host durability, recovery objectives or production recovery. Platform and Security should independently review the execution evidence and verify populated synthetic restores and privilege reconstruction under separate authorization before operational reliance. No migration or source schema change was authorized or performed by this reviewer.

The retained ignored archive is `prototype/verification/.r13-evidence/r11-37016356-987d-4b1d-bc56-d0ed08ebd55a.dump`. The source container was returned to its initially stopped state after the checks. The script removes only the identity-checked disposable restore container.
