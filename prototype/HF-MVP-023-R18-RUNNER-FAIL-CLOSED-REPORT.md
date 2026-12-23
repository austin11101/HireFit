# R18 runner fail-closed verification

QA reviewer /root/qa17, 2026-12-22 07:22 UTC. Reviewed [preflight](verification/r17/preflight.py), SHA-256 26FEBD71B5DEE21F1D781FEBF120941B303FFE3E5C01833139D06C8176BC4247. No code changes.

From repository root, run with isolated Python and no environment overrides.

~~~text
python -I -S -B prototype/verification/r17/preflight.py --inspect
python -I -S -B prototype/verification/r17/test_preflight.py
~~~

| Independent observation | Result |
|---|---|
| Clean inspection | Exit 0. Begin, eight file hash records, inspected. Every record execution=false. |
| R17 regression suite | Eight subprocess checks and three in-memory mutations passed. Execution and public-schema override denied. DB_DATABASE, PGHOST, DATABASE_URL, APP_ENV and R17_AUTHORIZED overrides denied. Manifest mutation, PHP mutation and missing inventory returned manifest, checksum and inventory respectively. |
| Additional CLI checks replacing --inspect | No arguments, --execute, --execute --authorization=invalid-marker, --execute --expires=2000-01-01, --rollback, --inspect --role=wrong and --inspect --target=wrong each exited 1 with mode denial, no stderr, no marker reflected and execution=false. |
| Simulated absent manifest | In isolated Python use unittest.mock.patch on pathlib.Path.lstat to raise FileNotFoundError only for .txt paths. Run preflight as __main__ via runpy.run_path with --inspect. Observed inspection_error, exit 1. No file removed. |

The offline utility accepts only inspection. Its mode check rejects all apply attempts before parsing authorization. This proves denial, not validation of expiry or signatures. It never loads PHP or contacts PostgreSQL. The database role, schema and target are not authenticated here. Never convert an inspected event to a release. No database changes or automatic rollback occurred.

Any future executor needs a separately approved record binding target cluster, role, schema, immutable build and manifest, validity window and authorized operation. Independently recheck these against the live session before allowing any change. Require operating-system network isolation and trusted immutable files. Python audit hooks alone do not enforce that boundary.
