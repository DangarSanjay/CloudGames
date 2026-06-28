// Decorative chess preview rendered in CSS with Unicode pieces (matches the mockup's
// dramatic dark/gold chess card). Visual only.
const BACK = ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"];

export default function ChessPreview({ className = "" }) {
  return (
    <div className={`relative rounded-xl overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(217,119,6,0.18),transparent_70%)]" />
      <div className="relative h-full p-5 flex flex-col items-center justify-end bg-gradient-to-b from-zinc-900/70 to-black/85 border border-amber-500/15 rounded-xl">
        {/* gold piece silhouettes */}
        <div className="flex items-end gap-1 text-amber-300/90 drop-shadow-[0_0_12px_rgba(251,191,36,0.5)]">
          <span className="text-2xl">♟</span>
          <span className="text-4xl">♞</span>
          <span className="text-5xl">♛</span>
          <span className="text-6xl text-amber-200">♚</span>
          <span className="text-5xl">♝</span>
          <span className="text-3xl">♜</span>
        </div>
        {/* board strip */}
        <div className="mt-4 grid grid-cols-8 w-full rounded overflow-hidden border border-white/10">
          {Array.from({ length: 8 }).map((_, c) => (
            <span
              key={c}
              className={`h-6 grid place-items-center text-sm ${
                c % 2 ? "bg-zinc-700/60 text-black" : "bg-zinc-300/80 text-zinc-900"
              }`}
            >
              {BACK[c]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
