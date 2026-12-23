"""R17 offline inspection. No execution mode, endpoints or credential providers."""
import sys
import os
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path

PIN = "40a58440de94cf1cb1b5d64b5c03b00d06349bdb14d9ebc86ed990b65cfade60"
MANIFEST = "HF-MVP-023-R16-MIGRATION-CHECKSUMS.txt"


def guard(event, args):
    if event.startswith(("socket.", "subprocess.", "ctypes.", "os.exec", "os.spawn",
                         "os.system", "os.startfile", "os.posix_spawn", "os.fork")):
        raise PermissionError("offline")


def record(event, **details):
    print(json.dumps(dict(time=datetime.now(timezone.utc).isoformat(), event=event,
                          execution=False, **details)), flush=True)


def regular(path):
    stat = path.lstat()
    return not (getattr(stat, "st_file_attributes", 0) & 1024 or path.is_symlink())


def inspect(root, args, env):
    record("begin", manifest=PIN)
    if args != ["--inspect"]:
        return "mode"
    if any(k.upper().startswith(("PG", "DB_", "DATABASE_", "APP_ENV", "R17_", "LARAVEL_"))
           for k in env):
        return "environment"
    manifest = root / MANIFEST
    folder = root / "verification" / "r16-migrations"
    if not all(regular(p) for p in (root, folder.parent, folder, manifest)):
        return "redirect"
    data = manifest.read_bytes()
    if hashlib.sha256(data).hexdigest() != PIN:
        return "manifest"
    rows = [line.split("  ") for line in data.decode("ascii").splitlines()]
    if len(rows) != 8 or sorted(p.name for p in folder.iterdir()) != [n for _, n in rows]:
        return "inventory"
    for i, (digest, name) in enumerate(rows):
        file = folder / name
        if not regular(file) or not file.is_file() or file.stat().st_nlink != 1:
            return "file"
        if hashlib.sha256(file.read_bytes()).hexdigest() != digest:
            record("mismatch", ordinal=i)
            return "checksum"
        record("verified", ordinal=i, name=name, sha256=digest)
    return "inspected"


if __name__ == "__main__":
    sys.addaudithook(guard)
    try:
        result = inspect(Path(__file__).absolute().parents[2], sys.argv[1:], os.environ) if (
            sys.flags.isolated and sys.flags.no_site and sys.flags.dont_write_bytecode
        ) else "interpreter"
    except Exception:
        result = "inspection_error"
    record("finish", result=result)
    sys.exit(0 if result == "inspected" else 1)
