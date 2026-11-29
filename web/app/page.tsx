import Link from "next/link";
import { Logo } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { SearchForm } from "@/components/SearchForm";
import { GAMES, PROOF } from "@/lib/brand";
import { allChampions, championById, ddVersion, profiles } from "@/lib/dd";

// What the product does, in the order a player meets it.
const STEPS = [
  ["01", "Reads your live game", "Type your Riot ID in champ select or on the loading screen. Both teams, roles, runes and ranks appear in seconds."],
  ["02", "Builds for this exact game", "Items adapt to the enemy comp and to your own team, and each change says why."],
  ["03", "Tells you what to buy next", "First back by kills and deaths, then every purchase in order with its gold cost."],
] as const;

/** One question, one field. On submit the Riot ID travels to the header of the game page. */
export default function Home() {
  // Most played champions in our data: the two biggest frame the hero, the next ones are shortcuts to their builds.
  const byGames = Object.entries(profiles as unknown as Record<string, { n: number }>).sort((a, b) => b[1].n - a[1].n).map(([id]) => championById(id)).filter((c) => c !== null);
  const [left, right] = byGames;
  const patch = ddVersion.split(".").slice(0, 2).join(".").replace(/^\d+/, (m) => String(Number(m) + 10));
  const stats = [[`${GAMES.toLocaleString("en-US")}+`, "high-elo games"], [String(allChampions().length), "champions"], [patch, "current patch"]];
  return (
    <main>
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {left && <img src={`/dd/splash/${left.id}.webp`} alt="" className="hero-l home-l absolute inset-y-0 left-0 h-full w-[42%] object-cover object-[60%_20%]  opacity-55" />}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {right && <img src={`/dd/splash/${right.id}.webp`} alt="" className="hero-r home-r absolute inset-y-0 right-0 h-full w-[42%] object-cover object-[40%_20%]  opacity-55" />}
          <div className="absolute inset-0 bg-gradient-to-b from-deep/30 via-deep/60 to-deep" />
          <div className="absolute inset-0 bg-[radial-gradient(42%_50%_at_50%_45%,var(--color-deep)_25%,transparent)]" />
        </div>
        <div aria-hidden className="btn-grad h-[3px]" />
        <header className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-3 py-4 sm:px-6">
          <Logo />
          <Link href="/build" className="inline-flex h-9 items-center gap-2 rounded-full bg-white/[0.06] px-4 text-sm font-semibold text-ink ring-1 ring-white/10 backdrop-blur transition-colors hover:bg-white/[0.12]">
            <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 text-label"><path fill="currentColor" d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" /></svg>
            Champion builds
          </Link>
        </header>

        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 pb-10 sm:px-8">
          <p className="rise mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-ink ring-1 ring-white/15 backdrop-blur">
            <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 text-label drop-shadow-[0_0_6px_var(--color-label)]"><path fill="currentColor" d="M8 0l1.8 4.9L15 6.5l-4.2 3 1.4 5L8 11.6 3.8 14.5l1.4-5L1 6.5l5.2-1.6z" /></svg>
            {PROOF}
          </p>
          <h1 className="rise text-center font-display text-[clamp(2.5rem,7vw,4.75rem)] font-bold leading-[1.02] tracking-tight text-balance" style={{ "--i": 1 } as React.CSSProperties}>
            The <span className="grad-text [filter:drop-shadow(0_0_28px_rgb(110_120_255/0.55))]">perfect build</span> for every situation
          </h1>
          <p className="rise mt-5 max-w-2xl text-center text-[17px] text-mute text-pretty" style={{ "--i": 2 } as React.CSSProperties}>
            Enter your Riot ID: we read your live game and build for this exact matchup, both teams, item by item.
          </p>
          <div className="rise mt-8 w-full max-w-2xl" style={{ "--i": 3 } as React.CSSProperties}><SearchForm variant="hero" /></div>
          <p className="mt-3 text-center text-sm text-mute">
            No live game? <Link href="/build" className="text-ink underline decoration-label/60 underline-offset-4 hover:decoration-label">Build against any comp</Link>
          </p>

          <dl className="rise mx-auto mt-10 grid w-full max-w-lg grid-cols-3 divide-x divide-white/10 rounded-2xl bg-white/[0.04] py-3 ring-1 ring-white/10 backdrop-blur" style={{ "--i": 4 } as React.CSSProperties}>
            {stats.map(([v, l]) => (
              <div key={l} className="px-3 text-center">
                <dd className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{v}</dd>
                <dt className="mt-0.5 text-[11px] text-mute">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-3 pb-16 sm:px-6">
        <ol className="stagger grid gap-4 md:grid-cols-3">
          {STEPS.map(([num, title, text]) => (
            <li key={num} className="card pop p-5">
              <p className="hud-n font-display font-bold">{num}</p>
              <h2 className="mt-2 font-display text-xl font-bold tracking-tight">{title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-mute">{text}</p>
            </li>
          ))}
        </ol>

        <h2 className="hud mt-12">Most played champions</h2>
        <ul className="stagger mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {byGames.slice(0, 12).map((c) => (
            <li key={c.id}>
              <Link href={`/build/${c.id}`} className="group flex flex-col items-center gap-1.5 rounded-2xl p-2 text-center transition hover:-translate-y-0.5 hover:bg-white/[0.07]">
                <Icon kind="champion" id={c.id} alt="" size={64} className="h-auto w-full max-w-16 rounded-2xl ring-1 ring-white/15 group-hover:ring-label" />
                <span className="w-full truncate text-xs font-semibold">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
