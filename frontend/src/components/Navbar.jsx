import { Link, NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `px-3 py-1.5 rounded-md text-sm transition ${
    isActive ? "bg-indigo-500 text-white" : "text-slate-300 hover:bg-panel"
  }`;

export default function Navbar() {
  return (
    <header className="border-b border-white/10 bg-panel/60 backdrop-blur">
      <nav className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg tracking-tight">
          ☁️ Cloud<span className="text-indigo-400">Games</span>
        </Link>
        <div className="flex items-center gap-1">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/games" className={linkClass}>
            Games
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
