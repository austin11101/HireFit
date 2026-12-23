import sqlite3
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from threading import Barrier

from replay_ledger import claim, initialize


class ReplayLedgerTests(unittest.TestCase):
    def test_concurrent_redemption_and_failed_operation(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "claims.sqlite"
            initialize(path)
            ready = Barrier(8, timeout=5)

            def redeem(_):
                ready.wait()
                return claim(path, "fixture-authorization-1", "a" * 64)

            with ThreadPoolExecutor(max_workers=8) as pool:
                outcomes = list(pool.map(redeem, range(8)))
            self.assertEqual(sum(outcomes), 1)
            # The operation aborted after claiming. A new connection still rejects reuse.
            self.assertFalse(claim(path, "fixture-authorization-1", "b" * 64))
            self.assertTrue(claim(path, "fixture-authorization-2", "b" * 64))

    def test_missing_and_uninitialized_ledger_fail_closed(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "missing.sqlite"
            with self.assertRaises(FileNotFoundError):
                claim(path, "fixture-authorization-1", "a" * 64)
            self.assertFalse(path.exists())
            path.touch()
            with self.assertRaises(sqlite3.OperationalError):
                claim(path, "fixture-authorization-1", "a" * 64)


if __name__ == "__main__":
    unittest.main()
