import Link from "next/link";
import { SLOGAN } from "@/lib/brand";
import { SearchForm } from "./SearchForm";

/** The mark: three blocks stepping up, a build taking shape, in the brand gradient. */
export function Mark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`mark shrink-0 drop-shadow-[0_0_10px_rgb(110_100_255/0.7)] ${className}`}>
      <defs><linearGradient id="pb-mark" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#8b5cf6" /><stop offset=".55" stopColor="#3ea6ff" /><stop offset="1" stopColor="#22e3c4" /></linearGradient></defs>
      <g fill="url(#pb-mark)"><rect x="2" y="14" width="6" height="8" rx="1.5" /><rect x="9" y="8" width="6" height="14" rx="1.5" /><rect x="16" y="2" width="6" height="20" rx="1.5" /></g>
    </svg>
  );
}

/** Mark and wordmark. `tagline`: the slogan under the name (wide screens only, so the header stays one row on phones). */
export function Logo({ className = "", tagline = false }: { className?: string; tagline?: boolean }) {
  return (
    <Link href="/" className={`flex min-h-10 shrink-0 items-center gap-2.5 text-ink ${className}`} aria-label={`pixelbuild.gg: ${SLOGAN}`}>
      <Mark />
      <span className="leading-none">
        <span className={`font-display text-xl font-bold tracking-tight ${tagline ? "hidden sm:block" : "block"}`}>pixel<span className="grad-text">build</span><span className="text-mute">.gg</span></span>
        {tagline && <span className="mt-1 hidden text-[10px] font-medium tracking-wide text-mute lg:block">{SLOGAN}</span>}
      </span>
    </Link>
  );
}

/** One fixed-height row: brand left, the Riot ID search in the middle, navigation right. */
export function Header({ riotId, region }: { riotId?: string; region?: string }) {
  return (
    <header className="sticky top-0 z-50 bg-deep/70 backdrop-blur-xl">
      <div className="mx-auto grid h-16 max-w-[1240px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 sm:gap-6 sm:px-6 lg:grid-cols-[1fr_minmax(0,34rem)_1fr]">
        <Logo tagline />
        <SearchForm variant="compact" defaultValue={riotId} defaultRegion={region} />
        <nav className="hidden justify-self-end sm:block">
          <Link href="/build" className="inline-flex h-9 items-center gap-2 rounded-full bg-white/[0.06] px-4 text-sm font-semibold text-ink ring-1 ring-white/10 transition-colors hover:bg-white/[0.12]">
            <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 text-label"><path fill="currentColor" d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" /></svg>
            Champion builds
          </Link>
        </nav>
      </div>
      {/* a lit hairline instead of a flat border */}
      <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-[#6e78ff]/60 to-transparent" />
    </header>
  );
}
