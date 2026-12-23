# R20 database scope reconciliation

Technical and database scope reviewer /root/r20technical reran the offline r16-review.py source comparison on 23 December 2026. The script validated the inventory, the R16 manifest, 82 extracted references and their composite uniqueness signatures. This is static text inspection. Runtime semantics require separate verification. [R16 row-by-row comparison](HF-MVP-023-R16-46-TABLE-RECONCILIATION.md)

| Classification | Count |
|---|---:|
| Baseline relations | 46 |
| Same-name counterparts | 12 |
| Renamed functional counterparts | 6 |
| Deferred baseline relations | 28 |
| Additional proposed structures | 15 |
| Proposed implementation tables | 33 |

Same names and functional counterparts are preliminary scope mappings. Column, type, constraint and lifecycle equivalence require separate acceptance. The baseline remains authoritative for the larger scope. The 33-table reduced proposal requires explicit acceptance before any migration decision.
