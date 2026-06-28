# ADR 0003 — Game selection

**Status:** Accepted · 2026-06-28

## Context
CloudPlay shipped a single game (Tic Tac Toe). CloudGames should showcase the
game-agnostic backend with more interesting games.

## Decision
Ship **two games: Connect Four and Chess**. **Do not** include Tic Tac Toe.

## Alternatives considered
- **Tic Tac Toe** — already the reference; nothing new to demonstrate.
- **Battleship** — good hidden-state fit, medium complexity; deferred.
- **2048 / Snake (single-player + leaderboard)** — different (non-turn-based) model;
  deferred.

## Consequences
- **Connect Four** is a near 1:1 fit with the session/move model → fast to build and a
  clean reference implementation of the `Game` interface.
- **Chess** is the showcase: rich rules, handled via `python-chess` (see ADR 0001), with
  board state persisted as FEN.
- The backend is built **game-agnostic** (strategy pattern keyed by `game_type`), so more
  games can be added later with a new module + a UI page, no API changes.
