import Link from "next/link";
import { SLOGAN } from "@/lib/brand";
import { SearchForm } from "./SearchForm";

/** The mark: three blocks stepping up, a build taking shape, in the brand gradient. */
export function Mark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 drop-shadow-[0_0_10px_rgb(110_100_255/0.7)] ${className}`}>
      <defs><linearGradient id="pb-mark" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#8b5cf6" /><stop offset=".55" stopColor="#3ea6ff" /><stop offset="1" stopColor="#22e3c4" /></linearGradient></defs>
      <g fill="url(#pb-mark)"><rect x="2" y="14" width="6" height="8" rx="1.5" /><rect x="9" y="8" width="6" height="14" rx="1.5" /><rect x="16" y="2" width="6" height="20" rx="1.5" /></g>
    </svg>
  );
}

/** Mark and wordmark. `tagline`: the slogan under the name (wide screens only, so the header stays one row on phones). */
export function Logo({ className = "", tagline = false }: { className?: string; tagline?: boolean }) {
  return (
    <Link href="/" className={`flex shrink-0 items-center gap-2.5 text-ink ${className}`} aria-label={`pixelbuild.gg: ${SLOGAN}`}>
      <Mark />
      <span className="leading-none">
        <span className="block font-display text-xl font-bold tracking-tight">pixel<span className="grad-text">build</span><span className="text-mute">.gg</span></span>
        {tagline && <span className="mt-1 hidden text-[10px] font-medium tracking-wide text-mute lg:block">{SLOGAN}</span>}
      </span>
    </Link>
  );
}

/** One fixed-height row: the Riot ID sits top-left, right after the logo. */
export function Header({ riotId, region }: { riotId?: string; region?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-deep/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-3 px-3 sm:gap-6 sm:px-6">
      <Logo tagline />
      <div className="min-w-0 max-w-xl flex-1">
        <SearchForm variant="compact" defaultValue={riotId} defaultRegion={region} />
      </div>
      <nav className="ml-auto hidden text-[15px] font-medium text-mute sm:block">
        <Link href="/build" className="hover:text-ink">Builds</Link>
      </nav>
      </div>
    </header>
  );
}
