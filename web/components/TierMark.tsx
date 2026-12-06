/** One colour per ranked tier, shared by the small tier marks and the LP curve. */
export const TIER_MARK: Record<string, string> = {
  iron: "#8a8784", bronze: "#c98a5c", silver: "#d5dae3", gold: "#f2c94c", platinum: "#7fd3e6", emerald: "#3ed083",
  diamond: "#86b1ff", master: "#cf8bff", grandmaster: "#ff7a7a", challenger: "#ffe08a", unranked: "#7d858c",
};
/**
 * Our small mark for a ranked tier, used wherever a rank is named in small (the big emblem stays Riot's art):
 * an orb between two wings that rise to a point, a fang under each, in the tier's colour. Drawn in a 20×16 box; `TierShape` is the bare
 * drawing, for use inside another SVG.
 */
const WING = "M8.900 11.300C6.300 10.900 3.700 8.900 2.700 5.300 2.300 3.700 2.400 2.100 3 .800 3.700 3 5.100 4.700 7.100 5.500 6.500 6.600 6.400 7.900 6.900 9L5.500 9.100 7.500 10.400 7 14 9.300 11.700z";
export function TierShape({ tier }: { tier: string }) {
  const c = TIER_MARK[tier.toLowerCase()] ?? TIER_MARK.unranked;
  return (
    <g fill={c}>
      <path d={WING} />
      <path d={WING} transform="translate(20 0) scale(-1 1)" />
      <circle cx="10" cy="7.600" r="2.700" />
    </g>
  );
}

export function TierMark({ tier, size = 16, className, style }: { tier: string; size?: number; className?: string; style?: React.CSSProperties }) {
  return <svg aria-hidden viewBox="0 0 20 16" width={size * 1.25} height={size} className={className} style={{ flex: "none", ...style }}><TierShape tier={tier} /></svg>;
}
