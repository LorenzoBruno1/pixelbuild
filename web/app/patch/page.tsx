import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { abilities, championById } from "@/lib/dd";
import { itemText } from "@/lib/items";
import { dict, type Lang } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import patchNotes from "@/data/patch-notes.json";
import skinData from "@/data/skins.json";

// Everything the current patch changes, in one page: what is new around the game (map, voice, skins),
// then champions and items on Summoner's Rift, the other modes and the bug fixes. Written from Riot's official notes.
type Kind = "buff" | "nerf" | "adjust";
type Tag = { en: string; fr: string; dir: "up" | "down" | "same"; good: boolean | null };
type Block = { key: string; en: { title: string; points: string[] }; fr: { title: string; points: string[] } };
const NOTES = patchNotes as unknown as {
  patch: string; date: string; source: { url: string }; summary: Record<Lang, string>;
  champions: { id: string; kind: Kind; en: string; fr: string; changes: { k: string; tags: Tag[] }[] }[];
  items: { id: number; kind: Kind; en: string; fr: string; tags: Tag[] }[];
  skins: { id: string; num: number }[]; skinsDate: string;
  features: Block[]; modes: Block[]; fixes: Record<Lang, string[]>;
};

const T = dict({
  metaTitle: (p: string) => `LoL patch ${p}: every change`,
  metaDescription: (p: string) => `League of Legends patch ${p} in one page: Winter Map, team voice chat, new skins, champion buffs and nerfs, item changes, ARAM and Arena, bug fixes.`,
  kicker: "Patch notes", title: (p: string) => `Patch ${p}`, released: (d: string) => `Live since ${d}`,
  whatsNew: "What's new", skins: "New skins", skinsSub: (d: string) => `In the shop since ${d}`,
  champions: "Champions", items: "Items", modes: "Other modes", fixes: "Bug fixes",
  buff: "Buff", nerf: "Nerf", adjust: "Adjusted", basic: "Basic attack", build: "See the build",
  source: "Read Riot's official patch notes", sourceNote: "Summary written by thebuild.gg from Riot's official notes.",
}, {
  fr: {
    metaTitle: (p) => `Patch ${p} de LoL : tous les changements`,
    metaDescription: (p) => `Le patch ${p} de League of Legends sur une page : carte d'hiver, chat vocal d'équipe, nouveaux skins, buffs et nerfs des champions, objets, ARAM et Arena, corrections de bugs.`,
    kicker: "Notes de patch", title: (p) => `Patch ${p}`, released: (d) => `En ligne depuis le ${d}`,
    whatsNew: "Les nouveautés", skins: "Nouveaux skins", skinsSub: (d) => `En boutique depuis le ${d}`,
    champions: "Champions", items: "Objets", modes: "Autres modes", fixes: "Corrections de bugs",
    buff: "Buff", nerf: "Nerf", adjust: "Ajusté", basic: "Attaque de base", build: "Voir le build",
    source: "Lire les notes de patch officielles de Riot", sourceNote: "Résumé rédigé par thebuild.gg à partir des notes officielles de Riot.",
  },
});

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.metaTitle(NOTES.patch), description: t.metaDescription(NOTES.patch), alternates: { canonical: "/patch" } };
}

