// Reusable feature card: icon chip + title + description.
// `tint` controls the icon chip color to match the mockup's varied accents.
const TINTS = {
  yellow: "bg-amber-400/15 text-amber-300",
  blue: "bg-sky-400/15 text-sky-300",
  cloud: "bg-indigo-400/15 text-indigo-300",
  violet: "bg-violet-400/15 text-violet-300",
  green: "bg-emerald-400/15 text-emerald-300",
  pink: "bg-fuchsia-400/15 text-fuchsia-300",
};

export default function FeatureCard({ icon: Icon, title, children, tint = "violet", compact }) {
  return (
    <div className={`card ${compact ? "p-4" : "p-5"} hover:border-white/15 transition`}>
      <span className={`grid place-items-center w-9 h-9 rounded-lg ${TINTS[tint]}`}>
        <Icon className="w-5 h-5" />
      </span>
      <div className="mt-3 font-semibold text-slate-100">{title}</div>
      <div className="mt-1 text-sm text-slate-400 leading-relaxed">{children}</div>
    </div>
  );
}
