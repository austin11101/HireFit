"""Synthetic SSH signature and admission tests. No live authority or database required."""
import copy
import json
import os
import shutil
import subprocess
import tempfile
import unittest
from datetime import datetime
from pathlib import Path

from verify import DOMAINS, PIN, digest, signature_record, verify_authorization, verify_evidence


PROTOTYPE = Path(__file__).resolve().parents[2]
MANIFEST = "HF-MVP-023-R16-MIGRATION-CHECKSUMS.txt"
SSH = Path(os.environ["SystemRoot"]) / "System32" / "OpenSSH" / "ssh-keygen.exe"


class VerificationTests(unittest.TestCase):
    def setUp(self):
        workspace = tempfile.TemporaryDirectory()
        self.addCleanup(workspace.cleanup)
        self.root = Path(workspace.name)
        self.key = self.root / "signing"
        self.record = self.root / "record.json"
        self.sig = self.root / "record.json.sig"
        self.command("-q", "-t", "ed25519", "-N", "", "-f", str(self.key))
        pub = self.key.with_suffix(".pub").read_text(encoding="ascii").split()[:2]
        signers = self.root / "allowed"
        signers.write_text("test-reviewer " + " ".join(pub) + "\n", encoding="ascii")
        self.policy = {"principal": "test-reviewer", "signers": signers,
                       "signers_sha256": digest(signers.read_bytes())}
        self.evidence = self.root / "evidence.txt"
        self.evidence.write_bytes(b"synthetic results")
        self.fields = {
            "kind": "evidence", "signer": "test-reviewer",
            "captured_at": "2026-12-23T06:00:00Z", "context": "R20 sample",
            "execution_identity": "fixture", "custody_ref": "fixture-run",
            "artifacts": {self.evidence.name: digest(self.evidence.read_bytes())},
        }

    def command(self, *args):
        subprocess.run([str(SSH), *args], check=True, capture_output=True, timeout=8)

    def sign(self, fields):
        self.record.write_bytes(json.dumps(fields).encode())
        self.command("-Y", "sign", "-f", str(self.key),
                     "-n", DOMAINS[fields["kind"]], str(self.record))

    def validate(self, kind):
        return signature_record(SSH, self.policy, self.record, self.sig, kind)

    def test_evidence_acceptance_tamper_deletion_replacement_and_replay(self):
        self.sign(self.fields)
        verified = self.validate("evidence")
        head = digest(verified[0])
        verify_evidence(verified, self.root, head)
        self.evidence.write_bytes(b"altered")
        with self.assertRaisesRegex(ValueError, "mismatch"):
            verify_evidence(verified, self.root, head)
        self.evidence.rename(self.root / "removed")
        with self.assertRaises(FileNotFoundError):
            verify_evidence(verified, self.root, head)
        self.evidence.write_bytes(b"different replacement")
        with self.assertRaisesRegex(ValueError, "mismatch"):
            verify_evidence(verified, self.root, head)
        with self.assertRaisesRegex(ValueError, "obsolete"):
            verify_evidence(verified, self.root, "a" * 64)

    def test_untrusted_key_invalid_signature_and_altered_record(self):
        self.sign(self.fields)
        original = self.record.read_bytes()
        self.record.write_bytes(original + b" ")
        with self.assertRaisesRegex(ValueError, "signature"):
            self.validate("evidence")
        self.record.write_bytes(original)
        signature = self.sig.read_bytes()
        self.sig.write_bytes(b"broken")
        with self.assertRaisesRegex(ValueError, "signature"):
            self.validate("evidence")
        self.sig.write_bytes(signature)
        other_key = self.root / "other"
        self.command("-q", "-t", "ed25519", "-N", "", "-f", str(other_key))
        pub = other_key.with_suffix(".pub").read_text(encoding="ascii").split()[:2]
        signers = self.policy["signers"]
        signers.write_text("test-reviewer " + " ".join(pub) + "\n", encoding="ascii")
        with self.assertRaisesRegex(ValueError, "signer policy"):
            self.validate("evidence")
        self.policy["signers_sha256"] = digest(signers.read_bytes())
        with self.assertRaisesRegex(ValueError, "signature"):
            self.validate("evidence")

    def test_authorization(self):
        shutil.copyfile(PROTOTYPE / MANIFEST, self.root / MANIFEST)
        folder = "verification/r16-migrations"
        shutil.copytree(PROTOTYPE / folder, self.root / folder)
        rows = (self.root / MANIFEST).read_text().splitlines()
        target = {"cluster_id": "fixture-123", "database": "synthetic", "schema": "fixture",
                  "role": "rehearsal", "runner_sha256": "a" * 64}
        record = {"kind": "authorization", "signer": "test-reviewer",
                  "target": target, "requester": "fixture-operator",
                  "operation": "synthetic-rehearsal", "authorization_id": "fixture-unique-id",
                  "issued_at": "2026-12-23T06:00:00Z", "expires_at": "2026-12-23T06:15:00Z",
                  "manifest_sha256": PIN, "migrations": [row.split("  ")[1] for row in rows]}
        with self.assertRaises(FileNotFoundError):
            self.validate("authorization")
        self.sign(record)
        with self.assertRaisesRegex(ValueError, "signature"):
            self.validate("evidence")
        _, verified = self.validate("authorization")
        inputs = {"now": datetime.fromisoformat("2026-12-23T06:01:00Z"),
                  "authenticated_requester": "fixture-operator",
                  "observed_target": target, "used_ids": set()}

        def validate(**replacements):
            verify_authorization(verified, self.root, MANIFEST, **(inputs | replacements))

        validate()
        for changes, reason in [
            ({"observed_target": target | {"cluster_id": "wrong"}}, "target"),
            ({"observed_target": target | {"schema": "public"}}, "target"),
            ({"authenticated_requester": "stranger"}, "requester"),
            ({"used_ids": {record["authorization_id"]}}, "replay"),
            ({"now": datetime.fromisoformat(record["expires_at"])}, "validity"),
        ]:
            with self.subTest(changes=changes), self.assertRaisesRegex(ValueError, reason):
                validate(**changes)
        altered = copy.deepcopy(verified)
        altered["operation"] = "apply"
        with self.assertRaisesRegex(ValueError, "operation"):
            verify_authorization(altered, self.root, MANIFEST, **inputs)
        with (self.root / MANIFEST).open("ab") as output:
            output.write(b"\n")
        with self.assertRaisesRegex(ValueError, "manifest"):
            validate()


if __name__ == "__main__":
    unittest.main()
