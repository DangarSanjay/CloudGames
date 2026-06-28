import { useState } from "react";
import { Users, Grid3x3, Cpu, ArrowLeft } from "lucide-react";
import { useSession } from "../useSession.js";
import { SessionSetup, StatusBar } from "../components/SessionPanel.jsx";
import GameDetailHeader from "../components/GameDetailHeader.jsx";
import ConnectFourPreview from "../components/ConnectFourPreview.jsx";

const COLS = 7;
const ROWS = 6;
const DISC = {
  player1: "bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.6)]",
  player2: "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.6)]",
  "": "bg-slate-900/70",
};

export default function ConnectFour() {
  const [started, setStarted] = useState(false);
  const s = useSession("connect_four");
  const { session, seat, myTurn, error } = s;

  // ---- detail screen (shown before pressing Play Now) ----
  if (!started) {
    return (
      <GameDetailHeader
        title="CONNECT FOUR"
        badge="2 PLAYERS"
        desc="Drop discs, connect four in a row. Two players, 7×6 grid."
        preview={<ConnectFourPreview className="h-full" />}
        stats={[
          { icon: Users, label: "Players", value: "2" },
          { icon: Grid3x3, label: "Grid Size", value: "7 × 6" },
          { icon: Cpu, label: "Technology", value: "Real-time multiplayer" },
        ]}
        onPlay={() => setStarted(true)}
      />
    );
  }

  // ---- setup (create / join) ----
  if (!session) {
    return (
      <section className="pt-6 space-y-5">
        <BackBtn onClick={() => setStarted(false)} />
        <h2 className="text-3xl font-extrabold">🔴 Connect Four</h2>
        {error && <Banner text={error} />}
        <SessionSetup onCreate={s.create} onJoin={s.join} busy={s.busy} />
      </section>
    );
  }

  // ---- live board ----
  const board = session.state.board;
  const gameOver = session.winner !== null;
  const drop = (col) => {
    if (!myTurn || gameOver || board[col][ROWS - 1] !== "") return;
    s.sendMove(col);
  };

  return (
    <section className="pt-6 space-y-4">
      <BackBtn onClick={s.reset} label="Leave game" />
      <StatusBar session={session} seat={seat} myTurn={myTurn} onReset={s.reset} />
      {error && <Banner text={error} />}

      <div className="inline-block rounded-2xl bg-gradient-to-b from-blue-800/60 to-blue-950/80 border border-sky-400/20 p-3 shadow-card">
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: COLS }).map((_, c) => (
            <button
              key={c}
              onClick={() => drop(c)}
              disabled={!myTurn || gameOver || board[c][ROWS - 1] !== ""}
              className="flex flex-col-reverse gap-2 group disabled:cursor-not-allowed"
              title={`Column ${c + 1}`}
            >
              {Array.from({ length: ROWS }).map((_, r) => (
                <span
                  key={r}
                  className={`w-12 h-12 rounded-full ${DISC[board[c][r]]} ring-1 ring-black/30 ${
                    myTurn && !gameOver && board[c][ROWS - 1] === "" ? "group-hover:brightness-110" : ""
                  }`}
                />
              ))}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-6 text-sm text-slate-400">
        <span className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-rose-500 inline-block" /> Player 1</span>
        <span className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-amber-400 inline-block" /> Player 2</span>
      </div>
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
