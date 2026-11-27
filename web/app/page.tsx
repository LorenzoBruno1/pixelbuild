import Link from "next/link";
import { Logo } from "@/components/Header";
import { SearchForm } from "@/components/SearchForm";
import { AdSlot } from "@/components/AdSlot";

// Decorative 5v5 draft behind the search. Fixed set: the page stays fully static.
const ALLY = ["Ornn", "LeeSin", "Ahri", "Kaisa", "Thresh"];
const ENEMY = ["Leona", "Jinx", "Zed", "Khazix", "Darius"];

function Art({ id, i, tint }: { id: string; i: number; tint: string }) {
  return (
    <div className="lock relative min-w-0 flex-1 overflow-hidden" style={{ "--i": i } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/dd/loading/${id}.webp`} alt="" width={240} height={436} className="h-full w-full object-cover object-top opacity-60" />
      <div className={`absolute inset-x-0 top-0 h-[3px] ${tint}`} />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-deep">
        <div aria-hidden className="absolute inset-0 flex gap-1">
          <div className="flex flex-1 gap-1">{ALLY.map((id, i) => <Art key={id} id={id} i={2 * (4 - i)} tint="bg-ally" />)}</div>
          <div className="w-px bg-gold/50" />
          <div className="flex flex-1 flex-row-reverse gap-1">{ENEMY.map((id, i) => <Art key={id} id={id} i={2 * (4 - i) + 1} tint="bg-enemy" />)}</div>
          <div className="absolute inset-0 bg-gradient-to-b from-deep/10 via-deep/75 to-deep" />
        </div>

        <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-8">
          <Logo />
          <Link href="/build" className="cap text-sm text-mute hover:text-ink">Builds</Link>
        </header>

        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 pb-10 sm:px-8">
          <h1 className="cap text-[2.75rem] font-bold leading-[0.95] text-balance sm:text-7xl">
            The build for the game <span className="text-gold">you&apos;re about to play</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink/80 text-pretty">
            Type your Riot ID at the loading screen. See both teams, then what to buy first against this exact comp, and why.
          </p>
          <div className="lock-in mt-8"><SearchForm variant="hero" /></div>
          <p className="mt-4 text-sm text-mute">
            No live game? <Link href="/build" className="text-ink underline decoration-gold/60 hover:decoration-gold">Build against any comp</Link>
          </p>
        </div>
        <ol className="relative z-10 mx-auto grid w-full max-w-5xl gap-px border-t border-line text-sm sm:grid-cols-3">
          {[
            ["Riot ID", "Type it once the loading screen starts. Your server is remembered."],
            ["Both teams", "Ten champions, ranks, spells and keystones, roles guessed for you."],
            ["What to buy, and why", "Options with win rate, play rate and games, adapted to this enemy comp."],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-3 px-5 py-5 sm:px-6">
              <span className="cap text-2xl font-bold leading-none text-gold">{i + 1}</span>
              <span><span className="cap block font-bold text-ink">{t}</span><span className="text-mute">{d}</span></span>
            </li>
          ))}
        </ol>
      </section>
      <div className="py-8"><AdSlot size="leaderboard" /></div>
    </main>
  );
}
