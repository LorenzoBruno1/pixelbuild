import Link from "next/link";
import type { ReactNode } from "react";
import { LOW_SAMPLE, ROLES, type Role } from "@/lib/recommend";
import { buildSteps, firstBackPlan, lanePlan, type BackPlan, type Build, type Playstyle, type RealRole, type Step } from "@/lib/plan";
import { abilities, gankProfile, isRanged, item, profiles, rune, shard, sheet, spell } from "@/lib/dd";
import { COMMON, dict, fmt, type Lang } from "@/lib/i18n";
import { itemText } from "@/lib/items";
import { getLang } from "@/lib/lang";
import skinData from "@/data/skins.json";
import { Icon } from "./Icon";
import { SkinArt, SkinName, SkinPicker, SkinProvider } from "./SkinStage";
import { TierBadge, tierColor } from "./TierBadge";
import passiveData from "@/data/passives.json";
import type { Tier } from "@/lib/tiers";
import { Tip } from "./Tip";
import { Coins, GoldIcon } from "./GoldIcon";

const T = dict({
  lang: "en" as Lang,
  gold: (g: string) => `${g} gold`,
  goldAlt: "gold",
  free: "Free",
  item: (id: number) => `Item ${id}`,
  rune: (id: number) => `Rune ${id}`,
  spell: (id: number) => `Spell ${id}`,
  cooldown: (s: number | string) => `${s}s cooldown`,
  lowSample: "Low sample",
  win: "win",
  play: "play",
  games: (n: string) => `${n} games`,
  minute: (m: number) => `${m} min`,
  finalBuild: "Final build",
  forComp: "for this comp",
  kind: {
    ahead: "Winning lane", behind: "Losing lane", comp: "For this comp", ally: "Ally has anti-heal",
    damage: "More damage", safe: "Safer", option: "Also played",
  },
  back: {
    even: ["Even lane", "No kill, no death, or as many of each"],
    kill: ["After a kill", "More kills than deaths"],
    death: ["After a death", "More deaths than kills"],
  } as Record<"even" | "kill" | "death", readonly [string, string]>,
  firstBack: "First back",
  firstBackSub: "by kills and deaths so far",
  of: (share: string, games: string, vs?: string) => `${share} of ${games}${vs ? ` vs ${vs}` : ""}`,
  steps: "Step by step",
  stepsSub: "one card per item, in the order you finish them: buy its parts from left to right",
  buyOrder: "Buy in this order",
  toFinish: "to finish",
  ready: (m: string) => `ready ≈ ${m}`,
  start: "Start of the game",
  forItem: (name: string) => `for ${name}`,
  finished: "Item finished",
  verdict: { favoured: "Favoured", even: "Even", hard: "Hard", unknown: "–" },
  patch: (p: string) => `Patch ${p}`,
  highElo: "High elo",
  baseSkin: "Classic",
  stTier: "Tier",
  stUnranked: "Unranked · too few games",
  stRank: "Rank",
  stPick: "Pick rate",
  role: "Role",
  you: "You",
  with: "with",
  and: "and",
  versus: "versus",
  laneOpponent: "Lane opponent",
  winRate: "Win rate",
  highEloGames: "High-elo games",
  thisLane: "This lane",
  spellsSkills: "Spells and skills",
  summonerSpells: "Summoner spells",
  or: "or",
  maxOrder: "Max order",
  runes: "Runes",
  shard: ["Offense shard", "Flex shard", "Defense shard"],
  lanePlan: "Lane plan",
  noData: (c: string) => `${c}: no build data yet`,
  noDataText: (c: string) => `We're still collecting high-elo games for ${c}. The teams are live; the build will show here as soon as we have enough games.`,
}, {
  fr: {
    lang: "fr",
    gold: (g) => `${g} golds`,
    goldAlt: "or",
    free: "Gratuit",
    item: (id) => `Objet ${id}`,
    rune: (id) => `Rune ${id}`,
    spell: (id) => `Sort ${id}`,
    cooldown: (s) => `${s} s de récupération`,
    lowSample: "Peu de parties",
    win: "victoires",
    play: "joué",
    games: (n) => `${n} parties`,
    minute: (m) => `${m} min`,
    finalBuild: "Build final",
    forComp: "pour cette compo",
    kind: {
      ahead: "Lane gagnée", behind: "Lane perdue", comp: "Pour cette compo", ally: "Un allié a l'anti-heal",
      damage: "Plus de dégâts", safe: "Plus sûr", option: "Aussi joué",
    },
    back: {
      even: ["Lane égale", "Aucun kill ni mort, ou autant de chaque"],
      kill: ["Après un kill", "Plus de kills que de morts"],
      death: ["Après une mort", "Plus de morts que de kills"],
    },
    firstBack: "Premier back",
    firstBackSub: "selon tes kills et tes morts",
    of: (share, games, vs) => `${share} sur ${games}${vs ? ` contre ${vs}` : ""}`,
    steps: "Étape par étape",
    stepsSub: "une carte par objet, dans l'ordre où tu les termines : achète ses composants de gauche à droite",
    buyOrder: "Achète dans cet ordre",
    toFinish: "pour finir",
    ready: (m) => `prêt vers ${m}`,
    start: "Début de partie",
    forItem: (name) => `pour ${name}`,
    finished: "Objet terminé",
    verdict: { favoured: "Favorable", even: "Égale", hard: "Difficile", unknown: "–" },
    patch: (p) => `Patch ${p}`,
    highElo: "High elo",
    baseSkin: "Classique",
    stTier: "Niveau",
    stUnranked: "Non classé · trop peu de parties",
    stRank: "Rang",
    stPick: "Taux de pick",
    role: "Rôle",
    you: "Toi",
    with: "avec",
    and: "et",
    versus: "contre",
    laneOpponent: "Adversaire de lane",
    winRate: "Taux de victoire",
    highEloGames: "Parties high-elo",
    thisLane: "Cette lane",
    spellsSkills: "Sorts et compétences",
    summonerSpells: "Sorts d'invocateur",
    or: "ou",
    maxOrder: "Ordre de montée",
    runes: "Runes",
    shard: ["Fragment offensif", "Fragment flexible", "Fragment défensif"],
    lanePlan: "Plan de lane",
    noData: (c) => `${c} : pas encore de données de build`,
    noDataText: (c) => `On récolte encore des parties high-elo pour ${c}. Les équipes sont en direct, le build s'affichera ici dès qu'on aura assez de parties.`,
  },
});

