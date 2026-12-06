import type { Tier } from "@/lib/tiers";

/**
 * A tier as a solid emblem with the letter in dark ink, one soft colour per tier:
 * gold for S+, green for S, teal blue for A, orange for B, light red for C, dark red for D.
 * Four shapes, compared on /tier-lab: "medal" (default), "hex", "shield", "tile".
 * No hooks: usable from server and client components.
 */
export type TierBadgeStyle = "medal" | "hex" | "shield" | "tile";

const TONE: Record<Tier, { fill: string; edge: string; ink: string }> = {
  // One colour per tier, from best to worst: gold, green, teal blue, orange, light red, dark red. No greys.
  "S+": { fill: "#edc052", edge: "#8a6420", ink: "#2b1d04" },
  S: { fill: "#9ed48a", edge: "#4f8443", ink: "#12220e" },
  A: { fill: "#7cc3d6", edge: "#3b7686", ink: "#0b2027" },
  B: { fill: "#e9975a", edge: "#8d5222", ink: "#2a1505" },
  C: { fill: "#ee8389", edge: "#96414a", ink: "#2c0a0e" },
  D: { fill: "#a3323f", edge: "#5c151f", ink: "#fde8ea" },
};

/** The tier's own colour, for accents beside a badge. */
export const tierColor = (tier: Tier) => TONE[tier].fill;

const SHAPE: Record<Exclude<TierBadgeStyle, "medal">, string> = {
  hex: "M16 1.5 28.6 8.75v14.5L16 30.5 3.4 23.25V8.75Z",
  shield: "M16 1.5 28 5.5v9.2c0 7.2-5 12.6-12 15.8C9 27.3 4 21.9 4 14.7V5.5Z",
  tile: "M8 2h16a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6Z",
};

export function TierBadge({ tier, size = 28, variant = "medal", className = "" }: { tier: Tier; size?: number; variant?: TierBadgeStyle; className?: string }) {
  const c = TONE[tier];
  const plus = tier === "S+";
  // S+ has no emblem at all: just a big golden "S+" with a warm glow. Every other tier keeps its disc.
  if (plus) {
    return (
      <span role="img" aria-label="Tier S+" className={`shrink-0 font-display ${className}`}
        style={{ display: "inline-grid", placeItems: "center", minWidth: size, height: size, flexShrink: 0, fontSize: size * 0.6, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.02em",
          backgroundImage: "linear-gradient(180deg, #fff0b8 5%, #f0c455 48%, #c98f28 95%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
          filter: "drop-shadow(0 0 5px rgb(240 190 70 / 0.55)) drop-shadow(0 0 14px rgb(240 190 70 / 0.3))" }}>
        S+
      </span>
    );
  }
  return (
    <span role="img" aria-label={`Tier ${tier}`} className={`shrink-0 ${className}`}
      // S+ stands apart: a golden disc with no inner ring, a little larger than the others, a bigger letter and a warm glow.
      style={{ position: "relative", display: "inline-grid", placeItems: "center", width: size, height: size, flexShrink: 0 }}>
      <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden style={{ position: "absolute", inset: 0 }}>
        {plus && (
          <defs>
            <radialGradient id="tb-splus" cx="35%" cy="25%" r="85%">
              <stop offset="0" stopColor="#ffe9a6" /><stop offset="0.55" stopColor="#edc052" /><stop offset="1" stopColor="#c8922c" />
            </radialGradient>
          </defs>
        )}
        {variant === "medal" ? (
          <>
            <circle cx="16" cy="16" r="15" fill={plus ? "url(#tb-splus)" : c.fill} stroke={plus ? "#8a6420" : c.edge} strokeWidth="1.5" />
            {!plus && <circle cx="16" cy="16" r="11.6" fill="none" stroke={c.edge} strokeOpacity=".55" strokeWidth="1" />}
          </>
        ) : (
          <>
            <path d={SHAPE[variant]} fill={plus ? "url(#tb-splus)" : c.fill} stroke={plus ? "#8a6d27" : c.edge} strokeWidth="1.5" strokeLinejoin="round" />
            <path d={SHAPE[variant]} fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth=".8" transform="translate(16 16) scale(.8) translate(-16 -16)" strokeLinejoin="round" />
          </>
        )}
      </svg>
      {/* The letter as HTML text, so it uses the site font (Inter, extra bold) like every other label. */}
      <span className="font-sans"
        style={{ position: "relative", color: c.ink, fontSize: size * (plus ? 0.46 : 0.42), fontWeight: 800, lineHeight: 1, letterSpacing: "-0.03em", marginTop: variant === "shield" ? -size * 0.06 : 0 }}>
        {tier}
      </span>
    </span>
  );
}
