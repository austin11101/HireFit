"""No PHP loaded. Mutations are simulated in memory."""
import runpy
import os
import subprocess
import sys
from pathlib import Path
from unittest.mock import patch

script = Path(__file__).with_name("preflight.py")
mod = runpy.run_path(str(script))
root = script.absolute().parents[2]
env = {k:v for k,v in os.environ.items() if k.upper() in ("SYSTEMROOT", "WINDIR")}
cases = [
    (["--inspect"], {}, "inspected"),
    (["--execute"], {}, "mode"),
    (["--inspect", "--schema=public"], {}, "mode"),
    (["--inspect"], {"DB_DATABASE":"hirefit_r11_dev"}, "environment"),
    (["--inspect"], {"PGHOST":"unrelated.invalid"}, "environment"),
    (["--inspect"], {"DATABASE_URL":"synthetic-marker"}, "environment"),
    (["--inspect"], {"APP_ENV":"production"}, "environment"),
    (["--inspect"], {"R17_AUTHORIZED":"true"}, "environment"),
]
for args, extra, result in cases:
    run = subprocess.run([sys.executable, "-I", "-S", "-B", str(script), *args],
                         env={**env, **extra}, capture_output=True, text=True)
    if (run.returncode != int(result != "inspected") or run.stderr or
            '"result": "' + result + '"' not in run.stdout or
            any(v in run.stdout for v in extra.values() if v != "true")):
        raise RuntimeError("CLI test failed")
print("CLI cases passed:", len(cases))
original = Path.read_bytes
for ext, reason in [(".txt", "manifest"), (".php", "checksum")]:
    with patch.object(Path, "read_bytes", lambda p: original(p)+(b"!" if p.suffix == ext else b"")):
        if mod["inspect"](root, ["--inspect"], {}) != reason:
            raise RuntimeError(reason)
with patch.object(Path, "iterdir", lambda p: iter([])):
    if mod["inspect"](root, ["--inspect"], {}) != "inventory":
        raise RuntimeError("inventory")
print("Three mutation cases passed")
