import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Bracket, Champion, Rosters, Schedule, Upcoming, type Esports } from "@/components/home/Esport";
import { ProBuilds, ProChamps, type ProGame } from "@/components/home/ProHome";
import { getLang } from "@/lib/lang";
import esports from "@/data/esports.json";
import probuilds from "@/data/probuilds.json";

// Everything we know about pro play, on one page: the last world title and its bracket, what comes next, the
// confirmed roster moves, then the pros' latest ranked games. Only sourced facts (data/esports.json, checked by hand).
const E = esports as unknown as Esports;
const PRO = probuilds as unknown as { patch: string; updated: string; games: ProGame[] };
// The last 30 days only: a pro resting since Worlds would otherwise show a game from October.
const RECENT = PRO.games.filter((g) => new Date(PRO.updated).getTime() - new Date(g.at).getTime() < 30 * 86400000);

export async function generateMetadata(): Promise<Metadata> {
  const fr = (await getLang()) === "fr";
  return {
    title: fr ? "E-sport LoL : champion du monde, calendrier, transferts et pro builds" : "LoL esports: world champion, schedule, roster moves and pro builds",
    description: fr ? "Le dernier champion du monde de League of Legends, le tableau final, les prochaines compétitions, les transferts confirmés et les builds des pros." : "League of Legends' latest world champion, the knockout bracket, the next competitions, confirmed roster moves and the pros' builds.",
  };
}

const H2 = ({ n, children, sub }: { n: string; children: React.ReactNode; sub?: string }) => (
  <h2 className="hud mb-4"><span className="hud-n">{n}</span>{children}{sub && <span className="text-xs font-medium tracking-normal text-mute">{sub}</span>}</h2>
);

export default async function EsportPage() {
  const lang = await getLang();
  const fr = lang === "fr";
  const day = (iso: string) => new Date(iso).toLocaleDateString(fr ? "fr-FR" : "en-US", { day: "numeric", month: "long", year: "numeric" });
  const sources = [...new Set([E.featured?.source, ...(E.facts ?? []).map((f) => f.source), ...(E.bracket ?? []).map((b) => b.source), ...(E.events ?? []).map((e) => e.source), E.scheduleSource].filter((x): x is string => !!x))];
  return (
    <>
      <Header />
      <main className="relative isolate mx-auto max-w-[1240px] space-y-12 px-3 pb-16 pt-6 sm:px-6">
        <div aria-hidden className="es-orbs"><i /><i /><i /></div>
        <header className="card rise p-5 sm:p-8">
          <p className="cap text-[10px] font-bold text-label">E-sport</p>
          <h1 className="mt-1 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[0.95] tracking-tight">{fr ? "Le LoL des pros" : "Pro League"}</h1>
          <p className="mt-2 text-xs text-mute">{fr ? `Vérifié le ${day(E.updated)}` : `Checked ${day(E.updated)}`}</p>
          <p className="mt-4 max-w-3xl text-base leading-[1.55] text-ink/90">
            {fr ? "Le dernier champion du monde, le tableau final des Worlds, les prochaines compétitions, les transferts confirmés pour 2027 et les dernières parties classées des pros. Chaque résultat vient d'une source citée en bas de page." : "The latest world champion, the Worlds knockout bracket, the next competitions, the confirmed roster moves for 2027 and the pros' latest ranked games. Every result comes from a source listed at the bottom."}
          </p>
        </header>

        {E.featured && (
          <section>
            <H2 n="01">{E.featured.event}</H2>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="grid content-start gap-4">
                <Champion f={E.featured} lang={lang} />
                {E.facts && (
                  <ul className="es-facts">
                    {E.facts.map((f) => <li key={f.en}><span>{f[lang]}</span><b>{f.value[lang]}</b></li>)}
                  </ul>
                )}
              </div>
              {E.bracket && <div className="es-wide"><Bracket games={E.bracket} lang={lang} /></div>}
            </div>
          </section>
        )}

        {E.events?.length ? (
          <section>
            <H2 n="02" sub={fr ? "les dates non annoncées restent marquées « à venir »" : "dates not announced yet stay marked TBA"}>{fr ? "Prochaines compétitions" : "Next competitions"}</H2>
            <Upcoming events={E.events} lang={lang} />
            {E.schedule?.length ? (
              <div className="mt-6">
                <p className="mb-3 text-sm text-mute">{fr ? `Les premiers matchs du LEC, heure de Paris · calendrier officiel de lolesports.com` : `The first LEC matches, Paris time · official lolesports.com schedule`}</p>
                <Schedule games={E.schedule} lang={lang} max={14} />
              </div>
            ) : null}
          </section>
        ) : null}

        {E.rosters?.length ? (
          <section>
            <H2 n="03" sub={fr ? "annonces officielles uniquement" : "official announcements only"}>{fr ? "Transferts 2027" : "2027 roster moves"}</H2>
            <Rosters list={E.rosters} lang={lang} />
          </section>
        ) : null}

        {RECENT.length > 0 && (
          <section>
            <H2 n="04" sub={fr ? `leurs dernières parties classées · patch ${PRO.patch}` : `their latest ranked games · patch ${PRO.patch}`}>Pro builds</H2>
            <div className="grid gap-4">
              <ProChamps games={RECENT} lang={lang} />
              <ProBuilds games={RECENT} lang={lang} />
            </div>
          </section>
        )}

        <section className="text-xs text-mute">
          <p className="font-semibold text-ink/80">{fr ? "Sources" : "Sources"}</p>
          <ul className="mt-2 space-y-1">
            {sources.map((s) => <li key={s}><a href={s} target="_blank" rel="noreferrer" className="break-all transition-colors hover:text-ink">{s.replace(/^https?:\/\/(www\.)?/, "")}</a></li>)}
          </ul>
        </section>
      </main>
    </>
  );
}
