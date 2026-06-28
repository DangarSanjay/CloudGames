import { useSession } from "../useSession.js";
import { SessionSetup, StatusBar } from "../components/SessionPanel.jsx";

const COLS = 7;
const ROWS = 6;

const DISC = {
  player1: "bg-rose-500",
  player2: "bg-amber-400",
  "": "bg-ink",
};

export default function ConnectFour() {
  const s = useSession("connect_four");
  const { session, seat, myTurn, error } = s;

  if (!session) {
    return (
      <section>
        <h2 className="text-3xl font-bold">🔴 Connect Four</h2>
        <p className="text-slate-400 mt-1 mb-6">
          Two players. Drop a disc into a column — connect four to win.
        </p>
        {error && <Banner text={error} />}
        <SessionSetup onCreate={s.create} onJoin={s.join} busy={s.busy} />
      </section>
    );
  }

  const board = session.state.board; // board[col][row], row 0 = bottom
  const gameOver = session.winner !== null;

  const drop = (col) => {
    if (!myTurn || gameOver) return;
    // ignore full columns (top cell occupied)
    if (board[col][ROWS - 1] !== "") return;
    s.sendMove(col);
  };

  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold">🔴 Connect Four</h2>
      <StatusBar session={session} seat={seat} myTurn={myTurn} onReset={s.reset} />
      {error && <Banner text={error} />}

      <div className="inline-block rounded-2xl bg-blue-900/60 border border-blue-400/20 p-3">
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: COLS }).map((col, c) => (
            <button
              key={c}
              onClick={() => drop(c)}
              disabled={!myTurn || gameOver || board[c][ROWS - 1] !== ""}
              className="flex flex-col-reverse gap-2 group disabled:cursor-not-allowed"
              title={`Column ${c + 1}`}
            >
              {/* render bottom (row 0) at the bottom via flex-col-reverse */}
              {Array.from({ length: ROWS }).map((_, r) => (
                <span
                  key={r}
                  className={`w-12 h-12 rounded-full ${DISC[board[c][r]]} ring-1 ring-black/30 ${
                    myTurn && !gameOver && board[c][ROWS - 1] === ""
                      ? "group-hover:opacity-90"
                      : ""
                  }`}
                />
              ))}
            </button>
          ))}
        </div>
      </div>

      <Legend />
    </section>
  );
}

function Legend() {
  return (
    <div className="flex gap-6 text-sm text-slate-400">
      <span className="flex items-center gap-2">
        <span className="w-4 h-4 rounded-full bg-rose-500 inline-block" /> Player 1
      </span>
      <span className="flex items-center gap-2">
        <span className="w-4 h-4 rounded-full bg-amber-400 inline-block" /> Player 2
      </span>
    </div>
  );
}

function Banner({ text }) {
  return (
    <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 text-rose-200 px-3 py-2 text-sm">
      {text}
    </div>
  );
}
