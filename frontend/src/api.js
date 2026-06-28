// Thin wrapper around the CloudGames session API.
import { BASE_URL } from "./config.js";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    let detail = res.statusText;
    try {
      detail = (await res.json()).detail || detail;
    } catch {
      /* non-JSON error body */
    }
    throw new Error(detail);
  }
  return res.json();
}

export const api = {
  health: () => request("/health"),
  startSession: (game_type, players) =>
    request("/session/start", {
      method: "POST",
      body: JSON.stringify({ game_type, players }),
    }),
  getSession: (id) => request(`/session/${id}`),
  move: (session_id, player, move) =>
    request("/session/move", {
      method: "POST",
      body: JSON.stringify({ session_id, player, move }),
    }),
  endSession: (session_id) =>
    request("/session/end", {
      method: "POST",
      body: JSON.stringify({ session_id }),
    }),
};
