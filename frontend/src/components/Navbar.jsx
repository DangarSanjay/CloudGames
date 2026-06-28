import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { UserRound, Search, Bell, ChevronDown, User, Settings, LogOut } from "lucide-react";
import Logo from "./Logo.jsx";
import Avatar from "./Avatar.jsx";
import { useAuth } from "../auth.jsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/games", label: "Games" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/about", label: "About" },
];

const linkClass = ({ isActive }) =>
  `relative px-1 py-1 text-sm transition ${
    isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
  } after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-brand-gradient after:transition-all ${
    isActive ? "after:w-full" : "after:w-0"
  }`;

export default function Navbar() {
  const { isAuthed, user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-base/70 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <Logo />
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        {isAuthed ? (
          <div className="flex items-center gap-2">
            <IconBtn icon={Search} label="Search" />
            <IconBtn icon={Bell} label="Notifications" dot />
            <ProfileMenu user={user} onSignOut={signOut} />
          </div>
        ) : (
          <Link
            to="/signin"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 text-sm font-medium text-slate-200 hover:bg-white/5 transition"
          >
            <UserRound className="w-4 h-4" />
            Sign In
          </Link>
        )}
      </nav>
    </header>
  );
}

function IconBtn({ icon: Icon, label, dot }) {
  return (
    <button
      aria-label={label}
      className="relative grid place-items-center w-9 h-9 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-white/5 transition"
    >
      <Icon className="w-5 h-5" />
      {dot && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-fuchsia-500" />}
    </button>
  );
}

function ProfileMenu({ user, onSignOut }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const go = (path) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-white/5 transition"
      >
        <Avatar name={user.name} size="md" online ring />
        <span className="hidden sm:block text-sm font-medium text-slate-200 max-w-[8rem] truncate">
          {user.name}
        </span>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-52 card p-1.5 shadow-card">
          <div className="px-3 py-2 border-b border-line">
            <div className="text-sm font-semibold text-slate-100 truncate">{user.name}</div>
            <div className="text-xs text-slate-500 truncate">{user.email}</div>
          </div>
          <MenuItem icon={User} label="Profile" onClick={() => go("/profile")} />
          <MenuItem icon={Settings} label="Settings" onClick={() => go("/settings")} />
          <div className="my-1 h-px bg-line" />
          <MenuItem icon={LogOut} label="Sign out" danger onClick={() => { onSignOut(); go("/"); }} />
        </div>
      )}
    </div>
  );
}

function MenuItem({ icon: Icon, label, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition ${
        danger ? "text-rose-300 hover:bg-rose-500/10" : "text-slate-300 hover:bg-white/5"
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );
}
