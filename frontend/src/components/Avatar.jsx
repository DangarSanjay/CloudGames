// Asset-free avatar: gradient circle + initials, with an optional online dot.
// Deterministic gradient hue from the name so each user looks consistent.
function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("") || "P";
}

function hue(name = "") {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
}

const SIZES = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-28 h-28 text-3xl",
};

export default function Avatar({ name = "Player", size = "md", online = false, ring = false }) {
  const h = hue(name);
  return (
    <span className="relative inline-grid">
      <span
        className={`grid place-items-center rounded-full font-semibold text-white ${SIZES[size]} ${
          ring ? "ring-2 ring-violet-400/50" : ""
        }`}
        style={{
          backgroundImage: `linear-gradient(135deg, hsl(${h} 80% 55%), hsl(${(h + 60) % 360} 80% 50%))`,
        }}
      >
        {initials(name)}
      </span>
      {online && (
        <span
          className={`absolute bottom-0 right-0 rounded-full bg-emerald-400 ring-2 ring-base ${
            size === "lg" ? "w-5 h-5" : "w-2.5 h-2.5"
          }`}
        />
      )}
    </span>
  );
}
