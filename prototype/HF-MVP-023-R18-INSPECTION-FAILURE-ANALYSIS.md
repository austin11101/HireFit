# R18 • Independent inspection failure analysis

Reviewer /root/security17, 22 December 2026. I requested escalated PowerShell via tools.exec_command during the R17 live window. It combined Get-Date, docker inspect by full ID (selected fields in PowerShell), docker network inspect hirefit-r17-private and docker exec by ID cat /proc/net/route. The tool reported user interruption at 601.2 s. Even the leading timestamp was absent. No child start receipt, stdout, stderr, exit code or process timing survived. The interruption is confirmed at the orchestration boundary. It was not a measured Docker timeout. Whether approval was pending, the process ran, output was buffered, a pipe blocked or daemon access failed cannot be reconstructed. No relay was invoked. No proof of deadlock or empty success. Recover the original approval and process-start trace to narrow this further.

On 22 December 09:21:59 +02 sandbox docker version gave client 29.8.2 and access denied on npipe dockerDesktopLinuxEngine. Combined shell completed in 0.84 s, individual exit unavailable. Escalated version-only probe returned both versions 29.8.2, exit 0. Elevated daemon access exists, without evidence of a daemon-enforced read-only role. This proves an access boundary today, not the original cause.

## Independent bounded reproduction

Use separate process argument arrays from trusted host Python, subprocess.run with capture_output=True and timeout=8, no shell. Catch TimeoutExpired as failure and stop. Require exit zero, nonempty stdout, no stderr, valid expected fields and pinned identity. Capture local ISO times, monotonic elapsed, return code and byte counts. Never persist raw inspect, process or credential text. Bound approval separately by yielding the tool request and returning blocked if no receipt within the live window. Process timeout cannot limit an approval wait.

22 December +02 observed results, no stderr, both exit 0

- 09:23:35.228126–09:23:35.285536 (57 ms) docker version --format '{{.Client.Version}} {{.Server.Version}}' returned 29.8.2 twice.
- 09:23:35.285613–09:23:35.338541 (53 ms) docker inspect --format '{{.State.Status}} {{.State.StartedAt}} {{.State.FinishedAt}}' 09b83e77978b6fd805c62d6274223c5959625f49ce1097737ca17c811b337388 returned exited, 07:08:34.164802563Z to 07:16:56.095046931Z. The operator announced the original request window as live. Actual launch timing relative to shutdown is unknown. No restart performed.

## 23 December diagnostic update

The first operator script treated nonempty Docker metadata as a successful probe even with a stopped container. Added running-state, digest, ID, empty port map, internal isolated network and endpoint-count requirements. Rechecked all three probes at 06:28:14 UTC, exit zero, empty stderr. Timings were 56, 53 and 52 ms. The script is pinned to this disposable run and should reject missing resources after cleanup.