/** The reader's language, its strings and number format. Cached per request: cheap in every icon. */
async function L() {
  const lang = await getLang();
  const f = fmt(lang);
  return { lang, t: T[lang], pct: f.pct, n: f.n, roles: COMMON[lang].roles };
}
/** "Passive" / "Active" in the reader's language. */
const kindName = (k: string, lang: Lang) => (lang === "fr" ? ({ Passive: "Passif", Active: "Actif" } as Record<string, string>)[k] ?? k : k);
const itemName = (id: number, t: (typeof T)["en"]) => itemText(id, t.lang)?.name ?? t.item(id);

export async function ItemIcon({ id, size = 32, className = "", end }: { id: number; size?: number; className?: string; /** Open the hover card leftward (icons near the right edge). */ end?: boolean }) {
  const { t, n } = await L();
  const it = item(id);
  const tx = itemText(id, t.lang);
  return (
    <Tip end={end} title={itemName(id, t)} aside={it && (it.gold > 0 ? <Coins value={n(it.gold)} /> : t.free)}
      card={<>
        {tx?.stats.length ? <span className="mt-2 block text-mute">{tx.stats.map((s) => <span key={s} className="block">{s}</span>)}</span> : null}
        {tx?.effects.map((e, i) => (
          <span key={i} className="mt-2 block">
            {e.name && <span className="font-semibold text-accent-hi">{e.name === e.kind ? kindName(e.kind, t.lang) : `${kindName(e.kind, t.lang)} · ${e.name}`}: </span>}
            {e.text}
          </span>
        ))}
        {tx && !tx.effects.length && tx.plaintext && <span className="mt-2 block">{tx.plaintext}</span>}
      </>}>
      <Link href={`/item/${id}`} tabIndex={-1} className="inline-flex">
        <Icon kind="item" id={id} alt={itemName(id, t)} size={size} className={className} tip />
      </Link>
    </Tip>
  );
}

async function RuneIcon({ id, size, className = "!rounded-full !bg-transparent" }: { id: number; size: number; className?: string }) {
  const { t } = await L();
  const r = rune(id, t.lang);
  return (
    <Tip title={r?.name ?? t.rune(id)} card={r?.desc && <span className="mt-2 block">{r.desc}</span>}>
      <Icon kind="rune" id={id} alt={r?.name ?? ""} size={size} className={className} tip />
    </Tip>
  );
}

async function SpellIcon({ id, size }: { id: number; size: number }) {
  const { t } = await L();
  const sp = spell(id, t.lang);
  return (
    <Tip end title={sp?.name ?? t.spell(id)} aside={sp?.cd ? t.cooldown(sp.cd) : undefined} card={sp?.desc && <span className="mt-2 block">{sp.desc}</span>}>
      <Icon kind="spell" id={sp?.id ?? id} alt={sp?.name ?? ""} size={size} tip />
    </Tip>
  );
}

/** The champion's kit under its name: passive, Q, W, E, R, each with its key below and a card on hover that says what it does. */
async function Kit({ championId }: { championId: string }) {
  const { lang } = await L();
  const p = (passiveData as Record<string, Record<string, { name: string; desc: string }>>)[championId]?.[lang];
  const list = [
    ...(p ? [{ k: "P", name: p.name, desc: p.desc, cd: "" }] : []),
    ...abilities(championId, lang).slice(0, 4).map((a, i) => ({ k: "QWER"[i], name: a.name, desc: a.desc, cd: a.cd })),
  ];
  if (!list.length) return null;
  return (
    <ul className="mt-3 flex gap-2">
      {list.map((a) => (
        <li key={a.k}>
          <Tip title={`${a.k} · ${a.name}`} aside={a.cd && a.cd !== "0" ? `${a.cd}s` : undefined} card={<span className="mt-2 block text-mute">{a.desc}</span>}>
            <span className="relative block cursor-help pb-2">
              <Icon kind="ability" id={`${championId}${a.k}`} alt={`${a.k}: ${a.name}`} size={44} tip className="rounded-lg ring-1 ring-white/15" />
              <span aria-hidden className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-md bg-night px-1.5 text-[11px] font-bold leading-4 text-ink ring-1 ring-white/15">{a.k}</span>
            </span>
          </Tip>
        </li>
      ))}
    </ul>
  );
}

