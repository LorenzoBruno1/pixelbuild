import Link from "next/link";
import { SearchForm } from "./SearchForm";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`shrink-0 text-xl font-extrabold tracking-tight text-ink ${className}`} aria-label="pixelbuild.gg home">
      pixel<span className="grad-text">build</span><span className="hidden text-mute sm:inline">.gg</span>
    </Link>
  );
}

/** One fixed-height row: the Riot ID sits top-left, right after the logo. */
export function Header({ riotId, region }: { riotId?: string; region?: string }) {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-3 border-b border-line border-white/10 bg-deep/60 px-3 backdrop-blur-xl sm:gap-6 sm:px-6">
      <Logo />
      <div className="min-w-0 max-w-xl flex-1">
        <SearchForm variant="compact" defaultValue={riotId} defaultRegion={region} />
      </div>
      <nav className="ml-auto hidden text-[15px] font-medium text-mute sm:block">
        <Link href="/build" className="hover:text-ink">Builds</Link>
      </nav>
    </header>
  );
}
