// Create-or-join controls + live status banner, shared by both game pages.
import { useState } from "react";

export function SessionSetup({ onCreate, onJoin, busy }) {
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [joinId, setJoinId] = useState("");
  const [joinSeat, setJoinSeat] = useState("player2");

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="rounded-xl bg-panel border border-white/10 p-5">
        <h3 className="font-semibold">Start a new game</h3>
        <p className="text-xs text-slate-400 mt-1">You&apos;ll play as Player 1.</p>
        <input
          className="mt-3 w-full bg-ink border border-white/10 rounded px-3 py-2 text-sm"
          placeholder="Your name (Player 1)"
          value={p1}
          onChange={(e) => setP1(e.target.value)}
        />
        <input
          className="mt-2 w-full bg-ink border border-white/10 rounded px-3 py-2 text-sm"
          placeholder="Opponent name (Player 2)"
          value={p2}
          onChange={(e) => setP2(e.target.value)}
        />
        <button
          disabled={busy}
          onClick={() => onCreate(p1, p2)}
          className="mt-3 w-full py-2 rounded bg-indigo-500 hover:bg-indigo-400 font-semibold disabled:opacity-50"
        >
          Create session
        </button>
      </div>

      <div className="rounded-xl bg-panel border border-white/10 p-5">
        <h3 className="font-semibold">Join with a session ID</h3>
        <p className="text-xs text-slate-400 mt-1">Paste the ID your friend shared.</p>
        <input
          className="mt-3 w-full bg-ink border border-white/10 rounded px-3 py-2 text-sm font-mono"
          placeholder="session id"
          value={joinId}
          onChange={(e) => setJoinId(e.target.value)}
        />
        <select
          className="mt-2 w-full bg-ink border border-white/10 rounded px-3 py-2 text-sm"
          value={joinSeat}
          onChange={(e) => setJoinSeat(e.target.value)}
        >
          <option value="player2">Join as Player 2</option>
          <option value="player1">Join as Player 1</option>
        </select>
        <button
          disabled={busy || !joinId.trim()}
          onClick={() => onJoin(joinId, joinSeat)}
          className="mt-3 w-full py-2 rounded border border-white/15 hover:bg-white/5 font-semibold disabled:opacity-50"
        >
          Join session
        </button>
      </div>
    </div>
  );
}

const SEAT_LABEL = { player1: "Player 1", player2: "Player 2" };

export function StatusBar({ session, seat, myTurn, onReset }) {
  const winner = session.winner;
  let message;
  if (winner === "draw") message = "It's a draw!";
  else if (winner) message = `${SEAT_LABEL[winner]} (${session.players?.[winner === "player1" ? 0 : 1]}) wins! 🎉`;
  else message = myTurn ? "Your move" : "Waiting for opponent…";

  return (
    <div className="rounded-xl bg-panel border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <div className="text-sm">
          You are <span className="font-semibold text-indigo-300">{SEAT_LABEL[seat]}</span>
          {" · "}
          <span className={winner ? "text-amber-300" : myTurn ? "text-emerald-300" : "text-slate-400"}>
            {message}
          </span>
        </div>
        <div className="text-[11px] text-slate-500 mt-1 font-mono break-all">
          session: {session.session_id}
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => navigator.clipboard?.writeText(session.session_id)}
          className="text-xs px-3 py-1.5 rounded border border-white/15 hover:bg-white/5"
        >
          Copy ID
        </button>
        <button
          onClick={onReset}
          className="text-xs px-3 py-1.5 rounded border border-white/15 hover:bg-white/5"
        >
          Leave
        </button>
      </div>
    </div>
  );
}