/** A champion ability (Q, W, E or R) with its key in the corner. */
async function AbilityIcon({ championId, k, size = 34 }: { championId: string; k: string; size?: number }) {
  const { lang } = await L();
  const a = abilities(championId, lang)["QWER".indexOf(k)];
  if (!a) return <span className="cap text-base font-bold">{k}</span>;
  return (
    <Tip end title={`${k} · ${a.name}`} aside={a.cd ? `${a.cd}s` : undefined} card={<span className="mt-2 block">{a.desc}</span>}>
      <span className="relative inline-flex">
        <Icon kind="ability" id={`${championId}${k}`} alt={`${k}: ${a.name}`} size={size} tip />
        <span aria-hidden className="cap absolute -bottom-1 -right-1 bg-deep px-1 text-[11px] font-bold leading-4 text-ink ring-1 ring-line">{k}</span>
      </span>
    </Tip>
  );
}

async function LowSample({ games }: { games: number }) {
  const { t } = await L();
  return games < LOW_SAMPLE ? <span className="ml-1.5 rounded-full bg-enemy/15 px-1.5 py-0.5 text-[10px] font-bold text-enemy">{t.lowSample}</span> : null;
}

function Panel({ title, n: num, children }: { title: string; n: string; children: ReactNode }) {
  return (
    <section className="card rise p-5" style={{ "--i": 1 } as React.CSSProperties}>
      <h3 className="hud mb-3.5"><span className="hud-n">{num}</span>{title}</h3>
      {children}
    </section>
  );
}

/** The five rune trees, in the colours the game gives them. */
const TREE: Record<number, string> = { 8000: "#d9b86c", 8100: "#f0566a", 8200: "#a3a8ff", 8300: "#4fd0dc", 8400: "#8fdb84" };
const treeColor = (id: number) => TREE[id] ?? "var(--color-label)";

