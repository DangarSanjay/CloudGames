import { Link } from "react-router-dom";
import { ArrowLeft, Play, HelpCircle, Users, Cloud, ShieldCheck } from "lucide-react";
import FeatureCard from "./FeatureCard.jsx";

// Detail header matching the mockup's game page: big preview on the left, title +
// badge + stats + actions on the right, and a 3-up reassurance row below.
export default function GameDetailHeader({ title, badge, desc, preview, stats, onPlay }) {
  return (
    <div className="space-y-6 pt-4">
      <Link to="/games" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200">
        <ArrowLeft className="w-4 h-4" /> Back to Games
      </Link>

      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="card p-4">
          <div className="h-72">{preview}</div>
        </div>

        <div>
          <h1 className="text-4xl font-extrabold tracking-wide">{title}</h1>
          <span className="badge-players mt-3">
            <Users className="w-3.5 h-3.5" /> {badge}
          </span>
          <p className="mt-4 text-slate-400 leading-relaxed max-w-md">{desc}</p>

          <dl className="mt-6 grid grid-cols-2 gap-y-4 max-w-sm">
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="grid place-items-center w-9 h-9 rounded-lg bg-violet-400/15 text-violet-300">
                  <Icon className="w-4 h-4" />
                </span>
                <div>
                  <dt className="text-[11px] uppercase tracking-wide text-slate-500">{label}</dt>
                  <dd className="text-sm font-semibold text-slate-200">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={onPlay} className="btn-primary">
              <Play className="w-5 h-5" /> Play Now
            </button>
            <Link to="/how-it-works" className="btn-ghost">
              <HelpCircle className="w-5 h-5" /> How It Works
            </Link>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <FeatureCard compact icon={Users} title="Real-time Multiplayer" tint="violet">
          Play with friends instantly.
        </FeatureCard>
        <FeatureCard compact icon={Cloud} title="Cloud Powered" tint="cloud">
          Runs on AWS infrastructure.
        </FeatureCard>
        <FeatureCard compact icon={ShieldCheck} title="Secure &amp; Reliable" tint="green">
          Your data and games are safe.
        </FeatureCard>
      </div>
    </div>
  );
}
