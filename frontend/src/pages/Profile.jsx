import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Home, Gamepad2, User, Settings, Gem, ChevronRight, Pencil,
  Calendar, MapPin, Trophy, Clock, TrendingUp, CircleDot, Inbox,
} from "lucide-react";
import { useAuth } from "../auth.jsx";
import Avatar from "../components/Avatar.jsx";
import {
  getActivity, computeStats, formatPlayTime, relativeTime, GAME_LABELS,
} from "../activity.js";

const SIDEBAR = [
  { icon: Home, label: "Home", to: "/" },
  { icon: Gamepad2, label: "Games", to: "/games" },
  { icon: User, label: "Profile", to: "/profile" },
  { icon: Settings, label: "Settings", to: "/settings" },
];

function joinedLabel(joinedAt) {
  if (!joinedAt) return null;
  return new Date(joinedAt).toLocaleDateString(undefined, { month: "long", year: "numeric" });
}

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Read this user's real gameplay history and derive everything from it.
  const activity = useMemo(() => getActivity(user?.email), [user?.email]);
  const stats = useMemo(() => computeStats(activity), [activity]);

  if (!user) {
    navigate("/signin");
    return null;
  }

  const joined = joinedLabel(user.joinedAt);

  const statCards = [
    { icon: Gamepad2, value: String(stats.sessions), label: "Sessions", tint: "text-violet-300 bg-violet-400/15" },
    { icon: Trophy, value: String(stats.wins), label: "Wins", tint: "text-amber-300 bg-amber-400/15" },
    { icon: Clock, value: formatPlayTime(stats.playTimeMs), label: "Play Time", tint: "text-sky-300 bg-sky-400/15" },
    { icon: TrendingUp, value: `${stats.winRate}%`, label: "Win Rate", tint: "text-emerald-300 bg-emerald-400/15" },
  ];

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
            {user.title && <p className="text-slate-400">{user.title}</p>}
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400">
              {joined && (
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Joined {joined}</span>
              )}
              {joined && user.location && <span className="text-slate-600">•</span>}
              {user.location && (
                <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {user.location}</span>
              )}
            </div>
            {user.bio ? (
              <p className="mt-3 text-slate-300">{user.bio}</p>
            ) : (
              <p className="mt-3 text-sm text-slate-500">
                No bio yet. <Link to="/settings" className="text-violet-300 hover:text-violet-200">Add one in Settings</Link>.
              </p>
            )}
          </div>
          <Link to="/settings" className="btn-ghost !py-2 text-sm shrink-0">
            <Pencil className="w-4 h-4" /> Edit Profile
          </Link>
        </section>

        {/* activity + stats */}
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
          {/* recent activity */}
          <section className="card p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Recent Activity</h2>
            </div>

            {activity.length === 0 ? (
              <EmptyActivity />
            ) : (
              <ul className="mt-4 divide-y divide-line">
                {activity.slice(0, 6).map((a, i) => (
                  <li key={i} className="flex items-center gap-3 py-3">
                    <GameDot type={a.game_type} />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-slate-100">{GAME_LABELS[a.game_type] || a.game_type}</div>
                      <div className="text-xs text-slate-500">
                        {a.players?.length === 2 ? "2 Players" : "1 Player"}
                      </div>
                    </div>
                    <ResultBadge result={a.result} />
                    <span className="text-sm text-slate-500 w-20 text-right">{relativeTime(a.at)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* statistics */}
          <section>
            <h2 className="text-xl font-bold mb-4">Statistics</h2>
            <div className="grid grid-cols-2 gap-4">
              {statCards.map(({ icon: Icon, value, label, tint }) => (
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
              {stats.favorite ? (
                <div className="mt-3 flex items-center gap-3">
                  <span className="grid place-items-center w-12 h-12 rounded-xl bg-violet-500/15 text-violet-300">
                    <Gamepad2 className="w-6 h-6" />
                  </span>
                  <div>
                    <div className="font-semibold text-slate-100">{stats.favorite.label}</div>
                    <div className="text-xs text-slate-500">
                      {stats.favorite.sessions} Session{stats.favorite.sessions !== 1 ? "s" : ""} · {stats.favorite.winRate}% Win Rate
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-sm text-slate-500">Play a game to see your favorite.</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function EmptyActivity() {
  return (
    <div className="mt-6 flex flex-col items-center text-center py-8">
      <span className="grid place-items-center w-12 h-12 rounded-full bg-white/5 text-slate-400">
        <Inbox className="w-6 h-6" />
      </span>
      <p className="mt-3 text-slate-400">No games played yet.</p>
      <Link to="/games" className="btn-primary mt-4 !py-2 text-sm">
        <Gamepad2 className="w-4 h-4" /> Play a game
      </Link>
    </div>
  );
}

function ResultBadge({ result }) {
  const styles = {
    Win: "bg-emerald-500/15 text-emerald-300",
    Loss: "bg-rose-500/15 text-rose-300",
    Draw: "bg-slate-500/20 text-slate-300",
  };
  return <span className={`badge ${styles[result] || styles.Draw}`}>{result}</span>;
}

function GameDot({ type }) {
  if (type === "chess") {
    return <span className="grid place-items-center w-9 h-9 rounded-full bg-zinc-800 text-amber-200 text-lg">♟</span>;
  }
  return (
    <span className="grid place-items-center w-9 h-9 rounded-full bg-rose-500/20">
      <CircleDot className="w-5 h-5 text-rose-400" />
    </span>
  );
}
