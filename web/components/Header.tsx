import Link from "next/link";
import { SearchForm } from "./SearchForm";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`cap text-xl font-bold tracking-[0.04em] text-ink ${className}`} aria-label="pixelbuild.gg home">
      pixel<span className="text-gold">build</span><span className="text-mute">.gg</span>
    </Link>
  );
}

export function Header({ riotId, region }: { riotId?: string; region?: string }) {
  return (
    <header className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line bg-night px-4 py-3 sm:px-8">
      <Logo />
      <nav className="cap text-sm text-mute">
        <Link href="/build" className="hover:text-ink">Builds</Link>
      </nav>
      <div className="ml-auto w-full sm:w-auto sm:min-w-[22rem]">
        <SearchForm variant="compact" defaultValue={riotId} defaultRegion={region} />
      </div>
    </header>
  );
}
