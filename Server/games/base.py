"""Common game interface (strategy pattern).

Every game module implements a subclass of ``Game`` and registers it in
``games/__init__.py`` under its ``game_type`` key. The session API in ``main.py`` is
game-agnostic: it looks up the game by ``game_type`` and delegates state creation, move
application, and status reporting to it.

State is always JSON-serializable so it can be stored directly in a DynamoDB item.
"""
from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Any


class IllegalMove(Exception):
    """Raised by a game when a submitted move is not allowed."""


@dataclass
class MoveResult:
    """Outcome of applying a move."""

    state: Any           # new JSON-serializable game state
    turn: str | None     # player whose turn is next ("player1"/"player2"), or None if over
    winner: str | None   # "player1" | "player2" | "draw" | None (still playing)


class Game(ABC):
    """Interface implemented by each game (Connect Four, Chess, ...)."""

    #: stable identifier used as ``game_type`` in the API and DynamoDB items
    game_type: str

    @abstractmethod
    def new_state(self) -> Any:
        """Return the initial JSON-serializable state for a fresh game."""

    @abstractmethod
    def apply_move(self, state: Any, player: str, move: Any) -> MoveResult:
        """Validate and apply ``move`` made by ``player`` ("player1"/"player2").

        Raises :class:`IllegalMove` if the move is not allowed (wrong turn, occupied
        cell, illegal chess move, game already over, ...).
        """

    @abstractmethod
    def starting_turn(self) -> str:
        """Which player moves first ("player1" or "player2")."""
