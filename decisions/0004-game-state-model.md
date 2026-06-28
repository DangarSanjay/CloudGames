# ADR 0004 — Game-state model

**Status:** Accepted · 2026-06-28

## Context
We need a way to represent, persist, and synchronize game state between two players.

## Decision
- **One DynamoDB item per game session**, keyed by `session_id`.
- **Server-authoritative state**: all move validation happens in the backend game module;
  the client only renders and submits intended moves.
- **State encoding per game**:
  - Connect Four → board stored as a JSON list (7 columns × 6 rows) + `turn`.
  - Chess → board stored as a **FEN string** (compact, canonical, `python-chess` native).
- **Synchronization via REST polling**: clients call `GET /session/{id}` periodically to
  pick up the opponent's move. Moves submitted via `POST /session/move`.
- **TTL attribute** on each item for automatic cleanup of abandoned sessions.

## Item shape
```jsonc
{
  "session_id": "uuid",
  "game_type": "connect_four" | "chess",
  "state": "<JSON board | FEN string>",
  "turn": "player1" | "player2",
  "players": ["alice", "bob"],
  "winner": null | "player1" | "player2" | "draw",
  "ttl": 1719600000           // epoch seconds
}
```

## Alternatives considered
- **WebSockets / push** — lower latency, no polling waste, but more infra and complexity;
  deferred (would be a new ADR).
- **Client-authoritative state** — simpler server, but trivially cheatable and
  inconsistent; rejected.

## Consequences
- Simple, stateless backend instances (state lives in DynamoDB) → horizontal scaling via
  the ASG works cleanly; any instance can serve any request.
- Polling adds minor latency and some redundant reads; acceptable for turn-based play.
- FEN for chess means `python-chess` can reconstruct the full game from a single string.
