import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../auth.jsx";

export default function Settings() {
  const { user, updateUser, signOut } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "");
  const [title, setTitle] = useState(user?.title || "");
  const [location, setLocation] = useState(user?.location || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [saved, setSaved] = useState(false);

  if (!user) {
    navigate("/signin");
    return null;
  }

  const save = (e) => {
    e.preventDefault();
    updateUser({ name, title, location, bio });
    setSaved(true);
    // brief confirmation, then back to the profile
    setTimeout(() => navigate("/profile"), 600);
  };

  return (
    <div className="max-w-xl pt-6 space-y-6">
      <h1 className="text-3xl font-extrabold">Settings</h1>
      <form onSubmit={save} className="card p-6 space-y-5">
        <label className="block">
          <span className="text-sm font-medium text-slate-200">Display Name</span>
          <input className="input mt-2" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-200">Title</span>
          <input className="input mt-2" placeholder="e.g. Cloud Gamer" value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-200">Location</span>
          <input className="input mt-2" value={location} onChange={(e) => setLocation(e.target.value)} />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-200">Bio</span>
          <textarea className="input mt-2 min-h-[90px]" value={bio} onChange={(e) => setBio(e.target.value)} />
        </label>
        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary !py-2.5 text-sm">Save changes</button>
          {saved && <span className="text-sm text-emerald-300">Saved ✓</span>}
        </div>
      </form>

      <button
        onClick={() => { signOut(); navigate("/"); }}
        className="btn-ghost !py-2.5 text-sm text-rose-300 border-rose-400/30 hover:bg-rose-500/10"
      >
        Sign out
      </button>
    </div>
  );
}
