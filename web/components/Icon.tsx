type Kind = "item" | "rune" | "spell" | "champion";
/** Data Dragon icon from public/dd, converted to WebP at build. */
type Kind2 = Kind | "ability";
/** `tip`: the icon sits in a <Tip>, so the native title tooltip is dropped. */
export function Icon({ kind, id, alt, size = 32, className = "", tip }: { kind: Kind2; id: string | number; alt: string; size?: number; className?: string; tip?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/dd/${kind}/${id}.webp`}
      alt={alt}
      title={tip ? undefined : alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={`shrink-0 rounded-xs bg-panel ${className}`}
    />
  );
}
