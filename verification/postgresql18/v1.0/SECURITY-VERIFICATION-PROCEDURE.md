# PostgreSQL 18 Round 2 — Security verification procedure

## Capability assessment

**PROCEDURE INSUFFICIENT.** Static review by /root/security_capability and /root/platform_capability covered the revised procedure. Neither provisioned the instance in this investigation. These agent identities are assigned to offline review only. No independent live access route or reviewer execution capability has been demonstrated. A future live reviewer must be assigned separately and demonstrate independent access to the same daemon. The parent can locate docker.exe and node.exe with Get-Command. This establishes executable discovery only. Docker permissions, daemon identity, local socket access and privileges remain unverified.

## Responsibility and evidence matrix

Platform operates the future disposable instance. Security independently verifies it without provisioning or configuring it. /root/security_capability reviewed the procedure statically. No live reviewer has been confirmed. All live checks are blocked pending that assignment and access demonstration.

| Requirement | Operator | Independent verifier | Required access | Evidence and expected result | Stop condition | Current capability |
|---|---|---|---|---|---|---|
| Container identity | Platform | Security | Docker inspect exact new ID | Direct ID, name, image ID and phase match | Missing or mismatched ID | Template reviewed, live access unverified |
| Image digest | Platform | Security | Docker image inspect | Pinned digest and PG18 image configuration match | Digest or volume mismatch | Static digest reference available |
| Network and mounts | Platform | Security | Docker inspect | Network none, no ports, binds, extra hosts or privileged mode; expected tmpfs only | Unexpected path or connectivity | Live access unverified |
| Credential provenance | Platform | Security | Protected provisioning record and direct inspection | Synthetic credentials only, no inherited secrets or protected mounts | Unverified provenance or unexpected credentials | Live access unverified |
| Database identity and freshness | Platform | Security | Authorized local psql on new instance | Unique database, expected role, PostgreSQL 18, local socket and initial schema inventory | Unexpected database, version, objects or connection | SQL prohibited in this investigation |
| Effective privileges | Platform | Security | Authorized local read-only role and authentication inspection | Restricted role flags and memberships, public CREATE false, intended database CREATE true, SCRAM authentication | Elevated privilege or missing evidence | SQL prohibited in this investigation |
| Schema checksum | Platform | Security | Read access to artifact and REVIEW.md | SHA-256 matches reviewed value | Hash mismatch | Can be verified offline |
| Cleanup | Platform | Security | Docker inspect/list exact ID after removal | Removed ID absent, no shared resources touched | Identity mismatch or residual resource | Procedure only, live access unverified |

## Staged verification

Before provisioning, check the artifact hash with Get-FileHash and compare REVIEW.md. Confirm reviewer identity, separation of duties, access to the inspection tools and a protected channel for synthetic credentials. Get-Command docker verifies executable discovery only. Obtain explicit authority for a live access demonstration. Never treat a parent result as the reviewer's result.

After separately authorised creation, the reviewer independently inspects the stopped container and pinned image. After authorised startup and restricted-role bootstrap, the reviewer independently verifies database identity, initial inventory, effective privileges, role memberships and authentication rules. Only after all results match may fixture execution be released. Record UTC time, reviewer identity, exact ID, redacted outputs and exit codes. Repeat direct inspection for cleanup. A failed command or missing evidence stops execution.

Inspect environment variable names and provenance in a protected context. Do not print full environment values or passwords. Never capture container environment values in shared logs. Inspect image environment metadata through a local filter that returns only PG_MAJOR and PGDATA, and verify all other key names against the approved image baseline.

For a future authorized inspection, capture image metadata into a local variable and emit only the selected values and key names. For example in PowerShell

```powershell
$envJson = docker image inspect 'postgres@sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583' --format '{{json .Config.Env}}'
if ($LASTEXITCODE -ne 0) { throw 'Image inspection failed' }
$entries = $envJson | ConvertFrom-Json
$entries | ForEach-Object {
  $key, $value = $_ -split '=', 2
  if ($key -in @('PG_MAJOR','PGDATA')) { "$key=$value" } else { $key }
}
Remove-Variable envJson, entries
```

Container environment inspection needs an equivalent protected local filter and provisioning provenance review. Key names alone cannot establish that values are synthetic.

## Status and investigation boundary

BLOCKED. This is an offline procedure for a future separately authorised run. No container, database connection, SQL execution or schema change was performed in this investigation.

The Round 2 report and conversation establish that the parent created and inspected a stopped container, requested independent Security inspection, waited without receiving a result and removed the container. The live reviewer produced no command output, error, approval request or identity/privilege evidence. The exact reason for nonresponse is unknown. Docker permission denial occurred in an earlier review, but no such error is recorded for Round 2. The record cannot distinguish tool permission, agent execution failure, delayed response or another cause. The removed instance cannot now be independently inspected.

