// Pure CSS/SVG recreation of the mockup's neon cloud + controller hologram.
// No image assets — glowing cloud outline, controller glyph, light beam, pedestal.
export default function NeonCloud() {
  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square select-none">
      {/* ambient nebula glow behind */}
      <div className="absolute inset-0 rounded-full blur-3xl opacity-60
                      bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,0.55),transparent_60%)]" />

      {/* floating cloud + controller */}
      <div className="absolute inset-x-0 top-6 flex justify-center animate-floaty">
        <svg viewBox="0 0 240 170" className="w-72 h-auto drop-shadow-[0_0_25px_rgba(139,92,246,0.8)]">
          <defs>
            <linearGradient id="stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#e879f9" />
            </linearGradient>
            <filter id="neon" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* cloud outline */}
          <path
            d="M70 120 a34 34 0 0 1 4 -67 a40 40 0 0 1 76 -6 a30 30 0 0 1 26 73 z"
            fill="rgba(76,29,149,0.25)"
            stroke="url(#stroke)"
            strokeWidth="3"
            filter="url(#neon)"
          />

          {/* controller */}
          <g filter="url(#neon)" stroke="url(#stroke)" strokeWidth="3" fill="none">
            <rect x="86" y="78" width="68" height="34" rx="17" />
            {/* dpad */}
            <line x1="100" y1="95" x2="110" y2="95" />
            <line x1="105" y1="90" x2="105" y2="100" />
            {/* buttons */}
            <circle cx="135" cy="92" r="2.4" fill="url(#stroke)" />
            <circle cx="142" cy="98" r="2.4" fill="url(#stroke)" />
          </g>
        </svg>
      </div>

      {/* light beam */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[52%] w-24 h-40
                      bg-[linear-gradient(to_bottom,rgba(139,92,246,0.55),rgba(34,211,238,0.15),transparent)]
                      blur-md [clip-path:polygon(35%_0,65%_0,100%_100%,0_100%)] animate-pulseGlow" />

      {/* holographic pedestal */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-10 flex flex-col items-center gap-1.5">
        <div className="w-44 h-10 rounded-[50%] bg-cyan-400/20 blur-md" />
        <div className="w-40 h-8 rounded-[50%] border border-cyan-300/40 bg-cyan-400/10" />
        <div className="w-28 h-5 rounded-[50%] border border-violet-300/40 bg-violet-500/10 -mt-3" />
      </div>

      {/* drifting accent cubes */}
      <span className="absolute right-10 top-10 w-3 h-3 rotate-45 bg-fuchsia-500/70 blur-[1px] animate-floaty" />
      <span className="absolute left-12 bottom-24 w-2.5 h-2.5 rotate-45 bg-indigo-400/70 blur-[1px] animate-pulseGlow" />
      <span className="absolute right-16 bottom-28 w-2 h-2 rounded-full bg-cyan-300/80" />
    </div>
  );
}
