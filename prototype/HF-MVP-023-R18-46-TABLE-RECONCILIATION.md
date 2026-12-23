# R18 database scope

Database Architect db17 reconfirmed the [R16 baseline comparison](HF-MVP-023-R16-46-TABLE-RECONCILIATION.md) using the [offline audit](verification/r16-review.py). Retain the [R17 mapping](HF-MVP-023-R17-46-TABLE-RECONCILIATION.md) without change.

| Classification | Count |
|---|---:|
| Baseline relations | 46 |
| Same-name counterparts | 12 |
| Renamed functional counterparts | 6 |
| Deferred baseline relations | 28 |
| Additional proposed structures | 15 |
| Proposed implementation tables | 33 |

The 18 counterparts plus 15 additions form a reduced proposal. The six mappings B11, B19, B20, B25, B32 and B46 denote functional overlap only. No physical schema approval or replacement of the 46 relations. Disposable metadata is outside both counts. Require separate acceptance of bigint identity, JSON snapshots, deferred governance and service controls. PO-DEC-002/003 restrictions continue.