/** A rune tree as a long tinted capsule: its name, then its runes spread along a thin line. */
async function Tree({ id, label, children, className = "" }: { id?: number; /** For a capsule that is not a rune tree (the shards). */ label?: string; children: ReactNode; className?: string }) {
  const { lang } = await L();
  const c = id === undefined ? "#9aa0bd" : treeColor(id);
  return (
    <div className={`flex shrink-0 items-center gap-3 rounded-2xl px-3 py-1.5 ${className}`} style={{ background: `linear-gradient(120deg, color-mix(in oklab, ${c} 20%, transparent), color-mix(in oklab, ${c} 4%, transparent))`, boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${c} 38%, transparent)` }}>
      {(label ?? id) !== undefined && <p className="cap shrink-0 text-[10px] font-bold" style={{ color: c }}>{label ?? rune(id!, lang)?.name}</p>}
      <div className="relative flex min-h-[48px] flex-1 items-center justify-between gap-2">
        <span aria-hidden className="absolute inset-x-4 top-1/2 h-px" style={{ background: `color-mix(in oklab, ${c} 55%, transparent)` }} />
        {children}
      </div>
    </div>
  );
}

/** Same items counted once: [id, how many]. */
const stack = (ids: number[]) => [...ids.reduce((m, id) => m.set(id, (m.get(id) ?? 0) + 1), new Map<number, number>())];
/** Data Dragon versions run 10 behind the public patch name (16.23 is patch 26.23). */
const patchName = (v: string) => v.replace(/^(\d+)/, (m) => String(Number(m) + 10));

/** Text colour per kind of swap; the names are in T.kind. */
const KIND = {
  ahead: "text-ally", behind: "text-enemy", comp: "text-accent", ally: "text-label", damage: "text-accent", safe: "text-label", option: "text-label",
} as const;

async function Note({ id, title, tone, text }: { id?: number; title: string; tone: string; text: string }) {
  const { t } = await L();
  return (
    <span className="mt-1 flex min-w-0 items-center gap-2 text-xs leading-tight">
      {id !== undefined && <ItemIcon id={id} size={24} />}
      <span className="min-w-0">
        <span className="block"><span className={`font-bold ${tone}`}>{title}</span>{id !== undefined && <span className="font-semibold"> → {itemName(id, t)}</span>}</span>
        <span className="block text-[11px] text-mute">{text}</span>
      </span>
    </span>
  );
}

const Gold = async ({ g }: { g: number }) => {
  const { n, t } = await L();
  return (
  <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent/10 py-0.5 pl-2 pr-2 font-display text-xs font-bold text-accent ring-1 ring-accent/25">
    <GoldIcon size={13} /><span className="sr-only">{t.goldAlt}</span>{n(g)}
  </span>
  );
};
const minute = (x: number) => `${Math.max(1, Math.round(x))} min`;
const Count = ({ k }: { k: number }) => (k > 1 ? <span aria-hidden className="absolute -bottom-1 -right-1 rounded-md bg-deep px-1 text-[10px] font-bold leading-4 ring-1 ring-white/20">{k}</span> : null);

/** The whole build at a glance, on a lit rail, in the order the items get finished. */
async function FinalBuild({ steps }: { steps: Step[] }) {
  const { t } = await L();
  return (
    <section className="card rise p-5" style={{ "--i": 1 } as React.CSSProperties}>
      <h3 className="hud"><span className="hud-n">01</span>{t.finalBuild}</h3>
      <ol className="rail stagger mt-3.5 grid grid-cols-3 gap-y-5 sm:grid-cols-6">
        {steps.filter((x) => x.slot).map((x, i) => (
          <li key={x.item} className="lift flex flex-col items-center gap-1.5 px-1 text-center">
            <span className="font-display text-xs font-bold text-label">≈ {minute(x.at)}</span>
            <span className="relative">
              <span className={`slot ${x.slot!.adapted ? "!bg-accent shadow-[0_0_26px_-4px_var(--color-accent)]" : ""}`}><ItemIcon id={x.item} size={54} end={i >= 4} /></span>
              <span aria-hidden className="btn-grad absolute -left-2 -top-2 grid size-[22px] place-items-center rounded-full font-display text-[11px] font-bold">{i + 1}</span>
            </span>
            <span className="text-xs font-semibold leading-tight">{itemName(x.item, t)}</span>
            {x.slot!.adapted && <span className="text-[11px] font-semibold text-accent">{t.forComp}</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Small marks for the three first-back states: a shield (even), crossed swords (kill), a cartoon skull (death). */
const MARK = {
  even: <><path d="M12 2.5 20 5.5v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" fill="currentColor" fillOpacity=".25" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8.5 11.5h7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></>,
  kill: <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 3.5 15 14.5M12.5 17.5l5-5M17 17l3.5 3.5M20 3.5 9 14.5M6.5 12.5l5 5M7 17l-3.5 3.5" /></g>,
  death: <><path d="M12 2.5c-5 0-8.5 3.4-8.5 8 0 2.8 1.300 4.900 3.5 6.300V19a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2.2c2.2-1.4 3.5-3.5 3.5-6.300 0-4.6-3.5-8-8.5-8z" fill="currentColor" /><circle cx="8.6" cy="11" r="2.2" fill="#12131f" /><circle cx="15.4" cy="11" r="2.2" fill="#12131f" /><path d="m12 13.6-1.2 2.2h2.4z" fill="#12131f" /><path d="M10 18.2V21M12 18.2V21M14 18.2V21" stroke="#12131f" strokeWidth="1" /></>,
} as const;

/** Colour per first-back state; the names are in T.back. */
const BACK = {
  even: ["var(--color-label)", "text-label"],
  kill: ["var(--color-ally)", "text-ally"],
  death: ["var(--color-enemy)", "text-enemy"],
} as const;

/** The first back, three ways: what players buy when even, ahead in kills, or behind. */
async function FirstBack({ plans }: { plans: BackPlan[] }) {
  if (!plans.length) return null;
  const { t, pct, n } = await L();
  return (
    <section className="card rise px-5 py-4" style={{ "--i": 2 } as React.CSSProperties}>
      <h3 className="hud"><span className="hud-n">05</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/dd/ui/recall.png" alt="" width={24} height={24} className="size-6 rounded-lg ring-1 ring-white/20" />{t.firstBack} <span className="font-sans text-xs font-normal text-mute max-sm:hidden">≈ {minute(plans[0].minute)} · {t.firstBackSub}</span></h3>
      <ul className="stagger mt-3 grid gap-2.5 md:grid-cols-3">
        {plans.map((p) => {
          const [title, sub] = t.back[p.state];
          const [color, tone] = BACK[p.state];
          const gold = p.items.reduce((sum, id) => sum + (item(id)?.gold ?? 0), 0);
          return (
            <li key={p.state} title={sub} className="lift pop rounded-2xl bg-white/[0.04] px-3 py-2.5 ring-1 ring-white/10 hover:bg-white/[0.08]"
              style={{ boxShadow: `inset 0 2px 0 ${color}, 0 14px 30px -24px ${color}` }}>
              <p className="flex items-center justify-between gap-2">
                <span className={`inline-flex items-center gap-1.5 font-display text-sm font-bold ${tone}`}>
                  <svg aria-hidden viewBox="0 0 24 24" fill="none" className="size-[18px] drop-shadow-[0_0_6px_currentColor]">{MARK[p.state]}</svg>{title}
                </span>
                <span className="text-[10px] text-mute">{t.of(pct(p.share, 0), n(p.games), p.vs)}</span>
              </p>
              <p className="mt-1.5 flex items-center gap-2">
                {stack(p.items).map(([id, k]) => <span key={id} className="relative inline-flex shrink-0"><ItemIcon id={id} size={30} /><Count k={k} /></span>)}
                <span className="min-w-0 truncate text-[13px] font-semibold">{stack(p.items).map(([id, k]) => `${k > 1 ? `${k}× ` : ""}${itemName(id, t)}`).join(" + ")}</span>
                <Gold g={gold} />
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The purchases grouped by finished item: one card per item, in the order they get finished, its parts left to right. */
async function Steps({ build, steps }: { build: Build; steps: Step[] }) {
  const { t, pct } = await L();
  // Each part goes to the item it builds into; a part with no target joins the next finished item.
  const cards: { done: Step; parts: Step[] }[] = [];
  const parts = new Map<number, Step[]>();
  let loose: Step[] = [];
  for (const x of steps) {
    if (x.slot) {
      cards.push({ done: x, parts: [...loose, ...(parts.get(x.item) ?? [])] });
      loose = [];
    } else if (x.into !== undefined) parts.set(x.into, [...(parts.get(x.into) ?? []), x]);
    else loose.push(x);
  }
  const num = "grid size-6 shrink-0 place-items-center rounded-full font-cond text-xs font-bold";
  return (
    <section className="card rise p-5" style={{ "--i": 3 } as React.CSSProperties}>
      <h3 className="hud"><span className="hud-n">06</span>{t.steps}</h3>
      <p className="mt-1 text-sm text-mute">{t.stepsSub}</p>
      {build.starter && (
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/[0.03] px-4 py-3 ring-1 ring-white/10">
          <span className={`${num} bg-white/[0.08] text-mute`}>0</span>
          <span className="text-[15px] font-semibold">{t.start}</span>
          <span className="flex gap-2">{stack(build.starter.items).map(([id, k]) => <span key={id} className="relative inline-flex"><ItemIcon id={id} size={32} /><Count k={k} /></span>)}</span>
          <span className="ml-auto text-xs text-mute">{pct(build.starter.share, 0)} {t.play}</span>
        </div>
      )}
      <ol className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ done, parts: ps }, i) => {
          const s = done.slot!;
          return (
            <li key={`${done.item}-${i}`} className={`flex flex-col rounded-xl p-4 ring-1 ${s.adapted ? "bg-accent/[0.05] ring-accent/30" : "bg-white/[0.03] ring-white/10"}`}>
              <div className="flex items-center gap-3">
                <span className={`${num} bg-ally/20 text-ally`}>{i + 1}</span>
                <ItemIcon id={done.item} size={44} end={i % 3 === 2} className={s.adapted ? "ring-2 ring-accent" : ""} />
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-[15px] font-semibold">{itemName(done.item, t)}</span>
                  <span className="block text-xs text-mute">{t.ready(minute(done.at))}</span>
                </span>
              </div>
              {ps.length > 0 && (
                <div className="mt-4">
                  <p className="text-[11px] text-mute">{t.buyOrder}</p>
                  <ol className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-2">
                    {ps.map((x, k) => (
                      <li key={`${x.item}-${k}`} className="flex items-center gap-1.5">
                        {k > 0 && <span aria-hidden className="text-xs text-mute/60">+</span>}
                        <span className="flex flex-col items-center gap-0.5">
                          <ItemIcon id={x.item} size={30} />
                          <Coins value={x.gold} size={9} className="text-[10px] text-mute" />
                        </span>
                      </li>
                    ))}
                    <li className="flex items-center gap-1.5">
                      <span aria-hidden className="text-xs text-mute/60">+</span>
                      <span className="flex flex-col items-center gap-0.5">
                        <span className="flex h-[30px] items-center gap-1 rounded-md bg-white/[0.05] px-2 text-[11px] font-semibold tabular-nums ring-1 ring-white/10">
                          <GoldIcon size={11} />{done.gold}
                        </span>
                        <span className="text-[10px] text-mute">{t.toFinish}</span>
                      </span>
                    </li>
                  </ol>
                </div>
              )}
              {(s.adapted || s.swaps.length > 0) && (
                <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                  {s.adapted && <Note title={t.kind.comp} tone="text-accent" text={s.adapted} />}
                  {s.swaps.map((w) => <Note key={w.kind} id={w.item} title={t.kind[w.kind]} tone={KIND[w.kind]} text={w.text} />)}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** The jungler card fills what is left of the last row of three. */
const SPAN = ["xl:col-span-3", "xl:col-span-2", "xl:col-span-1"];
/** Marks for tips that are not about one champion: a wave, a rising curve. */
const TIP_MARK: Partial<Record<keyof typeof TIP, ReactNode>> = {
  wave: <path d="M2 8c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2.5 5-2M2 15c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2.5 5-2" />,
  win: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
};
const TIP = { wave: "var(--color-label)", danger: "var(--color-enemy)", team: "var(--color-ally)", jungle: "var(--color-accent)", win: "#a78bfa" } as const;

/** Colour per lane verdict; the words are in T.verdict. */
const VERDICT_TONE = { favoured: "text-ally", even: "text-ink", hard: "text-enemy", unknown: "text-mute" } as const;

type Face = { id: string; name: string };
const Chip = ({ c, pre }: { c: Face; pre: string }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 py-0.5 pl-0.5 pr-2.5 text-xs font-semibold text-ink ring-1 ring-white/15 backdrop-blur">
    <Icon kind="champion" id={c.id} alt="" size={22} className="rounded-full" />{pre} {c.name}
  </span>
);

/** One headline number of the banner's stat strip. */
function Stat({ label, value, tone = "text-ink", bar }: { label: string; value: string; tone?: string; bar?: number }) {
  return (
    <div className="px-4 py-2 sm:px-6">
      <dt className="cap text-[10px] font-bold text-mute">{label}</dt>
      <dd className={`glow-text font-display text-xl font-bold leading-tight tracking-tight sm:text-2xl ${tone}`}>{value}</dd>
      {bar !== undefined && <span aria-hidden className="mt-1 block h-1 max-w-28 overflow-hidden rounded-full bg-white/10"><span className="btn-grad grow-x block h-full rounded-full" style={{ width: `${Math.round(100 * Math.min(1, Math.max(0.04, bar)))}%` }} /></span>}
    </div>
  );
}

/** One headline number with a thin bar under it. `mid`: the bar grows from the middle (50 %) to the right in blue or to the left in red. */
function Meter({ label, value, fill, color, tone = "text-ink", mid }: { label: string; value: string; fill: number; color: string; tone?: string; mid?: boolean }) {
  const f = Math.max(-1, Math.min(1, fill));
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <dt className="cap text-[10px] font-bold text-mute">{label}</dt>
        <dd className={`font-display text-xl font-bold leading-none tracking-tight tabular-nums ${tone}`}>{value}</dd>
      </div>
      <span aria-hidden className="relative mt-1.5 block h-1 overflow-hidden rounded-full bg-white/[0.09]">
        {mid
          ? <span className="absolute inset-y-0 rounded-full" style={{ background: color, left: f >= 0 ? "50%" : `${50 + f * 50}%`, width: `${Math.max(2, Math.abs(f) * 50)}%` }} />
          : <span className="absolute inset-y-0 left-0 rounded-full" style={{ background: color, width: `${Math.max(3, f * 100)}%` }} />}
        {mid && <span className="absolute inset-y-0 left-1/2 w-px bg-white/60" />}
      </span>
    </div>
  );
}

/** Where the champion stands in its role's tier list. */
export type Standing = { tier: Tier; rank: number; of: number; pr: number; prMax: number; gMax: number };

/** The face-off: both splash arts fading into a beam of light, names over them, then the stats on glass. */
async function Hero({ me, mate, foe, foe2, role, patch, data, style, roles, roleHref, fullArt, standing }: {
  standing?: Standing; me: Face; mate?: Face; foe?: Face; foe2?: Face; role: Role; patch: string; data: RealRole; style: Playstyle; roles: Role[]; roleHref: (r: Role) => string; fullArt?: boolean;
}) {
  const { t, pct, n, lang, roles: ROLE_NAME } = await L();
  const name = "font-display text-[clamp(1.6rem,4.4vw,3.25rem)] font-bold leading-[0.95] tracking-tight [text-shadow:0_4px_30px_rgb(0_0_0/0.8)]";
  // Champion page, no lane opponent: the whole splash art, uncropped, beside the name and the numbers.
  if (fullArt && !foe) {
    return (
      <section className="card rise relative isolate overflow-hidden">
        <SkinProvider id={me.id} base={t.baseSkin}
          skins={((skinData as Record<string, { num: number; en: string; fr: string }[]>)[me.id] ?? []).map((k) => ({ num: k.num, name: k[lang] }))}>
        <div className="grid items-stretch lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,58%)]">
          <div className="relative lg:order-last">
            <SkinArt name={me.name} />
            <nav aria-label={t.role} className="absolute right-4 top-4 flex flex-wrap gap-1 rounded-full bg-black/55 p-1 ring-1 ring-white/15 backdrop-blur">
              {ROLES.filter((r) => roles.includes(r)).map((r) => (
                <Link key={r} href={roleHref(r)} scroll={false} aria-current={r === role ? "true" : undefined}
                  className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-bold ${r === role ? "btn-grad" : "text-mute hover:text-ink"}`}>
                  {ROLE_NAME[r]}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex min-w-0 flex-col justify-between gap-5 p-5 sm:p-6 lg:pl-16 lg:pr-0">
            <p className="flex flex-wrap gap-1.5 text-xs">
              <span className="rounded-full bg-black/50 px-2.5 py-1 font-semibold text-ink ring-1 ring-white/15">{t.patch(patchName(patch))}</span>
              <span className="rounded-full bg-black/50 px-2.5 py-1 text-mute ring-1 ring-white/15">{t.highElo}</span>
              <LowSample games={data.games} />
            </p>
            <div className="min-w-0">
              <p className="cap text-[10px] font-bold text-label">{ROLE_NAME[role]}</p>
              <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[0.95] tracking-tight">{me.name}</h2>
              <SkinName label="Skin" />
              <Kit championId={me.id} />
              {mate && <p className="mt-2"><Chip c={mate} pre={t.with} /></p>}
            </div>
            {/* The headline numbers, straight on the banner (no box): the tier and rank in the tier's colour, then win rate, pick rate and games as bars. */}
            <dl className="w-full max-w-[20rem] space-y-3.5 border-l-2 pl-4" style={{ borderColor: standing ? tierColor(standing.tier) : "rgb(255 255 255 / 0.15)" }}>
              {standing ? (
                <div className="flex items-center gap-3">
                  <TierBadge tier={standing.tier} size={46} />
                  <div className="min-w-0">
                    <dt className="cap text-[10px] font-bold text-mute">{t.stRank} · {ROLE_NAME[role]}</dt>
                    <dd className="font-display text-2xl font-bold leading-none tracking-tight tabular-nums" style={{ color: standing.tier === "D" ? "#d0525f" : tierColor(standing.tier) }}>
                      {standing.rank}<span className="ml-1 text-base font-semibold text-mute">/ {standing.of}</span>
                    </dd>
                  </div>
                </div>
              ) : <p className="text-xs font-semibold text-mute">{t.stUnranked}</p>}
              <Meter mid label={t.winRate} value={pct(data.winRate)} tone={data.winRate >= 0.5 ? "text-ally" : "text-enemy"}
                color={data.winRate >= 0.5 ? "#86b9e8" : "#e8877c"} fill={(data.winRate - 0.5) / 0.08} />
              {standing && <Meter label={t.stPick} value={pct(standing.pr)} color="var(--color-accent)" fill={standing.pr / standing.prMax} />}
              <Meter label={t.highEloGames} value={n(data.games)} color="rgb(255 255 255 / 0.45)" fill={standing ? data.games / standing.gMax : 0} />
            </dl>
          </div>
          <SkinPicker label="Skins" />
        </div>
        </SkinProvider>
      </section>
    );
  }
  return (
    <section className="card rise relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/dd/splash/${me.id}.webp`} alt="" className={`hero-l absolute inset-y-0 left-0 h-full object-cover object-[50%_20%] ${foe ? "w-[64%]" : "w-full"}`} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {foe && <img src={`/dd/splash/${foe.id}.webp`} alt="" className="hero-r absolute inset-y-0 right-0 h-full w-[64%] object-cover object-[50%_20%]" />}
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-ally/30 to-transparent mix-blend-screen" />
        {foe && <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-enemy/30 to-transparent mix-blend-screen" />}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b14] via-[#0a0b14]/45 to-[#0a0b14]/10" />
        {foe && <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/70 to-transparent shadow-[0_0_30px_3px_rgb(140_120_255/0.9)]" />}
      </div>

      <div className="flex flex-wrap items-start justify-between gap-2 p-4 sm:p-5">
        <p className="flex flex-wrap gap-1.5 text-xs">
          <span className="rounded-full bg-black/50 px-2.5 py-1 font-semibold text-ink ring-1 ring-white/15 backdrop-blur">{t.patch(patchName(patch))}</span>
          <span className="rounded-full bg-black/50 px-2.5 py-1 text-mute ring-1 ring-white/15 backdrop-blur">{t.highElo}</span>
          <LowSample games={data.games} />
        </p>
        <nav aria-label={t.role} className="flex flex-wrap gap-1 rounded-full bg-black/55 p-1 ring-1 ring-white/15 backdrop-blur">
          {ROLES.filter((r) => roles.includes(r)).map((r) => (
            <Link key={r} href={roleHref(r)} scroll={false} aria-current={r === role ? "true" : undefined}
              className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-bold ${r === role ? "btn-grad" : "text-mute hover:text-ink"}`}>
              {ROLE_NAME[r]}
            </Link>
          ))}
        </nav>
      </div>

      <div className={`grid items-end gap-3 px-4 pb-4 pt-2 sm:px-6 sm:pt-3 ${foe ? "grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]" : ""}`}>
        <div className="min-w-0">
          <p className="cap text-[10px] font-bold text-label">{t.you} · {ROLE_NAME[role]}</p>
          <h2 className={name}>{me.name}</h2>
          {mate && <p className="mt-2"><Chip c={mate} pre={t.with} /></p>}
        </div>
        {foe && <span aria-label={t.versus} className="grad-text self-center px-[0.18em] font-display text-4xl font-bold italic leading-none sm:text-6xl [filter:drop-shadow(0_0_18px_rgb(110_120_255/0.8))]">VS</span>}
        {foe && (
          <div className="min-w-0 text-right">
            <p className="cap text-[10px] font-bold text-enemy">{t.laneOpponent}</p>
            <p className={name}>{foe.name}</p>
            {foe2 && <p className="mt-2"><Chip c={foe2} pre={t.and} /></p>}
          </div>
        )}
      </div>

      <dl className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <Stat label={t.winRate} value={pct(data.winRate)} tone={data.winRate >= 0.5 ? "text-ally" : "text-enemy"} bar={(data.winRate - 0.4) / 0.2} />
        <Stat label={t.highEloGames} value={n(data.games)} />
        <Stat label={t.thisLane} value={t.verdict[style.verdict]} tone={VERDICT_TONE[style.verdict]} />
      </dl>
    </section>
  );
}

function maxOrder(order: string) {
  const at: Record<string, number> = {};
  const count: Record<string, number> = { Q: 0, W: 0, E: 0 };
  [...order].forEach((c, i) => { if (c in count && ++count[c] === 5) at[c] = i; });
  return ["Q", "W", "E"].sort((a, b) => (at[a] ?? 99) - (at[b] ?? 99));
}


export async function BuildView({
  championId, championName, patch, role, data, roles, roleHref, build, style, fullArt, standing,
}: {
  standing?: Standing;
  /** Data Dragon id, e.g. "Kaisa": used for the ability icons. */
  championId: string;
  championName: string;
  patch: string;
  role: Role;
  data: RealRole;
  roles: Role[];
  roleHref: (r: Role) => string;
  build: Build;
  style: Playstyle;
  /** Champion page: show the whole splash art in the banner while no lane opponent is set. */
  fullArt?: boolean;
}) {
  // Your direct lane opponent (same role), and in bot lane the other one beside them.
  const laners = style.foes.filter((f) => f.where === "lane");
  const foe = laners.find((f) => f.role === role) ?? laners[0];
  const foe2 = laners.find((f) => f !== foe);
  const { lang, t, pct, n } = await L();
  const steps = buildSteps(build, data, (id) => item(id)?.gold ?? 0);
  const jungler = style.foes.find((f) => f.where === "jungle");
  const plan = lanePlan({ me: { id: championId, name: championName }, role, mate: style.mate, laners: laners.map((f) => f.champ),
    jungler: jungler && { ...jungler.champ, keystone: jungler.keystone }, kit: (id) => sheet(id, lang), profiles, ranged: isRanged, partnerLine: style.partner,
    ganks: gankProfile, runeName: (id) => rune(id, lang)?.name, lang });
  return (
    <div className="space-y-5">
      <Hero me={{ id: championId, name: championName }} mate={style.mate} foe={foe?.champ} foe2={foe2?.champ}
        role={role} patch={patch} data={data} style={style} roles={roles} roleHref={roleHref} fullArt={fullArt} standing={standing} />

      {/* One wide column in horizontal bands: no side column scrolling at its own pace. */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <FinalBuild steps={steps} />

        <Panel title={t.spellsSkills} n="02">
          <div className="grid grid-cols-2 gap-3">
            {data.spells.slice(0, 1).map((o, i) => (
              <div key={i} className="min-w-0">
                <p className="cap mb-2 text-[10px] font-bold text-mute">{t.summonerSpells}</p>
                <span className="flex gap-1.5">{o.spells.map((s) => <SpellIcon key={s} id={s} size={34} />)}</span>
                <p className="mt-2 truncate text-sm font-semibold">{o.spells.map((s) => spell(s, lang)?.name).join(" + ")}</p>
                <p className="text-[11px] text-mute">{pct(o.winRate)} {t.win} · {pct(o.share, 0)} {t.play}</p>
                {data.spells.slice(1, 2).map((alt, j) => (
                  <p key={j} className="mt-1.5 truncate text-[11px] text-mute">{t.or} {alt.spells.map((s) => spell(s, lang)?.name).join(" + ")} · {pct(alt.share, 0)}</p>
                ))}
              </div>
            ))}
            {data.skillOrder.slice(0, 1).map((o, i) => (
              <div key={i} className="min-w-0 border-l border-white/10 pl-3">
                <p className="cap mb-2 text-[10px] font-bold text-mute">{t.maxOrder}</p>
                <span className="flex items-center gap-1">
                  {maxOrder(o.order).map((k, j) => (
                    <span key={k} className="flex items-center gap-1">
                      {j > 0 && <span aria-hidden className="text-label">›</span>}
                      <AbilityIcon championId={championId} k={k} size={28} />
                    </span>
                  ))}
                </span>
                <p className="mt-2 text-sm font-semibold">{maxOrder(o.order).join(" › ")}</p>
                <p className="text-[11px] text-mute">{pct(o.winRate)} {t.win} · {pct(o.share, 0)} {t.play}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Runes: one strip across the full width, same header as every other card */}
      <section className="card rise p-5" style={{ "--i": 1 } as React.CSSProperties}>
        <h3 className="hud mb-3.5">
          <span className="hud-n">03</span>{t.runes}
          {data.runes.slice(0, 1).map((o, i) => (
            <span key={i} className="font-sans text-xs font-normal text-mute">
              <span className={`glow-text font-display text-base font-bold ${o.winRate >= 0.5 ? "text-ally" : "text-enemy"}`}>{pct(o.winRate)}</span> {t.win} · {pct(o.share, 0)} {t.play} · {t.games(n(o.games))}
            </span>
          ))}
        </h3>
        <div className="flex flex-wrap items-stretch gap-3">
          {data.runes.slice(0, 1).map((o, i) => (
            <div key={i} className="flex w-full flex-wrap items-stretch gap-2.5 xl:w-auto xl:flex-1">
              <Tree id={o.primary} className="flex-[2]">
                <span className="relative grid size-[44px] shrink-0 place-items-center rounded-full bg-[#1c1b24]" style={{ boxShadow: `0 0 0 2px ${treeColor(o.primary)}, 0 0 22px -2px ${treeColor(o.primary)}` }}><RuneIcon id={o.keystone} size={38} /></span>
                {o.perks.map((p) => <RuneIcon key={p} id={p} size={27} />)}
              </Tree>
              <Tree id={o.secondary} className="flex-1">
                {o.perks2.map((p) => <RuneIcon key={p} id={p} size={27} />)}
              </Tree>
              <Tree>
                {o.shards.map((sh, j) => (
                  <Tip key={j} title={shard(sh, lang)} aside={t.shard[j]}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/dd/shard/${sh}.png`} alt={shard(sh, lang)} width={22} height={22} className="size-[22px] rounded-full bg-[#15161f] ring-1 ring-white/20" />
                  </Tip>
                ))}
              </Tree>
            </div>
          ))}
          {data.runes.slice(1, 2).map((o, i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-2xl bg-white/[0.03] px-3 py-2 ring-1 ring-white/10 max-xl:w-full">
              <span className="cap text-[9px] font-bold text-mute">{t.or}</span>
              <RuneIcon id={o.keystone} size={30} />
              <span className="leading-tight">
                <span className="block text-xs font-semibold">{rune(o.keystone, lang)?.name} <span className="font-normal" style={{ color: treeColor(o.secondary) }}>· {rune(o.secondary, lang)?.name}</span></span>
                <span className="block text-[11px] text-mute">{pct(o.winRate)} {t.win} · {pct(o.share, 0)} {t.play}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {plan.length > 0 && (
        <section className="card rise p-5" style={{ "--i": 2 } as React.CSSProperties}>
          <h3 className="hud"><span className="hud-n">04</span>{t.lanePlan}</h3>
          <ul className="stagger mt-3.5 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {plan.map((t) => (
              <li key={t.label} className={`pop rounded-2xl bg-white/[0.04] px-3.5 py-3 ring-1 ring-white/10 hover:bg-white/[0.08] ${t.stats ? `sm:col-span-2 ${SPAN[(plan.length - 1) % 3]}` : ""}`} style={{ boxShadow: `inset 0 2px 0 ${TIP[t.kind]}` }}>
                <p className="cap flex h-[26px] items-center gap-2 text-[10px] font-bold" style={{ color: TIP[t.kind] }}>
                  {t.champ ? (
                    <Icon kind="champion" id={t.champ} alt="" size={26} className="!rounded-full ring-1 ring-white/20" />
                  ) : (
                    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-[22px] drop-shadow-[0_0_6px_currentColor]">{TIP_MARK[t.kind]}</svg>
                  )}
                  {t.label}
                </p>
                <p className="mt-1 font-display text-base font-bold leading-tight">{t.title}</p>
                {t.stats && (
                  <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    {t.stats.map(([v, l]) => (
                      <div key={l}><dd className="font-display text-xl font-bold leading-none" style={{ color: TIP[t.kind] }}>{v}</dd><dt className="mt-0.5 text-[10px] text-mute">{l}</dt></div>
                    ))}
                  </dl>
                )}
                <p className="mt-1.5 text-xs leading-snug text-mute">{t.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <FirstBack plans={firstBackPlan(data.firstBack, foe && { name: foe.champ.name, firstBack: foe.firstBack })} />
      <Steps build={build} steps={steps} />
    </div>
  );
}

export async function NoBuildData({ championName, children }: { championName: string; children?: ReactNode }) {
  const { t } = await L();
  return (
    <div className="card space-y-5 px-5 py-8">
      <h2 className="text-2xl font-extrabold tracking-tight">{t.noData(championName)}</h2>
      <p className="mt-2 max-w-prose text-mute">{t.noDataText(championName)}</p>
      {children}
    </div>
  );
}
