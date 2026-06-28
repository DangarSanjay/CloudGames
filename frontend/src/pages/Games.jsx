import { Link } from "react-router-dom";

const GAMES = [
  {
    to: "/games/connect-four",
    emoji: "🔴",
    name: "Connect Four",
    desc: "Drop discs, connect four in a row. Two players, 7×6 grid.",
  },
  {
    to: "/games/chess",
    emoji: "♟️",
    name: "Chess",
    desc: "Full chess rules via python-chess. Validated, checkmate-aware.",
  },
];

export default function Games() {
  return (
    <section>
      <h2 className="text-3xl font-bold">Games</h2>
      <p className="text-slate-400 mt-1">Choose a game to start a session.</p>
      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        {GAMES.map((g) => (
          <Link
            key={g.to}
            to={g.to}
            className="rounded-xl bg-panel border border-white/10 p-6 hover:border-indigo-400/60 transition"
          >
            <div className="text-4xl">{g.emoji}</div>
            <div className="mt-3 text-xl font-semibold">{g.name}</div>
            <div className="mt-1 text-sm text-slate-400">{g.desc}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
