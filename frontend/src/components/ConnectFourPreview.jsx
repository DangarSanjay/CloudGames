// Decorative Connect Four board rendered in CSS (matches the mockup's red/orange discs
// on a blue cabinet). Used on cards and detail pages — no photo asset needed.
const R = "bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.7)]";
const O = "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.7)]";
const E = "bg-slate-900/70";

// 7 cols x 6 rows sample position (visual only)
const GRID = [
  [E, E, E, E, E, E, E],
  [E, E, O, E, E, E, E],
  [E, R, O, R, E, E, E],
  [O, R, R, O, R, E, E],
  [R, O, O, R, O, R, E],
  [R, R, O, O, R, O, R],
];

export default function ConnectFourPreview({ className = "" }) {
  return (
    <div className={`relative rounded-xl overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(56,189,248,0.25),transparent_70%)]" />
      <div className="relative p-4 bg-gradient-to-b from-blue-800/60 to-blue-950/80 border border-sky-400/20 rounded-xl">
        <div className="grid grid-rows-6 gap-1.5">
          {GRID.map((row, r) => (
            <div key={r} className="grid grid-cols-7 gap-1.5">
              {row.map((cell, c) => (
                <span key={c} className={`aspect-square rounded-full ${cell} ring-1 ring-black/30`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
