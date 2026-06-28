import { Link } from "react-router-dom";
import { Gamepad2, Play, Zap, Database, Cloud } from "lucide-react";
import NeonCloud from "../components/NeonCloud.jsx";
import FeatureCard from "../components/FeatureCard.jsx";

export default function Landing() {
  return (
    <div className="space-y-16">
      {/* hero */}
      <section className="grid lg:grid-cols-2 gap-8 items-center pt-8">
        <div>
          <span className="badge bg-white/5 text-slate-300 ring-1 ring-line tracking-wider">
            PLAY TOGETHER. ANYWHERE.
          </span>
          <h1 className="mt-5 text-6xl sm:text-7xl font-extrabold leading-[1.05] tracking-tight">
            Play in the
            <br />
            <span className="gradient-text">Cloud</span>{" "}
            <Cloud className="inline w-12 h-12 text-brand-violet align-middle" />
          </h1>
          <p className="mt-5 text-slate-400 text-lg max-w-md leading-relaxed">
            Multiplayer arcade games, running on AWS. Jump in, challenge friends, and enjoy
            seamless gaming — no downloads, no limits.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/games" className="btn-primary">
              <Gamepad2 className="w-5 h-5" /> Browse Games
            </Link>
            <Link to="/how-it-works" className="btn-ghost">
              <Play className="w-5 h-5" /> How It Works
            </Link>
          </div>
        </div>

        <NeonCloud />
      </section>

      {/* feature cards */}
      <section className="grid sm:grid-cols-3 gap-4">
        <FeatureCard icon={Zap} title="FastAPI" tint="yellow">
          Game-agnostic API dispatches by game type.
        </FeatureCard>
        <FeatureCard icon={Database} title="DynamoDB" tint="blue">
          One item per session, TTL auto-cleanup.
        </FeatureCard>
        <FeatureCard icon={Cloud} title="Auto Scaling" tint="cloud">
          EC2 + ALB + ASG provisioned on demand.
        </FeatureCard>
      </section>
    </div>
  );
}
