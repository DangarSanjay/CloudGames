import { useState } from "react";
import { useSession } from "../useSession.js";
import { SessionSetup, StatusBar } from "../components/SessionPanel.jsx";

// Unicode glyphs for pieces. Uppercase = white, lowercase = black.
const GLYPH = {
  K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
  k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟",
};

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];

// Parse the piece-placement field of a FEN into an 8x8 array, rank 8 (top) first.
function fenToGrid(fen) {
  const placement = fen.split(" ")[0];
  return placement.split("/").map((rank) => {
    const row = [];
    for (const ch of rank) {
      if (/\d/.test(ch)) {
        for (let i = 0; i < Number(ch); i++) row.push("");
      } else {
        row.push(ch);
      }
    }
    return row;
  });
}

function squareName(rowIdx, colIdx) {
  // rowIdx 0 = rank 8 (top); colIdx 0 = file a.
  return `${FILES[colIdx]}${8 - rowIdx}`;
}

export default function Chess() {
  const s = useSession("chess");
  const { session, seat, myTurn, error } = s;
  const [from, setFrom] = useState(null);

  if (!session) {
    return (
      <section>
        <h2 className="text-3xl font-bold">♟️ Chess</h2>
        <p className="text-slate-400 mt-1 mb-6">
          Full rules, server-validated. Player 1 = White, Player 2 = Black.
        </p>
        {error && <Banner text={error} />}
        <SessionSetup onCreate={s.create} onJoin={s.join} busy={s.busy} />
      </section>
    );
  }

  const grid = fenToGrid(session.state.fen);
  const gameOver = session.winner !== null;
  const whiteToMove = seat === "player1";

  const clickSquare = (rowIdx, colIdx) => {
    if (!myTurn || gameOver) return;
    const sq = squareName(rowIdx, colIdx);
    const piece = grid[rowIdx][colIdx];

    if (!from) {
      // must select one of your own pieces
      if (!piece) return;
      const isWhitePiece = piece === piece.toUpperCase();
      if (isWhitePiece !== whiteToMove) return;
      setFrom(sq);
      return;
    }

    if (from === sq) {
      setFrom(null); // deselect
      return;
    }

    // Build UCI; auto-queen on promotion (server validates legality).
    let uci = `${from}${sq}`;
    const movingPiece = pieceAt(grid, from);
    const destRank = sq[1];
    if (movingPiece && movingPiece.toLowerCase() === "p" && (destRank === "8" || destRank === "1")) {
      uci += "q";
    }
    s.sendMove(uci);
    setFrom(null);
  };

  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold">♟️ Chess</h2>
      <StatusBar session={session} seat={seat} myTurn={myTurn} onReset={s.reset} />
      {error && <Banner text={error} />}

      <div className="inline-block rounded-xl overflow-hidden border border-white/10">
        {grid.map((row, r) => (
          <div key={r} className="flex">
            {row.map((piece, c) => {
              const dark = (r + c) % 2 === 1;
              const sq = squareName(r, c);
              const selected = from === sq;
              return (
                <button
                  key={c}
                  onClick={() => clickSquare(r, c)}
                  className={`w-14 h-14 flex items-center justify-center text-4xl leading-none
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

function pieceAt(grid, sq) {
  const col = FILES.indexOf(sq[0]);
  const row = 8 - Number(sq[1]);
  return grid[row]?.[col] || "";
}

function Banner({ text }) {
  return (
    <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 text-rose-200 px-3 py-2 text-sm">
      {text}
    </div>
  );
}
