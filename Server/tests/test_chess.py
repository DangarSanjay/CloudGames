"""Unit tests for the Chess game wrapper."""
import pytest

from games.chess import Chess
from games.base import IllegalMove


def test_starting_state_is_standard():
    g = Chess()
    s = g.new_state()
    assert s["fen"].startswith("rnbqkbnr/pppppppp")
    assert g.starting_turn() == "player1"


def test_legal_move_advances_turn():
    g = Chess()
    s = g.new_state()
    r = g.apply_move(s, "player1", "e2e4")
    assert r.winner is None
    assert r.turn == "player2"
    assert "fen" in r.state


def test_illegal_move_rejected():
    g = Chess()
    s = g.new_state()
    with pytest.raises(IllegalMove):
        g.apply_move(s, "player1", "e2e5")  # pawn can't jump 3


def test_malformed_move_rejected():
    g = Chess()
    s = g.new_state()
    with pytest.raises(IllegalMove):
        g.apply_move(s, "player1", "hello")


def test_fools_mate_checkmate():
    """Fool's mate: fastest checkmate. Black (player2) wins on move 2."""
    g = Chess()
    s = g.new_state()
    s = g.apply_move(s, "player1", "f2f3").state   # white
    s = g.apply_move(s, "player2", "e7e5").state   # black
    s = g.apply_move(s, "player1", "g2g4").state   # white blunders
    r = g.apply_move(s, "player2", "d8h4")          # black: Qh4#
    assert r.winner == "player2"
    assert r.turn is None
