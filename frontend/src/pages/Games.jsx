import { Link } from "react-router-dom";
import { Play, Users, MousePointerClick, Zap, ShieldCheck, TrendingUp } from "lucide-react";
import ConnectFourPreview from "../components/ConnectFourPreview.jsx";
import ChessPreview from "../components/ChessPreview.jsx";
import FeatureCard from "../components/FeatureCard.jsx";

function GameCard({ to, title, badge, desc, preview }) {
  return (
    <div className="card p-5 hover:border-white/15 transition group">
      <div className="rounded-xl overflow-hidden h-44">{preview}</div>
      <div className="mt-4 flex items-center gap-3">
        <h3 className="text-xl font-bold tracking-wide">{title}</h3>
      </div>
      <span className="badge-players mt-2">
        <Users className="w-3.5 h-3.5" /> {badge}
      </span>
      <p className="mt-3 text-sm text-slate-400 leading-relaxed">{desc}</p>
      <Link to={to} className="btn-primary mt-4 !py-2.5 text-sm">
        <Play className="w-4 h-4" /> Play Now
      </Link>
    </div>
  );
}

export default function Games() {
  return (
    <div className="space-y-10 pt-6">
      <header>
        <h1 className="text-4xl font-extrabold tracking-tight">All Games</h1>
        <p className="mt-2 text-slate-400">Choose a game and start playing instantly.</p>
      </header>

      <section className="grid md:grid-cols-2 gap-5">
        <GameCard
          to="/games/connect-four"
          title="CONNECT FOUR"
          badge="2 PLAYERS"
          desc="Drop discs, connect four in a row. Two players, 7x6 grid."
          preview={<ConnectFourPreview className="h-full" />}
        />
        <GameCard
          to="/games/chess"
          title="CHESS"
          badge="2 PLAYERS"
          desc="Full chess rules via python-chess. Validated, checkmate-aware."
          preview={<ChessPreview className="h-full" />}
        />
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <FeatureCard compact icon={MousePointerClick} title="Instant Play" tint="violet">
          No downloads or installs.
        </FeatureCard>
        <FeatureCard compact icon={Zap} title="Low Latency" tint="yellow">
          Optimized for real-time action.
        </FeatureCard>
        <FeatureCard compact icon={ShieldCheck} title="Secure" tint="green">
          Built on AWS best practices.
        </FeatureCard>
        <FeatureCard compact icon={TrendingUp} title="Scalable" tint="pink">
          Auto scaling for smooth play.
        </FeatureCard>
      </section>
    </div>
  );
}
