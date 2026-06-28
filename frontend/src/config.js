// Single source of truth for the backend base URL.
// Local dev: http://localhost:8000
// Deployed: set VITE_API_BASE_URL (e.g. the ALB DNS) at build time.
export const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

// Polling interval (ms) for picking up the opponent's move.
export const POLL_MS = 1500;
