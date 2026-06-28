// Real gameplay history, persisted per user in localStorage. Each finished game adds
// one entry; the profile computes all its stats from these — nothing is faked.

const KEY = (email) => `cloudgames.activity.${email || "guest"}`;
const MAX = 200;

export const GAME_LABELS = {
  connect_four: "Connect Four",
  chess: "Chess",
};

function read(email) {
  try {
    return JSON.parse(localStorage.getItem(KEY(email))) || [];
  } catch {
    return [];
  }
}

// entry: { game_type, result: "Win"|"Loss"|"Draw", players, durationMs, at (ms epoch) }
export function recordGame(email, entry) {
  if (!email) return;
  const list = read(email);
  list.unshift(entry);
  localStorage.setItem(KEY(email), JSON.stringify(list.slice(0, MAX)));
}

export function getActivity(email) {
  return read(email);
}

export function clearActivity(email) {
  localStorage.removeItem(KEY(email));
}

export function computeStats(activity) {
  const sessions = activity.length;
  const wins = activity.filter((a) => a.result === "Win").length;
  const playTimeMs = activity.reduce((s, a) => s + (a.durationMs || 0), 0);
  const winRate = sessions ? Math.round((wins / sessions) * 100) : 0;

  // favorite game = most-played game_type
  const byGame = {};
  for (const a of activity) {
    const g = (byGame[a.game_type] ||= { sessions: 0, wins: 0 });
    g.sessions += 1;
    if (a.result === "Win") g.wins += 1;
  }
  let favorite = null;
  for (const [game_type, g] of Object.entries(byGame)) {
    if (!favorite || g.sessions > favorite.sessions) {
      favorite = {
        game_type,
        label: GAME_LABELS[game_type] || game_type,
        sessions: g.sessions,
        winRate: g.sessions ? Math.round((g.wins / g.sessions) * 100) : 0,
      };
    }
  }

  return { sessions, wins, winRate, playTimeMs, favorite };
}

// ---- formatting helpers ----
export function formatPlayTime(ms) {
  const totalMin = Math.round(ms / 60000);
  if (totalMin < 1) return "0m";
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

export function relativeTime(at) {
  const diff = Date.now() - at;
  const min = Math.floor(diff / 60000);
  if (min < 1) return "Just now";
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  if (day === 1) return "Yesterday";
  if (day < 7) return `${day} days ago`;
  const wk = Math.floor(day / 7);
  if (wk < 5) return `${wk}w ago`;
  return new Date(at).toLocaleDateString();
}
