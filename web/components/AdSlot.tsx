// Reserved ad space: fixed height so the page never shifts when an ad loads (CLS ≈ 0).
const SIZES = {
  // 320x50 on phones, 728x90 from md up.
  leaderboard: "h-[50px] w-[320px] md:h-[90px] md:w-[728px]",
  rectangle: "h-[250px] w-[300px]",
  // Desktop sidebar only: hidden below lg, so nothing shifts on phones.
  skyscraper: "hidden h-[600px] w-[300px] lg:flex",
} as const;

export function AdSlot({ size, className = "" }: { size: keyof typeof SIZES; className?: string }) {
  return (
    <div
      aria-hidden
      data-ad-slot={size}
      className={`mx-auto flex shrink-0 items-center justify-center border border-dashed border-line text-[10px] tracking-[0.3em] text-mute ${SIZES[size]} ${className}`}
    >
      AD
    </div>
  );
}
