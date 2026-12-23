# R17 runner verification

Operator runner17, 2026-12-22 UTC. Offline inspection passed. Live runner privileges and target enforcement remain unverified. See [design](HF-MVP-023-R17-MIGRATION-RUNNER-DESIGN.md).

From repository root:

~~~text
python -I -S -B prototype/verification/r17/preflight.py --inspect
python -I -S -B prototype/verification/r17/test_preflight.py
~~~

Preflight SHA-256 26FEBD71B5DEE21F1D781FEBF120941B303FFE3E5C01833139D06C8176BC4247. [Tests](verification/r17/test_preflight.py) SHA-256 4316F1093EE6B6DED04D28D9A7BF2953D5A7BD7504828AB3A32E978FB109673A.

| Check | Observed |
|---|---|
| Pinned eight-file inspection | inspected at 07:08:40 UTC |
| Empty argument list | mode denial |
| Eight subprocess cases | One valid inspection. Execution flag and schema override rejected. R11 database, unrelated host, synthetic URL, production environment and authorization override rejected. No stderr or synthetic marker leakage. |
| Three in-memory mutations | Changed manifest, changed first PHP bytes and empty inventory rejected. Original files unchanged. |

The offline program accepts no destination. Negative cases rejected inputs before any connection. No live credential, role, target, network segregation, transaction, restore, database permission denial or migration tests were performed here. A dedicated database principal has not been provisioned by this workstream. No inference of independent approval.
