import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <section className="text-center py-16">
      <h1 className="text-5xl font-extrabold tracking-tight">
        Play in the <span className="text-indigo-400">Cloud</span>
      </h1>
      <p className="mt-4 text-slate-400 max-w-xl mx-auto">
        A multiplayer game arcade running on AWS — turn-based, server-authoritative,
        and horizontally scaled behind a load balancer. Pick a game and challenge a
        friend.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link
          to="/games"
          className="px-5 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 font-semibold"
        >
          Browse games
        </Link>
        <Link
          to="/about"
          className="px-5 py-2.5 rounded-lg border border-white/15 hover:bg-panel"
        >
          How it works
        </Link>
      </div>

      <div className="mt-16 grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
        {[
          ["⚡ FastAPI", "Game-agnostic session API dispatches by game type."],
          ["🗃️ DynamoDB", "One item per session, TTL auto-cleanup, stateless servers."],
          ["📈 Auto Scaling", "EC2 + ALB + ASG provisioned with Terraform."],
        ].map(([title, body]) => (
          <div key={title} className="rounded-xl bg-panel p-5 border border-white/10">
            <div className="font-semibold">{title}</div>
            <div className="mt-1 text-sm text-slate-400">{body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
