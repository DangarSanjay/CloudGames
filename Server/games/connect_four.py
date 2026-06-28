"""Connect Four — 7 columns x 6 rows, drop a disc into a column, first to 4-in-a-row wins.

State (JSON-serializable):
    {"board": [[cell, ...6 rows...], ...7 cols...]}
where ``cell`` is "" (empty), "player1", or "player2". Column-major makes "drop into
column c" a simple append to the lowest empty row.

Move: an integer column index 0..6.
"""
from __future__ import annotations

from typing import Any, List, Optional

from .base import Game, IllegalMove, MoveResult

COLS = 7
ROWS = 6
CONNECT = 4

Board = List[List[str]]  # board[col][row], row 0 = bottom


class ConnectFour(Game):
    game_type = "connect_four"

    def starting_turn(self) -> str:
        return "player1"

    def new_state(self) -> Any:
        return {"board": [["" for _ in range(ROWS)] for _ in range(COLS)]}

    def apply_move(self, state: Any, player: str, move: Any) -> MoveResult:
        col = self._parse_col(move)
        board: Board = state["board"]

        row = self._lowest_empty_row(board, col)
        if row is None:
            raise IllegalMove(f"column {col} is full")

        board[col][row] = player

        if self._is_win(board, col, row, player):
            return MoveResult(state={"board": board}, turn=None, winner=player)
        if self._is_full(board):
            return MoveResult(state={"board": board}, turn=None, winner="draw")

        next_turn = "player2" if player == "player1" else "player1"
        return MoveResult(state={"board": board}, turn=next_turn, winner=None)

    # ---- helpers ---------------------------------------------------------------
    @staticmethod
    def _parse_col(move: Any) -> int:
        try:
            col = int(move)
        except (TypeError, ValueError):
            raise IllegalMove(f"move must be a column index 0..{COLS - 1}")
        if not 0 <= col < COLS:
            raise IllegalMove(f"column {col} out of range 0..{COLS - 1}")
        return col

    @staticmethod
    def _lowest_empty_row(board: Board, col: int) -> Optional[int]:
        for row in range(ROWS):
            if board[col][row] == "":
                return row
        return None

    @staticmethod
    def _is_full(board: Board) -> bool:
        return all(board[c][ROWS - 1] != "" for c in range(COLS))

    @staticmethod
    def _is_win(board: Board, col: int, row: int, player: str) -> bool:
        """Check the four line directions through the just-placed disc at (col,row)."""
        directions = [(1, 0), (0, 1), (1, 1), (1, -1)]  # horiz, vert, two diagonals
        for dcol, drow in directions:
            count = 1
            count += ConnectFour._run(board, col, row, dcol, drow, player)
            count += ConnectFour._run(board, col, row, -dcol, -drow, player)
            if count >= CONNECT:
                return True
        return False

    @staticmethod
    def _run(board: Board, col: int, row: int, dcol: int, drow: int, player: str) -> int:
        """Count consecutive ``player`` discs stepping (dcol,drow) from the placed cell."""
        n = 0
        c, r = col + dcol, row + drow
        while 0 <= c < COLS and 0 <= r < ROWS and board[c][r] == player:
            n += 1
            c += dcol
            r += drow
        return n
