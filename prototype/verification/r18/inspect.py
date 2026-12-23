"""Bounded Docker metadata inspection for the dedicated R18 verification resources."""
import json
import subprocess
import sys
from datetime import datetime, timezone

CONTAINER = "2f064e15cc742c45d0649d843865e4a6113947e8e130ae493f2e9c0e2bc0b25c"
NETWORK = "c723a1064d4c36147eb1e32be708d4e80d63c02fe7086caa6d9f74d9a730b38e"
CHECKS = {
    "daemon": ["version", "--format", "{{.Server.Version}}"],
    "container": ["inspect", "--format", "{{.Id}} {{.Image}} {{.State.Status}} {{json .HostConfig.PortBindings}}", CONTAINER],
    "network": ["network", "inspect", "--format", "{{.Id}} {{.Internal}} {{json .Options}} {{len .Containers}}", NETWORK],
}

def expected(name, output):
    if name == "daemon":
        return bool(output.strip())
    if name == "container":
        image = "sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583"
        return output.strip() == f"{CONTAINER} {image} running {{}}"
    network, internal, remainder = output.strip().split(" ", 2)
    options, count = remainder.rsplit(" ", 1)
    flags = json.loads(options)
    return (
        network == NETWORK and internal == "true" and count == "1"
        and flags.get("com.docker.network.bridge.gateway_mode_ipv4") == "isolated"
        and flags.get("com.docker.network.enable_ipv6") == "false"
    )


def main():
    for name, command in CHECKS.items():
        started = datetime.now(timezone.utc)
        evidence = {"check": name, "started": started.isoformat(), "command": ["docker", *command]}
        try:
            result = subprocess.run(["docker", *command], capture_output=True, text=True, timeout=8)
            evidence.update(exit=result.returncode, stdout=result.stdout.strip(), stderr=result.stderr.strip())
            passed = result.returncode == 0 and not result.stderr and expected(name, result.stdout)
        except (OSError, subprocess.TimeoutExpired, ValueError, AttributeError) as exc:
            evidence.update(error=type(exc).__name__)
            passed = False
        evidence.update(passed=passed, elapsed_seconds=(datetime.now(timezone.utc) - started).total_seconds())
        print(json.dumps(evidence))
        if not passed:
            return 1
    return 0

if __name__ == "__main__":
    sys.exit(main())
