"""Pydantic request/response models for the session API."""
from __future__ import annotations

from typing import Any, List, Optional

from pydantic import BaseModel, Field


class StartRequest(BaseModel):
    game_type: str = Field(..., description='"connect_four" or "chess"')
    players: List[str] = Field(..., min_length=2, max_length=2,
                               description="display names: [player1, player2]")


class MoveRequest(BaseModel):
    session_id: str
    player: str = Field(..., description='"player1" or "player2"')
    move: Any = Field(..., description="game-specific move (e.g. column int, or UCI string)")


class SessionState(BaseModel):
    session_id: str
    game_type: str
    state: Any
    turn: Optional[str] = None
    winner: Optional[str] = None
    players: List[str]


class EndRequest(BaseModel):
    session_id: str