The procedural gap was the absence of an auditable reviewer execution result and a pre-established way for a separate reviewer to obtain Docker access and perform the checks. The reviewer must demonstrate direct access to the same Docker daemon and the new container under its own execution context. A parent transcript or screenshot is insufficient. If the reviewer cannot obtain access, capture the tool error or approval denial and leave the gate blocked.

## Separation of duties

Platform creates and configures only the authorised disposable instance. A Security/Privacy reviewer who did not provision or configure it independently runs the checks below. The reviewer records identity, UTC time, exact container ID, redacted command output and exit status. Platform retains its own separate record. Review actual output against the approved values before authorising schema execution. Any missing, failed or inconsistent check stops execution. The same independent reviewer verifies cleanup.

The commands below are templates only. Replace placeholders with verified values for a new authorised instance. Never run against an existing database or use inherited connection settings. Obtain synthetic passwords through a protected ephemeral channel and do not record them in logs. Identity/privilege SELECTs are read-only but require the future database-access authorisation. No SQL is executed by this document.

## Live checklist

| Check | Independent command or procedure | Expected result | Retain | Reviewer and stop condition |
|---|---|---|---|---|
| Container identity | docker inspect <full-id> --format '{{.Id}} {{.Name}} {{.Image}} {{.Config.User}} {{.State.Status}}' | Exact newly created ID, expected name, pinned image ID, postgres user, expected phase | Output and timestamp | Security checks directly; stop on mismatch or absent output |
| Image digest | docker image inspect postgres@sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583 --format '{{.Id}} {{json .RepoDigests}} {{json .Config.Volumes}}' | Digest matches pinned image; verify PG_MAJOR and PGDATA using the protected filter above; declared volume covered by tmpfs | Selected metadata only | Security compares actual container image ID; stop if unavailable or different |
| Network and mounts | docker inspect <full-id> --format '{{json .HostConfig}} {{json .Mounts}} {{json .NetworkSettings.Networks}}' | NetworkMode none, no port bindings, binds, volumes-from, host sockets, extra hosts or privileged mode; read-only root and only approved tmpfs paths | Direct inspect output | Security checks all fields; stop on unexpected connectivity or storage |
| Credentials | Inspect only the new container environment and provisioning invocation in a protected session. Verify explicit synthetic POSTGRES variables, no inherited environment, credential files, host mounts, cloud credentials or connection strings. Never retain raw passwords | Only synthetic credentials and image defaults; no protected credentials or host access | Redacted variable names and provenance, reviewer outcome | Security independently checks; stop if credentials or provenance cannot be established |
| Database freshness and identity | After authorised startup, use docker exec -e PGPASSWORD=<synthetic-secret> <full-id> psql -X -qAt -v ON_ERROR_STOP=1 -U <role> -d <unique-db> -c "SELECT current_database(),current_user,session_user,current_setting('server_version_num'),inet_server_addr() IS NULL; SELECT nspname FROM pg_namespace ORDER BY 1;" | Unique fresh database, expected user/session user, major 18, local socket, only initial system/public schemas before fixture creation | Redacted output, instance and database identity | Security independently verifies; stop if any mismatch or unexpected objects |
| Effective privileges | Same local socket as fixture_runner, SELECT rolsuper,rolcreatedb,rolcreaterole,rolreplication,rolbypassrls FROM pg_roles WHERE rolname=current_user; then SELECT has_schema_privilege(current_user,'public','CREATE'),has_database_privilege(current_user,current_database(),'CREATE'); inspect role memberships and pg_hba_file_rules as authorised admin | All role flags false, public CREATE false, only intended database CREATE true, no privileged memberships, SCRAM local authentication | Read-only results and role setup record | Security checks; stop on elevated rights or inability to inspect |
| Schema checksum | Get-FileHash verification/postgresql18/v1.0/schema.sql -Algorithm SHA256 | E46EA0C2828C68E2DD2EEFC1B3C37B1238C31E2E8246D45145B42D523ADA9C18, matches REVIEW.md | Hash and reviewed reference | Security compares; stop on mismatch |
| Execution gate | Record reviewer decision and output before any fixture DDL. Use psql -X --single-transaction -v ON_ERROR_STOP=1 with the reviewed file and controlled SET LOCAL search_path in the artifact | Explicit transaction, correct instance and restricted role; no migration or extra schema objects | Signed-off reviewer record and command output | Security releases only the verified instance; stop on missing evidence |
| Cleanup | docker stop <full-id>; docker rm <full-id>; docker ps -a --filter id=<full-id> --format '{{.ID}} {{.Names}}' | Only the verified disposable ID removed, final list empty; tmpfs discarded | Commands, exit status and empty result | Security independently confirms; stop and escalate on identity mismatch, never broadly prune |

No protected database access is required. Do not rely on network none alone, since mounts and credentials can provide alternative paths. The reviewer must verify both the live configuration and identity queries independently. A reviewer who cannot access Docker or perform the authorised read-only identity checks cannot approve the gate. The current offline investigation cannot demonstrate live capability.
