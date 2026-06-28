# ADR 0001 — Tech stack

**Status:** Accepted · 2026-06-28

## Context
CloudGames is modeled on the CloudPlay reference project. We need a stack that is fast to
build, familiar, and matches the reference closely so the architecture is recognizable.

## Decision
Use the **same stack as CloudPlay**:
- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Python + FastAPI + Uvicorn + Boto3
- **State store:** Amazon DynamoDB (with TTL-based session cleanup)
- **Chess rules:** the `python-chess` library (do not hand-roll chess rules)

## Alternatives considered
- **React + Node/Express backend** — single-ish language (JS) but diverges from the
  reference and loses `python-chess` for free rules.
- **Add WebSockets for real-time** — better UX for live play, but more moving parts;
  deferred. Turn-based REST polling is sufficient for Connect Four and Chess.

## Consequences
- Closest possible mirror of CloudPlay → easy to follow and compare.
- `python-chess` removes the biggest source of game-logic bugs (move legality, check,
  checkmate, stalemate).
- Polling (vs WebSockets) means small latency on opponent moves; acceptable for turn-based
  games. Revisit with an ADR if real-time is needed.
