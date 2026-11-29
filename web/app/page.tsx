import Link from "next/link";
import { Logo } from "@/components/Header";
import { PROOF } from "@/lib/brand";
import { SearchForm } from "@/components/SearchForm";

// One question, one field. On submit the Riot ID travels to the header of the game page.
export default function Home() {
  return (
    <main>
      <section className="flex min-h-[100svh] flex-col">
        <div aria-hidden className="btn-grad h-[3px]" />
        <header className="flex items-center justify-between px-5 py-4 sm:px-8">
          <Logo />
          <Link href="/build" className="text-[15px] font-medium text-mute hover:text-ink">Builds</Link>
        </header>

        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 pb-[16vh] sm:px-8">
          <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-ink ring-1 ring-white/15">
            <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 text-label drop-shadow-[0_0_6px_var(--color-label)]"><path fill="currentColor" d="M8 0l1.8 4.9L15 6.5l-4.2 3 1.4 5L8 11.6 3.800 14.5l1.4-5L1 6.5l5.200-1.600z" /></svg>
            {PROOF}
          </p>
          <h1 className="text-center font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl">
            The <span className="grad-text">perfect build</span> for every situation
          </h1>
          <p className="mt-4 text-center text-[17px] text-mute text-pretty">
            Enter your Riot ID: we read your live game and build for this exact matchup, both teams, item by item.
          </p>
          <div className="mt-8"><SearchForm variant="hero" /></div>
          <p className="mt-2 text-center text-sm text-mute">
            No live game? <Link href="/build" className="text-ink underline decoration-gold/60 hover:decoration-gold">Build against any comp</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
