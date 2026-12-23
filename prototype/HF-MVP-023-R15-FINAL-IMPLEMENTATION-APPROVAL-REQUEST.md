# R15 v1.1 local physical implementation decision

**BLOCKED — TECHNICAL DESIGN.** Withhold execution. This package defines a proposed local subset only. Require a separate signed release against the exact manifest after the controls below pass.

Target only hirefit_r11_dev on PostgreSQL 18.6, hirefit-r11-postgres e177fd5011add4043b91ab2e358012a808eca7904a95eb10fe1bc874160933c0, hirefit-r11-pgdata, loopback port 61398, image sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583. Zero public relations observed. Stop on drift.

The proposed scope creates 33 empty tables and their declared constraints, indexes and identity sequences. Twelve names match the 46-table baseline, 34 baseline names are absent and 21 draft names differ or add structures. No baseline replacement. See the [scope register](HF-MVP-023-R15-46-TABLE-RECONCILIATION.md), [ERD](HF-MVP-023-R15-ERD.md) and [security and technical review](HF-MVP-023-R15-SECURITY-AND-TECHNICAL-REVIEW.md).

## Ordered SHA-256 manifest under verification/r15-migrations

~~~
498e3e7c6ee7a3dbd5019874bccef23c43e680a5136c8a6ac8d3080b442f2b7d  2027_01_01_000000_create_canonical_users.php
de7acdc3e44b0b78916ca2716a1c8a317f27273720c5bb562083d2d04655a455  2027_01_01_000001_add_account_lifecycle.php
2a8984889ff7c174cfeecd1edebcf7413f09f5642ad87fc4573677a8acb47e26  2027_01_01_000002_create_identity_and_authority.php
4a4a41c7ab889d9ab9a194ef1d7a42a4fd49ba78d6b22906d7c023b70f4c6844  2027_01_01_000003_create_organisation_boundaries.php
6ada6dbf9b6da235631a7a7b54768d68580285795f158fb1a6bd6e85b5ce164c  2027_01_01_000004_create_grant_lifecycle.php
068c0421d6ad6f3783f1780ddd1eceaaf77ba47bbc0c06ca29594399b64c4483  2027_01_01_000005_create_ownership_events_and_audit.php
0a23d136ed1c27761ade7b79306eb20bf413ad72ce67f3de6d524f886af82751  2027_01_01_000006_create_cv_and_vacancy_versions.php
fd3633a9fe10b822e83772dfd409e5e608bea9186df90a98eabc5a3100a569ea  2027_01_01_000007_create_application_and_assessment_history.php
~~~
## Bound design files
- 71C507D570C51FB1F58201D84135F068B98DA76DF1C0FAF11591A92508B79267  HF-MVP-023-R15-46-TABLE-RECONCILIATION.md
- 975143B47B986FAB711E3217B1428399D416233D8B58D45B4D3298EA4B4823ED  HF-MVP-023-R15-ERD.md
- 9FFB35EA3BECB07675EC8C76A3A485F65A96BD2BD49C0D4652F5E848BA704A0F  HF-MVP-023-R15-SECURITY-AND-TECHNICAL-REVIEW.md

## Release conditions

Require Database Architect and Technical Lead approval for bigint compatibility, the reduced scope and service controls. Independent Security must confirm effective ACLs, egress and live privileges. Platform must approve target-specific backup, restore checkpoints, timeouts and a dedicated migration owner restricted to this database and public schema. Keep runtime CONNECT only. QA must verify the exact files and failure cases on a separately authorized disposable migrated clone. The prior generic 100-row restore does not prove business recovery.

After separate release execute only these up methods in order under exclusive maintenance, fixed public search path and one transaction with an external hash ledger. Exclude automatic discovery and the Laravel ledger. Compare all keys, indexes, permissions and objects before commit. Roll back on mismatch. Investigate uncertain commits before retry. Down methods refuse deletion. Committed changes require separately approved recovery.

No imports, seeds, accounts, grants, recovery operations, disposal, matching changes or deployment. [Outstanding appointments and policies](HF-MVP-023-R14-OUTSTANDING-DECISIONS.md) gate operations. Both reads remain disabled. Decision, date, reviewers and release window pending.
