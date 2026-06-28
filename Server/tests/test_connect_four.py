"""Unit tests for Connect Four rules."""
import pytest

from games.connect_four import ConnectFour
from games.base import IllegalMove


def play(game, state, moves):
    """Apply alternating moves [(player, col), ...], return the last MoveResult."""
    result = None
    for player, col in moves:
        result = game.apply_move(state, player, col)
        state = result.state
    return result, state


def test_starting_state_empty():
    g = ConnectFour()
    s = g.new_state()
    assert len(s["board"]) == 7
    assert all(len(col) == 6 for col in s["board"])
    assert g.starting_turn() == "player1"


def test_vertical_win():
    g = ConnectFour()
    s = g.new_state()
    # player1 drops 4 in column 0; player2 fills column 1 in between.
    moves = [("player1", 0), ("player2", 1),
             ("player1", 0), ("player2", 1),
             ("player1", 0), ("player2", 1),
             ("player1", 0)]
    result, _ = play(g, s, moves)
    assert result.winner == "player1"
    assert result.turn is None


def test_horizontal_win():
    g = ConnectFour()
    s = g.new_state()
    moves = [("player1", 0), ("player2", 0),
             ("player1", 1), ("player2", 1),
             ("player1", 2), ("player2", 2),
             ("player1", 3)]  # player1 row0 across cols 0-3
    result, _ = play(g, s, moves)
    assert result.winner == "player1"


def test_diagonal_win():
    g = ConnectFour()
    s = g.new_state()
    # Build an ascending diagonal for player1 at (0,0),(1,1),(2,2),(3,3).
    moves = [
        ("player1", 0),                  # (0,0) p1
        ("player2", 1),                  # (1,0) p2
        ("player1", 1),                  # (1,1) p1
        ("player2", 2),                  # (2,0) p2
        ("player1", 3),                  # (3,0) p1  (filler to reach (2,2)/(3,3) later)
        ("player2", 2),                  # (2,1) p2
        ("player1", 2),                  # (2,2) p1
        ("player2", 3),                  # (3,1) p2
        ("player1", 3),                  # (3,2) p1
        ("player2", 0),                  # (0,1) p2 filler
        ("player1", 3),                  # (3,3) p1 -> diagonal complete
    ]
    result, _ = play(g, s, moves)
    assert result.winner == "player1"


def test_column_full_rejected():
    g = ConnectFour()
    s = g.new_state()
    for _ in range(6):
        s = g.apply_move(s, "player1", 0).state
    with pytest.raises(IllegalMove):
        g.apply_move(s, "player2", 0)


def test_out_of_range_rejected():
    g = ConnectFour()
    s = g.new_state()
    with pytest.raises(IllegalMove):
        g.apply_move(s, "player1", 7)
    with pytest.raises(IllegalMove):
        g.apply_move(s, "player1", "x")


def test_turn_alternates():
    g = ConnectFour()
    s = g.new_state()
    r = g.apply_move(s, "player1", 0)
    assert r.turn == "player2"
    r = g.apply_move(r.state, "player2", 1)
    assert r.turn == "player1"
