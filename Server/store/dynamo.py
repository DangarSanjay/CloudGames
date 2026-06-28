"""Session persistence.

By default this talks to DynamoDB (table ``cloudgames-sessions``). For local development
without AWS, set ``USE_LOCAL_STORE=1`` to use an in-memory dict instead — the public API
(:class:`SessionStore`) is identical either way.

A session is one item:
    session_id (PK, str), game_type, state (JSON), turn, winner, players, ttl (epoch sec)
"""
from __future__ import annotations

import json
import os
import time
from typing import Any, Dict, Optional

# Sessions auto-expire after this many seconds of inactivity (DynamoDB TTL).
SESSION_TTL_SECONDS = 60 * 60 * 6  # 6 hours

TABLE_NAME = os.getenv("DYNAMODB_TABLE", "cloudgames-sessions")
AWS_REGION = os.getenv("AWS_REGION", "ap-south-1")
USE_LOCAL_STORE = os.getenv("USE_LOCAL_STORE", "0") == "1"


def _now() -> int:
    return int(time.time())


class SessionStore:
    """Abstracts session CRUD over DynamoDB or an in-memory dict."""

    def __init__(self) -> None:
        self._local: Optional[Dict[str, Dict[str, Any]]] = None
        self._table = None
        if USE_LOCAL_STORE:
            self._local = {}
        else:
            import boto3  # imported lazily so local mode needs no AWS deps configured

            self._table = boto3.resource("dynamodb", region_name=AWS_REGION).Table(TABLE_NAME)

    # ---- serialization helpers -------------------------------------------------
    # DynamoDB has no native nested-list/JSON convenience here, so we store `state`
    # as a JSON string and decode on read. Keeps Connect Four boards and chess FEN
    # uniform.
    @staticmethod
    def _encode(item: Dict[str, Any]) -> Dict[str, Any]:
        out = dict(item)
        out["state"] = json.dumps(item["state"])
        return out

    @staticmethod
    def _decode(item: Dict[str, Any]) -> Dict[str, Any]:
        out = dict(item)
        if isinstance(out.get("state"), str):
            out["state"] = json.loads(out["state"])
        # DynamoDB returns numbers as Decimal; ttl isn't surfaced to clients anyway.
        out.pop("ttl", None)
        return out

    # ---- CRUD ------------------------------------------------------------------
    def put(self, item: Dict[str, Any]) -> None:
        record = self._encode(item)
        record["ttl"] = _now() + SESSION_TTL_SECONDS
        if self._local is not None:
            self._local[item["session_id"]] = record
        else:
            self._table.put_item(Item=record)

    def get(self, session_id: str) -> Optional[Dict[str, Any]]:
        if self._local is not None:
            record = self._local.get(session_id)
        else:
            record = self._table.get_item(Key={"session_id": session_id}).get("Item")
        return self._decode(record) if record else None

    def delete(self, session_id: str) -> None:
        if self._local is not None:
            self._local.pop(session_id, None)
        else:
            self._table.delete_item(Key={"session_id": session_id})

    def count(self) -> int:
        if self._local is not None:
            return len(self._local)
        # Note: Scan Count is eventually consistent and costs reads; fine for a status badge.
        return self._table.scan(Select="COUNT").get("Count", 0)

    def health(self) -> bool:
        """Return True if the backing store is reachable."""
        if self._local is not None:
            return True
        try:
            self._table.table_status  # triggers a DescribeTable call
            return True
        except Exception:
            return False


# Single shared instance used by the app.
store = SessionStore()
