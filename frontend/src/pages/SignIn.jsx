import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Zap, ShieldCheck, Database, Users } from "lucide-react";
import { useAuth } from "../auth.jsx";
import Logo from "../components/Logo.jsx";
import NeonCloud from "../components/NeonCloud.jsx";

const MINI_FEATURES = [
  [Zap, "Low Latency"],
  [ShieldCheck, "Secure"],
  [Database, "Scalable"],
  [Users, "Multiplayer"],
];

export default function SignIn() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("signin"); // "signin" | "signup"
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  const isSignup = mode === "signup";
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password.trim()) {
      setError("Please enter your email and password.");
      return;
    }
    signIn({ email: form.email.trim(), name: isSignup ? form.name : undefined });
    navigate("/profile");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="px-8 pt-7">
        <Logo />
      </div>

      <div className="flex-1 grid lg:grid-cols-2 items-center gap-8 px-8 pb-10 max-w-7xl mx-auto w-full">
        {/* left hero */}
        <div className="hidden lg:block">
          <span className="badge bg-white/5 text-slate-300 ring-1 ring-line">Play Together. Anywhere.</span>
          <h1 className="mt-5 text-6xl font-extrabold leading-[1.05] tracking-tight">
            Play in the
            <br />
            <span className="gradient-text">Cloud</span>
          </h1>
          <p className="mt-5 text-slate-400 max-w-sm leading-relaxed">
            Jump into epic multiplayer games, challenge friends, and enjoy seamless gaming —
            no downloads, no limits.
          </p>
          <div className="mt-6"><NeonCloud /></div>
          <div className="mt-2 flex flex-wrap gap-5">
            {MINI_FEATURES.map(([Icon, label]) => (
              <span key={label} className="flex items-center gap-2 text-sm text-slate-300">
                <span className="grid place-items-center w-9 h-9 rounded-lg bg-violet-400/15 text-violet-300">
                  <Icon className="w-4 h-4" />
                </span>
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* right card */}
        <div className="w-full max-w-md mx-auto">
          <div className="card p-8">
            <h2 className="text-3xl font-bold text-center">
              {isSignup ? "Create account" : "Welcome back"}
            </h2>
            <p className="mt-2 text-center text-slate-400">
              {isSignup ? "Start your cloud gaming adventure" : "Sign in to continue your adventure"}
            </p>

            <form onSubmit={submit} className="mt-7 space-y-5">
              {isSignup && (
                <Field label="Display Name">
                  <input
                    className="input"
                    placeholder="Your name"
                    value={form.name}
                    onChange={set("name")}
                  />
                </Field>
              )}

              <Field label="Email Address">
                <Mail className="field-icon" />
                <input
                  type="email"
                  className="input pl-11"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={set("email")}
                />
              </Field>

              <Field label="Password">
                <Lock className="field-icon" />
                <input
                  type={showPw ? "text" : "password"}
                  className="input pl-11 pr-11"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={set("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  aria-label="Toggle password visibility"
                >
                  {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </Field>

              {error && <p className="text-sm text-rose-300">{error}</p>}

              {!isSignup && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="w-4 h-4 rounded accent-violet-500"
                    />
                    Remember me
                  </label>
                  <button type="button" className="text-violet-300 hover:text-violet-200">
                    Forgot password?
                  </button>
                </div>
              )}

              <button type="submit" className="btn-primary w-full justify-center text-base !py-3.5">
                {isSignup ? "Create account" : "Sign In"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-400">
              {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
              <button
                onClick={() => {
                  setMode(isSignup ? "signin" : "signup");
                  setError("");
                }}
                className="text-violet-300 hover:text-violet-200 font-semibold"
              >
                {isSignup ? "Sign in" : "Sign up"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-200">{label}</span>
      <span className="relative mt-2 block">{children}</span>
    </label>
  );
}
