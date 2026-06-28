// Shared session lifecycle hook used by both game pages.
// Handles: create / join / poll / move, plus "which seat am I" (player1 or player2).
import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "./api.js";
import { POLL_MS } from "./config.js";
import { useAuth } from "./auth.jsx";
import { recordGame } from "./activity.js";

export function useSession(gameType) {
  const { user } = useAuth();
  const [session, setSession] = useState(null); // SessionState from backend
  const [seat, setSeat] = useState(null); // "player1" | "player2"
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const pollRef = useRef(null);
  const startedAtRef = useRef(null); // when the current session began (for play time)
  const recordedRef = useRef(new Set()); // session_ids already recorded to history

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }, []);

  const refresh = useCallback(async (id) => {
    try {
      const s = await api.getSession(id);
      setSession(s);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  // Poll while it's the opponent's turn or the game is still live.
  useEffect(() => {
    if (!session?.session_id) return;
    stopPolling();
    pollRef.current = setInterval(() => {
      if (session.winner === null) refresh(session.session_id);
    }, POLL_MS);
    return stopPolling;
  }, [session?.session_id, session?.winner, refresh, stopPolling]);

  // When a game finishes, record it once to the signed-in user's real history.
  useEffect(() => {
    if (!session?.session_id || session.winner === null || !seat) return;
    if (recordedRef.current.has(session.session_id)) return;
    recordedRef.current.add(session.session_id);

    const result =
      session.winner === "draw" ? "Draw" : session.winner === seat ? "Win" : "Loss";
    const durationMs = startedAtRef.current ? Date.now() - startedAtRef.current : 0;
    recordGame(user?.email, {
      game_type: session.game_type,
      result,
      players: session.players,
      durationMs,
      at: Date.now(),
    });
  }, [session?.session_id, session?.winner, seat, user?.email]);

  const create = useCallback(
    async (p1, p2) => {
      setBusy(true);
      setError("");
      try {
        const s = await api.startSession(gameType, [p1 || "Player 1", p2 || "Player 2"]);
        startedAtRef.current = Date.now();
        setSession(s);
        setSeat("player1"); // creator takes seat 1
      } catch (e) {
        setError(e.message);
      } finally {
        setBusy(false);
      }
    },
    [gameType]
  );

  const join = useCallback(
    async (id, chosenSeat) => {
      setBusy(true);
      setError("");
      try {
        const s = await api.getSession(id.trim());
        if (s.game_type !== gameType) {
          throw new Error(`That session is a ${s.game_type} game, not ${gameType}.`);
        }
        startedAtRef.current = Date.now();
        setSession(s);
        setSeat(chosenSeat);
      } catch (e) {
        setError(e.message);
      } finally {
        setBusy(false);
      }
    },
    [gameType]
  );

  const sendMove = useCallback(
    async (move) => {
      if (!session) return;
      setError("");
      try {
        const s = await api.move(session.session_id, seat, move);
        setSession(s);
      } catch (e) {
        setError(e.message);
      }
    },
    [session, seat]
  );

  const reset = useCallback(() => {
    stopPolling();
    setSession(null);
    setSeat(null);
    setError("");
  }, [stopPolling]);

  const myTurn = session && seat && session.turn === seat && session.winner === null;

  return { session, seat, error, busy, myTurn, create, join, sendMove, reset, setError };
}
