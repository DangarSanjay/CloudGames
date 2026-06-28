import {
  Users, Zap, Database, Clock, Network, ArrowRight, Gamepad2,
  Cloud, ShieldCheck, Server,
} from "lucide-react";
import FeatureCard from "../components/FeatureCard.jsx";

const STEPS = [
  ["Choose a Game", "Pick a game and start a session."],
  ["Connect & Play", "We create a secure game session in the cloud."],
  ["Scalable & Reliable", "AWS services auto scale and keep your game smooth."],
];

function FlowNode({ icon: Icon, label, sub, tint = "violet" }) {
  const tints = {
    violet: "text-violet-300 bg-violet-400/15",
    green: "text-emerald-300 bg-emerald-400/15",
    blue: "text-sky-300 bg-sky-400/15",
    cyan: "text-cyan-300 bg-cyan-400/15",
  };
  return (
    <div className="flex flex-col items-center text-center w-24">
      <span className={`grid place-items-center w-14 h-14 rounded-xl ${tints[tint]}`}>
        <Icon className="w-7 h-7" />
      </span>
      <div className="mt-2 text-sm font-semibold text-slate-200">{label}</div>
      {sub && <div className="text-[11px] text-slate-500">{sub}</div>}
    </div>
  );
}

const Arrow = () => <ArrowRight className="w-5 h-5 text-slate-600 shrink-0" />;

export default function HowItWorks() {
  return (
    <div className="space-y-12 pt-6">
      <header>
        <h1 className="text-4xl font-extrabold tracking-tight">How It Works</h1>
        <p className="mt-2 text-slate-400 max-w-xl">
          Built on scalable AWS services to deliver seamless multiplayer experiences.
        </p>
      </header>

      <div className="grid lg:grid-cols-2 gap-10 items-center">
        {/* numbered steps */}
        <ol className="space-y-6">
          {STEPS.map(([title, body], i) => (
            <li key={title} className="flex gap-4">
              <span className="grid place-items-center w-11 h-11 shrink-0 rounded-full border border-violet-400/40 text-violet-300 font-bold">
                {i + 1}
              </span>
              <div>
                <div className="font-semibold text-slate-100">{title}</div>
                <div className="text-sm text-slate-400">{body}</div>
              </div>
            </li>
          ))}
        </ol>

        {/* architecture flow */}
        <div className="card p-6">
          <div className="flex items-center justify-center mb-6">
            <FlowNode icon={Network} label="Application" sub="Load Balancer" tint="violet" />
          </div>
          <div className="flex items-center justify-between gap-2">
            <FlowNode icon={Users} label="Player" tint="blue" />
            <Arrow />
            <FlowNode icon={Zap} label="API" sub="FastAPI" tint="green" />
            <Arrow />
            <FlowNode icon={Database} label="Game Session" sub="DynamoDB" tint="blue" />
            <Arrow />
            <div className="rounded-xl border border-dashed border-amber-400/40 p-2">
              <FlowNode icon={Server} label="Auto Scaling" sub="Group" tint="violet" />
            </div>
            <Arrow />
            <FlowNode icon={Clock} label="Cleanup" sub="TTL" tint="cyan" />
          </div>
        </div>
      </div>

      {/* feature row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <FeatureCard icon={Zap} title="FastAPI" tint="yellow">High performance API layer.</FeatureCard>
        <FeatureCard icon={Database} title="DynamoDB" tint="blue">One item per session, with TTL cleanup.</FeatureCard>
        <FeatureCard icon={Cloud} title="Auto Scaling" tint="cloud">EC2 + ALB + ASG on demand.</FeatureCard>
        <FeatureCard icon={ShieldCheck} title="Secure" tint="green">Built with AWS best practices.</FeatureCard>
      </section>
    </div>
  );
}
