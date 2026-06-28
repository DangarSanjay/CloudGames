import { useState } from "react";
import { Users, LayoutGrid, Cpu, ArrowLeft } from "lucide-react";
import { useSession } from "../useSession.js";
import { SessionSetup, StatusBar } from "../components/SessionPanel.jsx";
import GameDetailHeader from "../components/GameDetailHeader.jsx";
import ChessPreview from "../components/ChessPreview.jsx";

const GLYPH = {
  K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
  k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟",
};
const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];

function fenToGrid(fen) {
  return fen.split(" ")[0].split("/").map((rank) => {
    const row = [];
    for (const ch of rank) {
      if (/\d/.test(ch)) for (let i = 0; i < Number(ch); i++) row.push("");
      else row.push(ch);
    }
    return row;
  });
}
const squareName = (r, c) => `${FILES[c]}${8 - r}`;
function pieceAt(grid, sq) {
  return grid[8 - Number(sq[1])]?.[FILES.indexOf(sq[0])] || "";
}

export default function Chess() {
  const [started, setStarted] = useState(false);
  const [from, setFrom] = useState(null);
  const s = useSession("chess");
  const { session, seat, myTurn, error } = s;

  if (!started) {
    return (
      <GameDetailHeader
        title="CHESS"
        badge="2 PLAYERS"
        desc="Full chess rules via python-chess. Validated, checkmate-aware."
        preview={<ChessPreview className="h-full" />}
        stats={[
          { icon: Users, label: "Players", value: "2" },
          { icon: LayoutGrid, label: "Board", value: "8 × 8" },
          { icon: Cpu, label: "Technology", value: "python-chess" },
        ]}
        onPlay={() => setStarted(true)}
      />
    );
  }

  if (!session) {
    return (
      <section className="pt-6 space-y-5">
        <BackBtn onClick={() => setStarted(false)} />
        <h2 className="text-3xl font-extrabold">♟️ Chess</h2>
        {error && <Banner text={error} />}
        <SessionSetup onCreate={s.create} onJoin={s.join} busy={s.busy} />
      </section>
    );
  }

  const grid = fenToGrid(session.state.fen);
  const gameOver = session.winner !== null;
  const whiteToMove = seat === "player1";

  const clickSquare = (r, c) => {
    if (!myTurn || gameOver) return;
    const sq = squareName(r, c);
    const piece = grid[r][c];
    if (!from) {
      if (!piece) return;
      if ((piece === piece.toUpperCase()) !== whiteToMove) return;
      setFrom(sq);
      return;
    }
    if (from === sq) return setFrom(null);
    let uci = `${from}${sq}`;
    const mp = pieceAt(grid, from);
    if (mp && mp.toLowerCase() === "p" && (sq[1] === "8" || sq[1] === "1")) uci += "q";
    s.sendMove(uci);
    setFrom(null);
  };

  return (
    <section className="pt-6 space-y-4">
      <BackBtn onClick={s.reset} label="Leave game" />
      <StatusBar session={session} seat={seat} myTurn={myTurn} onReset={s.reset} />
      {error && <Banner text={error} />}

      <div className="inline-block rounded-xl overflow-hidden border border-white/10 shadow-card">
        {grid.map((row, r) => (
          <div key={r} className="flex">
            {row.map((piece, c) => {
              const dark = (r + c) % 2 === 1;
              const selected = from === squareName(r, c);
              return (
                <button
                  key={c}
                  onClick={() => clickSquare(r, c)}
                  className={`w-14 h-14 grid place-items-center text-4xl leading-none
                    ${dark ? "bg-indigo-900/70" : "bg-slate-300/90"}
                    ${selected ? "ring-4 ring-emerald-400 ring-inset" : ""}
                    ${myTurn && !gameOver ? "hover:brightness-110" : "cursor-default"}`}
                >
                  <span className={piece && piece === piece.toLowerCase() ? "text-black" : "text-white drop-shadow"}>
                    {GLYPH[piece] || ""}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-400">
        {from ? `Selected ${from} — click a destination square.` : "Click one of your pieces to move."}
      </p>
    </section>
  );
}

function BackBtn({ onClick, label = "Back to details" }) {
  return (
    <button onClick={onClick} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200">
      <ArrowLeft className="w-4 h-4" /> {label}
    </button>
  );
}
function Banner({ text }) {
  return (
    <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 text-rose-200 px-3 py-2 text-sm">{text}</div>
  );
}