const KIND: Record<Kind, { cls: string; sign: string }> = {
  buff: { cls: "bg-accent/10 text-accent-hi ring-accent/25", sign: "▲" },
  nerf: { cls: "bg-enemy/10 text-enemy ring-enemy/30", sign: "▼" },
  adjust: { cls: "bg-white/[0.06] text-mute ring-white/10", sign: "◆" },
};
const chip = (g: Tag, lang: Lang) => (
  <span key={g.en} className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-[3px] text-[11px] font-semibold leading-none ring-1 ${g.good === true ? KIND.buff.cls : g.good === false ? KIND.nerf.cls : KIND.adjust.cls}`}>
    {g[lang]}<span aria-hidden className="text-[9px]">{g.dir === "up" ? "▲" : g.dir === "down" ? "▼" : "◆"}</span>
  </span>
);
const H2 = ({ n, children, sub }: { n: string; children: React.ReactNode; sub?: string }) => (
  <h2 className="hud mb-4"><span className="hud-n">{n}</span>{children}{sub && <span className="text-xs font-medium tracking-normal text-mute">{sub}</span>}</h2>
);
const Points = ({ list }: { list: string[] }) => (
  <ul className="mt-3 space-y-2 text-sm leading-[1.5] text-mute">
    {list.map((x) => <li key={x} className="flex gap-2.5"><span aria-hidden className="mt-[9px] size-1 shrink-0 rounded-full bg-accent" />{x}</li>)}
  </ul>
);

export default async function PatchPage() {
  const lang = await getLang();
  const t = T[lang];
  const day = (iso: string) => new Date(iso).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", { day: "numeric", month: "long", year: "numeric" });
  const skinName = (id: string, num: number) => (skinData as Record<string, { num: number; en: string; fr: string }[]>)[id]?.find((s) => s.num === num)?.[lang];
  const kinds: Kind[] = ["buff", "nerf", "adjust"];
  const label = { buff: t.buff, nerf: t.nerf, adjust: t.adjust };
  const kindPill = (k: Kind) => <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-[3px] font-cond text-[11px] font-bold uppercase leading-none tracking-[0.08em] ring-1 ${KIND[k].cls}`}><span aria-hidden className="text-[8px]">{KIND[k].sign}</span>{label[k]}</span>;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1240px] space-y-10 px-3 pb-16 pt-6 sm:px-6">
        <header className="card rise p-5 sm:p-8">
          <p className="cap text-[10px] font-bold text-label">{t.kicker}</p>
          <h1 className="mt-1 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[0.95] tracking-tight">{t.title(NOTES.patch)}</h1>
          <p className="mt-2 text-xs text-mute">{t.released(day(NOTES.date))}</p>
          <p className="mt-4 max-w-3xl text-base leading-[1.55] text-ink/90">{NOTES.summary[lang]}</p>
        </header>

        <section>
          <H2 n="01">{t.whatsNew}</H2>
          <div className="grid gap-4 md:grid-cols-2">
            {NOTES.features.map((f) => (
              <article key={f.key} className="card p-5">
                <h3 className="text-lg font-bold tracking-tight">{f[lang].title}</h3>
                <Points list={f[lang].points} />
              </article>
            ))}
          </div>
        </section>

        <section>
          <H2 n="02" sub={t.skinsSub(day(NOTES.skinsDate))}>{t.skins}</H2>
          <div className="grid gap-4 sm:grid-cols-3">
            {NOTES.skins.map((s) => (
              <Link key={s.id} href={`/build/${s.id}`} className="card group relative block overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${s.id}_${s.num}.jpg`} alt="" width={1215} height={717} loading="lazy" className="block w-full transition duration-300 group-hover:scale-[1.03]" style={{ aspectRatio: "1215 / 717", objectFit: "cover" }} />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 text-sm font-semibold">{skinName(s.id, s.num) ?? championById(s.id)?.name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <H2 n="03" sub={String(NOTES.champions.length)}>{t.champions}</H2>
          <div className="grid gap-3 md:grid-cols-2">
            {kinds.flatMap((k) => NOTES.champions.filter((c) => c.kind === k)).map((c) => {
              const champ = championById(c.id);
              return champ && (
                <Link key={c.id} href={`/build/${champ.id}`} title={t.build} className="card group flex items-start gap-3.5 p-4 transition hover:ring-white/25">
                  <Icon kind="champion" id={champ.id} alt="" size={48} className="rounded-xl ring-1 ring-white/10" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2"><span className="text-base font-bold transition-colors group-hover:text-accent">{champ.name}</span>{kindPill(c.kind)}</span>
                    <span className="mt-2 flex flex-col gap-1.5">
                      {c.changes.map((ch) => (
                        <span key={ch.k || "aa"} className="flex flex-wrap items-center gap-1.5">
                          {ch.k
                            ? <Icon kind="ability" id={`${champ.id}${ch.k}`} alt="" size={24} className="rounded-md ring-1 ring-white/15" />
                            : <span className="grid size-6 place-items-center rounded-md bg-white/[0.08] font-cond text-[10px] font-bold ring-1 ring-white/15">AA</span>}
                          <span className="mr-1 text-xs font-semibold"><span className="font-cond font-bold text-accent-hi">{ch.k || "AA"}</span> {ch.k ? abilities(champ.id, lang)["QWER".indexOf(ch.k)]?.name : t.basic}</span>
                          {ch.tags.map((g) => chip(g, lang))}
                        </span>
                      ))}
                    </span>
                    <span className="mt-2 block text-sm leading-[1.5] text-mute">{c[lang]}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <H2 n="04" sub={String(NOTES.items.length)}>{t.items}</H2>
          <div className="grid gap-3 md:grid-cols-2">
            {NOTES.items.map((it) => (
              <Link key={it.id} href={`/item/${it.id}`} className="card group flex items-start gap-3.5 p-4 transition hover:ring-white/25">
                <Icon kind="item" id={it.id} alt="" size={48} className="rounded-xl ring-1 ring-white/10" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2"><span className="text-base font-bold transition-colors group-hover:text-accent">{itemText(it.id, lang)?.name}</span>{kindPill(it.kind)}</span>
                  <span className="mt-2 flex flex-wrap gap-1">{it.tags.map((g) => chip(g, lang))}</span>
                  <span className="mt-2 block text-sm leading-[1.5] text-mute">{it[lang]}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <H2 n="05">{t.modes}</H2>
          <div className="grid gap-4 md:grid-cols-3">
            {NOTES.modes.map((m) => (
              <article key={m.key} className="card p-5">
                <h3 className="text-lg font-bold tracking-tight">{m[lang].title}</h3>
                <Points list={m[lang].points} />
              </article>
            ))}
          </div>
        </section>

        <section>
          <H2 n="06">{t.fixes}</H2>
          <div className="card p-5"><Points list={NOTES.fixes[lang]} /></div>
        </section>

        <p className="text-center text-sm text-mute">
          {t.sourceNote}{" "}
          <a href={NOTES.source.url} target="_blank" rel="noreferrer" className="font-semibold text-accent hover:text-accent-hi">{t.source} <span aria-hidden>↗</span></a>
        </p>
      </main>
    </>
  );
}
