import { Link, useNavigate } from "react-router-dom";
import {
  Home, Gamepad2, User, Settings, Gem, ChevronRight, Pencil,
  Calendar, MapPin, Trophy, Clock, TrendingUp, CircleDot,
} from "lucide-react";
import { useAuth } from "../auth.jsx";
import Avatar from "../components/Avatar.jsx";

// Mock gameplay data (would come from the backend in a real build).
const ACTIVITY = [
  { game: "Connect Four", players: "2 Players", result: "Win", when: "2h ago", kind: "c4" },
  { game: "Chess", players: "1 Player", result: "Win", when: "Yesterday", kind: "chess" },
  { game: "Connect Four", players: "2 Players", result: "Loss", when: "2 days ago", kind: "c4" },
  { game: "Chess", players: "1 Player", result: "Win", when: "3 days ago", kind: "chess" },
  { game: "Connect Four", players: "2 Players", result: "Win", when: "5 days ago", kind: "c4" },
];

const STATS = [
  { icon: Gamepad2, value: "32", label: "Sessions", tint: "text-violet-300 bg-violet-400/15" },
  { icon: Trophy, value: "18", label: "Wins", tint: "text-amber-300 bg-amber-400/15" },
  { icon: Clock, value: "12h 45m", label: "Play Time", tint: "text-sky-300 bg-sky-400/15" },
  { icon: TrendingUp, value: "56%", label: "Win Rate", tint: "text-emerald-300 bg-emerald-400/15" },
];

const SIDEBAR = [
  { icon: Home, label: "Home", to: "/" },
  { icon: Gamepad2, label: "Games", to: "/games" },
  { icon: User, label: "Profile", to: "/profile" },
  { icon: Settings, label: "Settings", to: "/settings" },
];

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  if (!user) {
    navigate("/signin");
    return null;
  }

  return (
    <div className="grid lg:grid-cols-[220px_1fr] gap-6 pt-6">
      {/* sidebar */}
      <aside className="space-y-4">
        <nav className="space-y-1">
          {SIDEBAR.map(({ icon: Icon, label, to }) => (
            <Link
              key={label}
              to={to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                label === "Profile"
                  ? "bg-violet-500/15 text-white ring-1 ring-violet-400/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              }`}
            >
              <Icon className="w-5 h-5" /> {label}
            </Link>
          ))}
        </nav>

        <div className="card p-4">
          <div className="flex items-center gap-2 text-violet-300">
            <Gem className="w-5 h-5" />
            <span className="font-semibold text-slate-100">Go Premium</span>
          </div>
          <p className="mt-2 text-sm text-slate-400">Unlock exclusive benefits and enhanced gameplay.</p>
          <button className="btn-primary mt-3 w-full justify-center !py-2 text-sm">
            Upgrade Now <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* main */}
      <div className="space-y-6">
        {/* profile header */}
        <section className="card p-6 flex flex-col sm:flex-row gap-6 items-start">
          <Avatar name={user.name} size="lg" online ring />
          <div className="flex-1">
            <h1 className="text-3xl font-extrabold">{user.name}</h1>
            <p className="text-slate-400">{user.title}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Joined {user.joined}</span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {user.location}</span>
            </div>
            <p className="mt-3 text-slate-300">{user.bio}</p>
          </div>
          <button className="btn-ghost !py-2 text-sm shrink-0">
            <Pencil className="w-4 h-4" /> Edit Profile
          </button>
        </section>

        {/* activity + stats */}
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
          {/* recent activity */}
          <section className="card p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Recent Activity</h2>
              <button className="text-sm text-violet-300 hover:text-violet-200">View All</button>
            </div>
            <ul className="mt-4 divide-y divide-line">
              {ACTIVITY.map((a, i) => (
                <li key={i} className="flex items-center gap-3 py-3">
                  <GameDot kind={a.kind} />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-slate-100">{a.game}</div>
                    <div className="text-xs text-slate-500">{a.players}</div>
                  </div>
                  <span className={`badge ${a.result === "Win" ? "bg-emerald-500/15 text-emerald-300" : "bg-rose-500/15 text-rose-300"}`}>
                    {a.result}
                  </span>
                  <span className="text-sm text-slate-500 w-20 text-right">{a.when}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* statistics */}
          <section>
            <h2 className="text-xl font-bold mb-4">Statistics</h2>
            <div className="grid grid-cols-2 gap-4">
              {STATS.map(({ icon: Icon, value, label, tint }) => (
                <div key={label} className="card p-4">
                  <span className={`grid place-items-center w-10 h-10 rounded-lg ${tint}`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="mt-3 text-2xl font-bold">{value}</div>
                  <div className="text-sm text-slate-400">{label}</div>
                </div>
              ))}
            </div>

            <div className="card p-5 mt-4">
              <h3 className="font-bold">Favorite Game</h3>
              <div className="mt-3 flex items-center gap-3">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-violet-500/15 text-violet-300">
                  <Gamepad2 className="w-6 h-6" />
                </span>
                <div>
                  <div className="font-semibold text-slate-100">Connect Four</div>
                  <div className="text-xs text-slate-500">18 Sessions · 67% Win Rate</div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function GameDot({ kind }) {
  if (kind === "chess") {
    return <span className="grid place-items-center w-9 h-9 rounded-full bg-zinc-800 text-amber-200 text-lg">♟</span>;
  }
  return <span className="grid place-items-center w-9 h-9 rounded-full bg-rose-500/20"><CircleDot className="w-5 h-5 text-rose-400" /></span>;
}
