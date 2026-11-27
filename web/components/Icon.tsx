type Kind = "item" | "rune" | "spell" | "champion";
/** Data Dragon icon from public/dd, converted to WebP at build. */
export function Icon({ kind, id, alt, size = 32, className = "" }: { kind: Kind; id: string | number; alt: string; size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/dd/${kind}/${id}.webp`}
      alt={alt}
      title={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={`shrink-0 rounded-xs bg-panel ${className}`}
    />
  );
}
