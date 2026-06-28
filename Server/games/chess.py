"""Chess — rules delegated to the ``python-chess`` library.

State (JSON-serializable):
    {"fen": "<FEN string>"}
FEN encodes the entire position (pieces, side to move, castling, en passant, clocks), so a
session is fully reconstructable from a single string.

Move: a UCI string, e.g. "e2e4", "e7e8q" (promotion). python-chess validates legality,
check, checkmate, stalemate, and draws.

Mapping: white = player1, black = player2.
"""
from __future__ import annotations

from typing import Any

import chess

from .base import Game, IllegalMove, MoveResult

WHITE_PLAYER = "player1"
BLACK_PLAYER = "player2"


def _player_for_turn(board: chess.Board) -> str:
    return WHITE_PLAYER if board.turn == chess.WHITE else BLACK_PLAYER


class Chess(Game):
    game_type = "chess"

    def starting_turn(self) -> str:
        return WHITE_PLAYER  # white always moves first

    def new_state(self) -> Any:
        return {"fen": chess.Board().fen()}

    def apply_move(self, state: Any, player: str, move: Any) -> MoveResult:
        board = chess.Board(state["fen"])

        # Defense in depth: main.py already checks whose turn it is, but enforce here too.
        if player != _player_for_turn(board):
            raise IllegalMove("not this player's turn")

        try:
            uci = str(move).strip()
            parsed = chess.Move.from_uci(uci)
        except ValueError:
            raise IllegalMove(f"'{move}' is not valid UCI (e.g. 'e2e4')")

        if parsed not in board.legal_moves:
            raise IllegalMove(f"{uci} is not legal in this position")

        board.push(parsed)
        new_state = {"fen": board.fen()}

        if board.is_checkmate():
            # The side to move is checkmated, so the player who just moved won.
            return MoveResult(state=new_state, turn=None, winner=player)

        if board.is_stalemate() or board.is_insufficient_material() or \
                board.is_seventyfive_moves() or board.is_fivefold_repetition():
            return MoveResult(state=new_state, turn=None, winner="draw")

        return MoveResult(state=new_state, turn=_player_for_turn(board), winner=None)
