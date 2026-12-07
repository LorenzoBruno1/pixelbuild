/**
 * Gold, as the game's shop shows it: two flat coins overlapping, in the shop's pale gold, before the amount (never the word "gold").
 * Drawn as SVG so it stays sharp at every size. No hooks: usable from server and client components.
 */
export function GoldIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 22 18" width={(size * 22) / 18} height={size} aria-hidden className={`shrink-0 ${className}`}>
      {/* Back coin, then the front one with a dark rim that cuts into it. */}
      <ellipse cx="13.6" cy="7.2" rx="7" ry="6.2" fill="#b99f63" />
      <ellipse cx="8.4" cy="10.6" rx="8.6" ry="7.6" fill="#0d110f" />
      <ellipse cx="8.4" cy="10.6" rx="7" ry="6.2" fill="#d2ba7c" />
      <ellipse cx="8.4" cy="10.6" rx="4.2" ry="3.6" fill="none" stroke="#b99f63" strokeWidth="1" />
    </svg>
  );
}

/** An amount of gold: the coins, then the number. */
export function Coins({ value, size = 14, className = "" }: { value: string | number; size?: number; className?: string }) {
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap tabular-nums ${className}`}><GoldIcon size={size} />{value}</span>;
}
