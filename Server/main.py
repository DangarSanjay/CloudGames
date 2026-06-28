"""CloudGames backend — game-agnostic session API (FastAPI).

Routes mirror the CloudPlay reference so the pattern is recognizable, but the API is
generalized: ``/session/start`` takes a ``game_type`` and the server dispatches to the
matching game module (Connect Four, Chess, ...).
"""
from __future__ import annotations

import uuid

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from games import available_games, get_game
from games.base import IllegalMove
from models.session import EndRequest, MoveRequest, SessionState, StartRequest
from store.dynamo import store

app = FastAPI(title="CloudGames API", version="1.0.0")

# CORS open for the Vite dev server and the deployed frontend. Tighten origins for prod.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _to_state(item: dict) -> SessionState:
    return SessionState(**{k: item[k] for k in
                           ("session_id", "game_type", "state", "turn", "winner", "players")})


@app.get("/")
def root():
    return {"service": "CloudGames", "games": available_games()}


@app.get("/health")
def health():
    ok = store.health()
    if not ok:
        raise HTTPException(status_code=503, detail="store unavailable")
    return {"status": "ok", "store": "ok"}


@app.post("/session/start", response_model=SessionState)
def start_session(req: StartRequest):
    try:
        game = get_game(req.game_type)
    except KeyError:
        raise HTTPException(status_code=400,
                            detail=f"unknown game_type; choose from {available_games()}")

    item = {
        "session_id": str(uuid.uuid4()),
        "game_type": req.game_type,
        "state": game.new_state(),
        "turn": game.starting_turn(),
        "winner": None,
        "players": req.players,
    }
    store.put(item)
    return _to_state(item)


@app.get("/session/{session_id}", response_model=SessionState)
def get_session(session_id: str):
    item = store.get(session_id)
    if not item:
        raise HTTPException(status_code=404, detail="session not found")
    return _to_state(item)


@app.post("/session/move", response_model=SessionState)
def make_move(req: MoveRequest):
    item = store.get(req.session_id)
    if not item:
        raise HTTPException(status_code=404, detail="session not found")
    if item["winner"] is not None:
        raise HTTPException(status_code=409, detail="game is already over")
    if req.player != item["turn"]:
        raise HTTPException(status_code=409, detail=f"not {req.player}'s turn")

    game = get_game(item["game_type"])
    try:
        result = game.apply_move(item["state"], req.player, req.move)
    except IllegalMove as exc:
        raise HTTPException(status_code=422, detail=f"illegal move: {exc}")

    item["state"] = result.state
    item["turn"] = result.turn
    item["winner"] = result.winner
    store.put(item)
    return _to_state(item)


@app.post("/session/end")
def end_session(req: EndRequest):
    store.delete(req.session_id)
    return {"status": "ended", "session_id": req.session_id}


@app.get("/sessions")
def count_sessions():
    return {"active": store.count()}
