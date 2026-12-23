"""Prototype authorization claims for a custodian-owned local SQLite ledger."""

import re
import sqlite3
from contextlib import closing


def initialize(path):
    """Run once as custodian, with the parent directory under separate control."""
    with closing(sqlite3.connect(path, timeout=5)) as connection, connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS authorization_claims (
                authorization_id TEXT PRIMARY KEY,
                record_digest TEXT NOT NULL
            ) WITHOUT ROWID
        """)


def claim(path, authorization_id, record_digest):
    """Commit a claim before privilege activation. Any error must stop the launcher."""
    if not re.fullmatch(r"[A-Za-z0-9_-]{16,64}", authorization_id):
        raise ValueError("Invalid authorization identifier")
    if not re.fullmatch(r"[a-f0-9]{64}", record_digest):
        raise ValueError("Invalid authorization digest")
    uri = path.resolve(strict=True).as_uri() + "?mode=rw"
    with closing(sqlite3.connect(uri, uri=True, timeout=5)) as connection, connection:
        cursor = connection.execute("""
            INSERT INTO authorization_claims VALUES (?, ?)
            ON CONFLICT (authorization_id) DO NOTHING
        """, (authorization_id, record_digest))
        return cursor.rowcount == 1
