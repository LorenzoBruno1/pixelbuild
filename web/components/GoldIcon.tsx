/**
 * Gold, as the game shows it: a small pile of coins before the amount (never the word "gold").
 * Drawn as SVG so it stays sharp at every size. No hooks: usable from server and client components.
 */
export function GoldIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  const coin = (cx: number, cy: number) => (
    <>
      <path d={`M${cx - 6} ${cy}v2.6c0 1.6 2.7 2.9 6 2.9s6-1.3 6-2.9V${cy}`} fill="#b07f24" stroke="#5f400d" strokeWidth=".9" strokeLinejoin="round" />
      <ellipse cx={cx} cy={cy} rx="6" ry="2.9" fill="#f4d571" stroke="#5f400d" strokeWidth=".9" />
      <ellipse cx={cx} cy={cy} rx="3.4" ry="1.4" fill="none" stroke="#c99a35" strokeWidth=".8" />
    </>
  );
  return (
    <svg viewBox="0 0 22 18" width={(size * 22) / 18} height={size} aria-hidden className={`shrink-0 ${className}`}>
      {coin(8, 11.6)}
      {coin(14, 9.4)}
      {coin(9.5, 5)}
    </svg>
  );
}

/** An amount of gold: the coins, then the number. */
export function Coins({ value, size = 14, className = "" }: { value: string | number; size?: number; className?: string }) {
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap tabular-nums ${className}`}><GoldIcon size={size} />{value}</span>;
}
