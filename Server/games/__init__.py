"""Game registry — maps ``game_type`` strings to ``Game`` implementations.

To add a game: implement a ``Game`` subclass in a new module and register it here.
No changes to the session API are needed.
"""
from __future__ import annotations

from typing import Dict

from .base import Game
from .connect_four import ConnectFour
from .chess import Chess

_REGISTRY: Dict[str, Game] = {
    ConnectFour.game_type: ConnectFour(),
    Chess.game_type: Chess(),
}


def get_game(game_type: str) -> Game:
    """Return the game implementation for ``game_type`` or raise ``KeyError``."""
    return _REGISTRY[game_type]


def available_games() -> list[str]:
    return list(_REGISTRY.keys())
