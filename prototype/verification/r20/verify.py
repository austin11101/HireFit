"""Offline R20 record verification. This module does not authorize or execute DDL."""
import hashlib
import json
import re
import stat
import subprocess
from datetime import datetime, timedelta
from pathlib import Path


PIN = "40a58440de94cf1cb1b5d64b5c03b00d06349bdb14d9ebc86ed990b65cfade60"
DOMAINS = {"evidence": "hirefit-evidence-v1", "authorization": "hirefit-migration-v1"}


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def unique_pairs(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, "duplicate key")
        result[key] = value
    return result


def digest(data):
    return hashlib.sha256(data).hexdigest()


def artifact(root, name):
    require(isinstance(name, str) and all(
        re.fullmatch(r"[A-Za-z0-9_-][A-Za-z0-9_.-]*", part)
        and not part.endswith(".")
        and not re.fullmatch(r"CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9]", part.split(".")[0], re.I)
        for part in name.split("/")
    ), "artifact path")
    require(root.resolve() == root.absolute(),
            "redirected root")
    path = root
    for part in name.split("/"):
        path = path / part
        info = path.lstat()
        require(not path.is_symlink() and not getattr(info, "st_file_attributes", 0) & 1024,
                "redirected artifact")
    require(stat.S_ISREG(info.st_mode) and info.st_nlink == 1, "artifact type")
    return path.read_bytes()


def timestamp(value):
    require(isinstance(value, str) and value.endswith("Z"), "UTC timestamp")
    return datetime.fromisoformat(value)


def signature_record(executable, policy, record_path, signature_path, kind):
    """The executable, policy and signer file must come from protected storage."""
    principal = policy["principal"]
    require(digest(Path(policy["signers"]).read_bytes()) == policy["signers_sha256"],
            "signer policy")
    raw = Path(record_path).read_bytes()
    require(len(raw) <= 1048576, "record size")
    result = subprocess.run([
        str(executable), "-Y", "verify", "-f", str(policy["signers"]), "-I", principal,
        "-n", DOMAINS[kind], "-s", str(signature_path),
    ], input=raw, capture_output=True, timeout=8)
    require(result.returncode == 0, "signature")
    record = json.loads(raw, object_pairs_hook=unique_pairs)
    fields = {
        "evidence": {"captured_at", "context", "execution_identity", "custody_ref", "artifacts"},
        "authorization": {"target", "requester", "operation", "authorization_id",
                          "issued_at", "expires_at", "manifest_sha256", "migrations"},
    }
    require(isinstance(record, dict) and set(record) == fields[kind] | {"kind", "signer"}, "record fields")
    require(record["kind"] == kind and record["signer"] == principal, "record type or signer")
    return raw, record


def verify_evidence(record, root, expected_head):
    """Head is the independently retained SHA-256 of the original signed bytes."""
    data, fields = record
    require(digest(data) == expected_head, "obsolete or unexpected evidence")
    for key in ("context", "execution_identity", "custody_ref"):
        require(isinstance(fields[key], str) and fields[key].strip(), "evidence context")
    timestamp(fields["captured_at"])
    items = fields["artifacts"]
    require(isinstance(items, dict) and items, "empty inventory")
    for name, expected in items.items():
        require(digest(artifact(root, name)) == expected, "evidence artifact mismatch")


def verify_authorization(record, root, manifest_name, *, now, authenticated_requester,
                         observed_target, used_ids):
    """Read-only rehearsal of the admission checks. Reservation belongs to a trusted ledger."""
    require(record["operation"] == "synthetic-rehearsal", "operation")
    require(record["requester"] == authenticated_requester, "requester")
    require(record["target"] == observed_target and set(observed_target) ==
            {"cluster_id", "database", "schema", "role", "runner_sha256"}, "target")
    require(all(isinstance(value, str) and value for value in observed_target.values())
            and re.fullmatch(r"[0-9a-f]{64}", observed_target["runner_sha256"]), "target fields")
    issued, expires = map(timestamp, (record["issued_at"], record["expires_at"]))
    require(issued <= now < expires and expires - issued <= timedelta(hours=1), "validity")
    nonce = record["authorization_id"]
    require(isinstance(nonce, str) and re.fullmatch(r"[A-Za-z0-9_-]{16,64}", nonce)
            and nonce not in used_ids, "authorization ID or replay")
    manifest = artifact(root, manifest_name)
    require(digest(manifest) == PIN == record["manifest_sha256"], "manifest")
    rows = [line.split("  ") for line in manifest.decode("ascii").splitlines()]
    require(len(rows) == 8 and record["migrations"] == [name for _, name in rows], "migration list")
    folder = "verification/r16-migrations/"
    require(sorted(p.name for p in (root / folder).iterdir()) == sorted(n for _, n in rows),
            "migration inventory")
    for expected, name in rows:
        require(digest(artifact(root, folder + name)) == expected, "migration checksum")
