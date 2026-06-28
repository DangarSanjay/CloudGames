import { NavLink } from "react-router-dom";
import { UserRound } from "lucide-react";
import Logo from "./Logo.jsx";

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
        <button className="inline-flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 text-sm font-medium text-slate-200 hover:bg-white/5 transition">
          <UserRound className="w-4 h-4" />
          Sign In
        </button>
      </nav>
    </header>
  );
}
