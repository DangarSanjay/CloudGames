// Lightweight client-side auth (no backend). Persists a user in localStorage so the
// sign-in -> profile flow works end to end. Swap signIn() for a real API call later.
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);
const STORAGE_KEY = "cloudgames.user";

function nameFromEmail(email) {
  const handle = (email.split("@")[0] || "Player").replace(/[._-]+/g, " ");
  return handle.replace(/\b\w/g, (m) => m.toUpperCase()).trim() || "Player";
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const value = useMemo(
    () => ({
      user,
      isAuthed: !!user,
      // `name` optional (used by Sign up); falls back to deriving from the email.
      signIn: ({ email, name }) => {
        const u = {
          email,
          name: name?.trim() || nameFromEmail(email),
          title: "Cloud Gamer",
          location: "San Francisco, CA",
          joined: "May 2026",
          bio: "Competitive by nature. Always up for a challenge.",
        };
        setUser(u);
        return u;
      },
      signOut: () => setUser(null),
      updateUser: (patch) => setUser((u) => ({ ...u, ...patch })),
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
