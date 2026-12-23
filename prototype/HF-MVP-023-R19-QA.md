# R19 independent QA

Reviewer /root/qa19 on 23 December 2026 UTC. I did not implement the runner, configure the environment or provision credentials. The review covers inspection and synthetic privilege checks only.

## Offline checks

Executed from the repository root at 06:34 UTC.

~~~text
python -I -S -B prototype/verification/r17/preflight.py --inspect
python -I -S -B prototype/verification/r17/test_preflight.py
~~~

Both returned zero. The manifest hash was 40a58440de94cf1cb1b5d64b5c03b00d06349bdb14d9ebc86ed990b65cfade60. The preflight verified all eight ordered [R16 files](HF-MVP-023-R16-MIGRATION-CHECKSUMS.txt) as bytes. Each event reported execution false.

| Case | QA observation |
|---|---|
| Eight subprocess cases | Inspection passed. Execution and schema arguments, R11 database, unrelated host, URL, production environment and synthetic authorization override rejected. |
| Three simulated mutations | Altered manifest and first file bytes, plus empty inventory rejected. |
| Independent missing manifest | In-memory Path.lstat mock raised FileNotFoundError for the manifest. Inspection returned inspection_error, exit one. |
| Independent authorization challenges | Execution requested without authorization and with invalid or expired placeholders. All three returned mode, exit one, empty stderr. The runner refuses execution before parsing authorization. Signature and expiry enforcement still require an execution design and separate review. |

## Synthetic live reproduction

The sandbox loopback request failed and a host retry was interrupted after 120.1 seconds. I inspected the fixed broker and submitted nonce 29d2df89c198c27e using the file route. I verified the echoed challenge, exact 12 results and exit codes by independent assertions on qa.result. SHA-256 was 0db3c59e5c444b49d54c873c521e9a49b463cb5157aa843fe5847bc3257901fc.

- Nine denials returned exit 1 and SQLSTATE 42501 after BEGIN. These covered table, schema and temporary creation, alter, drop, ownership, role creation, role switching and restricted schema read.
- PUBLIC grant attempt returned exit zero with warning 01007 and zero matching grant rows before rollback.
- Wrong peer and denial database each returned exit 2 with peer authentication and CONNECT errors respectively.

QA accepts these 12 synthetic outcomes through the operator-hosted broker. The nonce correlates the response with the request. It cannot authenticate the producer or prove runtime identity independently of the operator. QA had no direct daemon access. Separate Security review and release authorization remain required.
