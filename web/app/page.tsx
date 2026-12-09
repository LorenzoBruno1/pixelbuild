import Link from "next/link";
import { TierBadge } from "@/components/TierBadge";
import { Logo, Mark } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { SearchForm } from "@/components/SearchForm";
import { PatchChampions } from "@/components/home/PatchChampions";
import { HomeTierList, type HomeTierRow } from "@/components/home/HomeTierList";
import { ProBuilds, ProChamps, type ProGame } from "@/components/home/ProHome";
import { Bracket, Champion, type Esports } from "@/components/home/Esport";
import esports from "@/data/esports.json";
import probuilds from "@/data/probuilds.json";
import patchNotes from "@/data/patch-notes.json";
import { abilities, allChampions, championById, loadBuild } from "@/lib/dd";
import { itemText } from "@/lib/items";
import { recommend } from "@/lib/recommend";
import { TIER_ROLES, TIERS, tierlist } from "@/lib/tierlist";
import { COMMON, dict, fmt, type Lang } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { AccountLink } from "@/components/AccountLink";
import { HomeHeader } from "@/components/HomeHeader";
import { NavPill } from "@/components/NavPill";
import { LangSwitch } from "@/components/LangSwitch";

const T = dict(
  {
    patchLabel: "Patch", gamesLabel: "high-elo games analysed",
    title: <>The perfect <span className="text-accent">build</span> for every situation</>,
    hint: "Type your Riot ID during champ select, or search a champion.",
    lead: "Type your Riot ID in champ select or on the loading screen. We read both teams and build for this exact game.",
    shop: "Shop",
    tierList: "Tier list", patch: (p: string) => `Patch ${p}`, fullTierList: "Detailed tier list",
    tierNote: (games: string) => `ranked inside each role from ${games} high-elo games`,
    allRoles: "All", colChampion: "Champion", colTier: "Tier", colPick: "Pick rate", colGames: "Games",
    patchTitle: "Patch changes", buffs: "Buffs", basic: "Basic attack", nerfs: "Nerfs", adjusted: "Adjusted", items: "Items",
    released: (d: string) => `Released ${d}`, source: "Official patch notes",
    counters: "Lane counters", countersSub: "Who beats who", beats: "beats",
    countersCaption: "Best lane counter picks of the patch, two per role",
    live: "Live game", liveSub: "Example", yourTeam: "Your team", enemyTeam: "Enemy team", you: "You",
    core: "Core build", rush: "Rush", adapt: "Adapt", matchup: "Matchup",
    liveNote: "Real numbers for Kayn jungle into this comp. Your own game gets the same, the moment you search.",
    champions: "Champions", builds: (n: number) => `${n} builds`, buildVsComp: "Build vs a comp",
  },
  {
    fr: {
      patchLabel: "Patch", gamesLabel: "parties high-elo analysées",
      title: <>Le <span className="text-accent">build</span> parfait pour chaque situation</>,
      hint: "Entre ton Riot ID pendant la sélection des champions, ou cherche un champion.",
      lead: "Entre ton Riot ID pendant la sélection des champions ou l'écran de chargement. On lit les deux équipes et on construit le build de cette partie.",
      shop: "Boutique",
      tierList: "Tier list", patch: (p: string) => `Patch ${p}`, fullTierList: "Tier list détaillée",
      tierNote: (games: string) => `classement par rôle sur ${games} parties high-elo`,
      allRoles: "Tous", colChampion: "Champion", colTier: "Tier", colPick: "Pick rate", colGames: "Parties",
      patchTitle: "Changements du patch", buffs: "Buffs", basic: "Attaque de base", nerfs: "Nerfs", adjusted: "Ajustés", items: "Objets",
      released: (d: string) => `Sorti le ${d}`, source: "Notes de patch officielles",
      counters: "Counters de lane", countersSub: "Qui bat qui", beats: "bat",
      countersCaption: "Meilleurs counter picks de lane du patch, deux par rôle",
      live: "Partie en cours", liveSub: "Exemple", yourTeam: "Ton équipe", enemyTeam: "Équipe adverse", you: "Toi",
      core: "Build de base", rush: "Rush", adapt: "Adapter", matchup: "Matchup",
      liveNote: "Vrais chiffres pour Kayn jungle contre cette compo. Ta partie reçoit la même chose dès que tu la cherches.",
      champions: "Champions", builds: (n: number) => `${n} builds`, buildVsComp: "Build contre une compo",
    },
  },
);

type Txt = (typeof T)["en"];

/** Section header as a broadcast lower third: an accent label block, a muted context block, a hairline. */
/** `end`: the title sits at the right end of the row, the line runs before it. */
const ESPORTS = esports as unknown as Esports;
const PRO_GAMES = (probuilds as unknown as { games: ProGame[] }).games;

function Bar({ label, sub, href, cta, id, end }: { label: string; sub?: string; href?: string; cta?: string; id?: string; end?: boolean }) {
  return (
    <div id={id} className="flex scroll-mt-6 items-center gap-3" style={end ? { flexDirection: "row-reverse" } : undefined}>
      <h2 className="flex items-baseline gap-2.5 font-cond text-base font-bold uppercase tracking-[0.08em]">
        <span aria-hidden className="size-1.5 -translate-y-0.5 self-center rounded-full bg-accent" />
        <span className="text-ink">{label}</span>
        {sub && <span className="text-sm text-mute">{sub}</span>}
      </h2>
      <span aria-hidden className="h-px flex-1 bg-line" />
      {href && (
        <Link href={href} className="font-cond text-sm font-bold uppercase tracking-[0.08em] text-mute transition-colors hover:text-ink">
          {cta} <span aria-hidden>→</span>
        </Link>
      )}
    </div>
  );
}

/** Riot names patches by year (26.23) while Data Dragon keeps the old numbering (16.23): show the official one. */
const officialPatch = (dd: string) => dd.replace(/^(\d+)\./, (_, m) => `${Number(m) + 10}.`);

/** Keep "67 %" and "17 s" on one line. */
const nbsp = (x: string) => x.replace(/ (%|s\b)/g, "\u00a0$1");

/** Layout and glass of the tier/patch row, sent inside the page itself: Safari sometimes keeps an older stylesheet in dev,
 * and this row must not fall apart when it does. */
const TRIO_CSS = `/* Frosted glass panels (home tier list and patch columns): a translucent pane that blurs the colour behind it,
   a light top edge and a soft drop shadow. -webkit- prefix for Safari. */
.glass {
  background: linear-gradient(160deg, rgb(255 255 255 / 0.10), rgb(255 255 255 / 0.04) 38%, rgb(255 255 255 / 0.02));
  -webkit-backdrop-filter: blur(24px) saturate(170%);
  backdrop-filter: blur(24px) saturate(170%);
  border: 1px solid rgb(255 255 255 / 0.07);
  box-shadow: 0 24px 60px -24px rgb(0 0 0 / 0.75);
}
/* The colour behind the glass: soft blobs of green, teal and amber so the frosting has something to blur. */
.glass-backdrop {
  background:
    radial-gradient(48% 70% at 14% 40%, rgb(61 160 84 / 0.30), rgb(61 160 84 / 0.10) 45%, transparent 75%),
    radial-gradient(44% 66% at 52% 60%, rgb(40 130 170 / 0.24), rgb(40 130 170 / 0.08) 45%, transparent 75%),
    radial-gradient(42% 64% at 88% 38%, rgb(200 150 60 / 0.20), rgb(200 150 60 / 0.07) 45%, transparent 75%),
    radial-gradient(36% 54% at 70% 92%, rgb(150 80 170 / 0.14), transparent 75%);
  filter: blur(48px);
}
/* First screen: the search on top, then tier list | patch champions | patch items filling what is left of the window,
   each list scrolling inside its card. Two headings: the tier list, and the patch changes over the two patch columns. */
.home-trio { display: grid; gap: 0.6rem 1rem; grid-template-areas: "ha" "tl" "hb" "pc" "pi"; }
.home-trio > * { min-width: 0; }
@media (min-width: 1024px) { .home-trio { grid-template-columns: 1fr 1fr; grid-template-areas: "ha ha" "tl tl" "hb hb" "pc pi"; } }
@media (min-width: 1120px) {
  .first-screen { display: flex; flex-direction: column; height: calc(100svh - 4rem); min-height: 560px; }
  .first-screen > .trio-wrap { flex: 1 1 0%; min-height: 290px; display: flex; flex-direction: column; padding-bottom: 14px; }
  .home-trio { flex: 1 1 0%; min-height: 0; grid-template-columns: minmax(0, 1fr) 320px 270px; grid-template-rows: auto minmax(0, 1fr); grid-template-areas: "ha hb hb" "tl pc pi"; }
  .home-trio > * { min-height: 0; }
  /* Patch columns scroll without a visible bar; the bottom fades out to show there is more. */
.patch-col { scrollbar-width: none; -webkit-mask-image: linear-gradient(180deg, #000 calc(100% - 26px), transparent); mask-image: linear-gradient(180deg, #000 calc(100% - 26px), transparent); }
.patch-col::-webkit-scrollbar { display: none; }
.tl-scroll { flex: 1 1 0%; min-height: 0; overflow: hidden; margin-top: 4px; padding: 2px 0 8px; container-type: inline-size; }
@container (max-width: 540px) { .tl-g { display: none; } }
@container (max-width: 400px) { .tl-pr { display: none; } }
  .tl-scroll > table { height: 100%; }
}
`;

type Kind = "buff" | "nerf" | "adjust";
type Tag = { en: string; fr: string; dir: "up" | "down" | "same"; good: boolean | null };
const NOTES = patchNotes as {
  patch: string; date: string; source: { url: string };
  champions: { id: string; kind: Kind; keys?: string[]; en: string; fr: string; changes: { k: string; tags: Tag[] }[] }[];
  items: { id: number; kind: Kind; en: string; fr: string; tags: Tag[] }[];
};
/** One change as a short chip: what moved and which way. Green when it helps the champion, red when it hurts (a higher mana cost goes up, in red). */
const tagChips = (tags: Tag[], lang: Lang) => tags.map((g) => (
  <span key={g.en} className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-[3px] text-[11px] font-semibold leading-none ring-1 ${g.good === true ? "bg-accent/10 text-accent-hi ring-accent/25" : g.good === false ? "bg-enemy/10 text-enemy ring-enemy/30" : "bg-white/[0.06] text-mute ring-white/10"}`}>
    {g[lang]}<span aria-hidden className="text-[9px]">{g.dir === "up" ? "▲" : g.dir === "down" ? "▼" : "◆"}</span>
  </span>
));
const MARK: Record<Kind, { sign: string; cls: string }> = {
  buff: { sign: "▲", cls: "text-accent" }, nerf: { sign: "▼", cls: "text-enemy" }, adjust: { sign: "◆", cls: "text-mute" },
};

/** One patch column: title with the patch number, a scrolling list, a link to Riot's notes at the bottom. */
function PatchCard({ title, sub, label, area, t, children, fill }: { title: string; sub: string; label: string; area: string; t: Txt; children: React.ReactNode; fill?: boolean }) {
  return (
    <aside className="glass" style={{ gridArea: area, display: "flex", flexDirection: "column", overflow: "hidden", borderRadius: 16 }} aria-label={label}>
      <div className="flex items-baseline justify-between gap-3 border-b border-white/[0.05] px-4 py-2.5">
        <h3 className="font-cond text-sm font-bold uppercase tracking-[0.08em]">{title}</h3>
        <span className="truncate text-xs text-mute">{sub}</span>
      </div>
      {/* The list scrolls inside whatever height the tier list gives the row, so this column never makes the row taller. */}
      <div style={{ position: "relative", minHeight: 200, flex: "1 1 0%" }}><div style={fill ? { position: "absolute", inset: 0 } : { position: "absolute", inset: 0, overflowY: "auto", paddingBottom: 8 }}>{children}</div></div>
      <a href={NOTES.source.url} target="_blank" rel="noreferrer" className="block border-t border-white/[0.05] py-2.5 text-center font-cond text-xs font-bold uppercase tracking-[0.08em] text-mute transition-colors hover:bg-white/[0.05] hover:text-ink">
        {t.source} <span aria-hidden>↗</span>
      </a>
    </aside>
  );
}

const groupTitle = (kind: Kind, title: string, n: number) => (
  <h4 className={`flex items-center gap-1.5 bg-white/[0.03] px-4 py-2 font-cond text-xs font-bold uppercase tracking-[0.1em] ${MARK[kind].cls}`}>
    <span aria-hidden>{MARK[kind].sign}</span> {title} <span className="text-mute">· {n}</span>
  </h4>
);

/** One changed champion or item: its icon and name, then the changes as chips (the full sentence stays as the hover title). */
const entry = (key: string, href: string, icon: React.ReactNode, name: React.ReactNode, text: string, body: React.ReactNode) => (
  <li key={key}>
    <Link href={href} title={text} className="group flex items-start gap-3 px-4 py-2.5 transition-colors hover:bg-white/[0.05]">
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold leading-5 transition-colors group-hover:text-accent">{name}</span>
        {body}
      </span>
    </Link>
  </li>
);

/** Champion changes of the current patch on Summoner's Rift (data/patch-notes.json): buffs on one side, nerfs on the other (see PatchChampions). */
function PatchChampionsCard({ t, lang }: { t: Txt; lang: Lang }) {
  const list = NOTES.champions.flatMap((c) => {
    const champ = championById(c.id);
    return champ ? [{ id: champ.id, name: champ.name, kind: c.kind, text: nbsp(c[lang]),
      changes: c.changes.map((ch) => ({ k: ch.k, name: abilities(champ.id, lang)["QWER".indexOf(ch.k)]?.name ?? "", tags: ch.tags.map((g) => ({ label: g[lang], dir: g.dir, good: g.good })) })) }] : [];
  });
  return (
    <PatchCard title={t.champions} sub={String(list.length)} area="pc" label={`${t.patchTitle} · ${t.champions}`} t={t} fill>
      <PatchChampions list={list} labels={{ buffs: t.buffs, nerfs: t.nerfs, adjusted: t.adjusted, basic: t.basic, hint: "" }} />
    </PatchCard>
  );
}

/** Item changes of the current patch, same grouping. */
function PatchItems({ t, lang }: { t: Txt; lang: Lang }) {
  const groups: [Kind, string][] = [["buff", t.buffs], ["nerf", t.nerfs], ["adjust", t.adjusted]];
  return (
    <PatchCard title={t.items} sub={String(NOTES.items.length)} area="pi" label={`${t.patchTitle} · ${t.items}`} t={t}>
      {groups.map(([kind, title]) => {
        const list = NOTES.items.filter((it) => it.kind === kind);
        return list.length > 0 && (
          <div key={kind}>
            {groupTitle(kind, title, list.length)}
            <ul>
              {list.map((it) => entry(String(it.id), `/item/${it.id}`, <Icon kind="item" id={it.id} alt="" size={36} className="rounded-lg ring-1 ring-white/10" />, itemText(it.id, lang)?.name, it[lang], <span className="mt-1.5 flex flex-wrap gap-1">{tagChips(it.tags, lang)}</span>))}
            </ul>
          </div>
        );
      })}
    </PatchCard>
  );
}

/** The wares: a few items floating in the empty space around each shopkeeper, in % of the figure. */
type Bubble = { id: number; x: number; y: number; s: number; d: number };
// Kept inside each figure's own box, in its empty corners: never over the header, the title (which is wider than the search bar) or another bubble.
const LEFT: Bubble[] = [{ id: 3157, x: 2, y: 37, s: 46, d: 0 }, { id: 6672, x: 31, y: -3, s: 38, d: 3.4 }, { id: 3089, x: 87, y: 8, s: 40, d: 2.2 }, { id: 3153, x: 99, y: 33, s: 32, d: 1.1 }];
const RIGHT: Bubble[] = [{ id: 3031, x: 79, y: -2, s: 40, d: 0.8 }, { id: 3075, x: 109, y: 29, s: 38, d: 2.8 }, { id: 3065, x: -8, y: 25, s: 34, d: 1.6 }, { id: 3071, x: 105, y: 66, s: 32, d: 0.3 }];

/**
 * The two Summoner's Rift shopkeepers either side of the search bar like two stalls around a counter: feet level with the
 * bar's bottom edge, 28px from it, both at the same height (--fig-h, set on the hero and capped so the wide yak always
 * fits on screen), so neither looks smaller: the yordle and her yak on the left (pre-flipped to
 * face the search), the merchant on the right (as supplied, not flipped). Wide screens only. A click opens the items.
 */
function Shopkeepers({ label, lang }: { label: string; lang: Lang }) {
  const figure = (src: string, w: number, h: number, wares: Bubble[], side: "left" | "right", k = 1, lift = 0) => (
    // Position and size inline (not classes): they hold even when Safari keeps an older stylesheet.
    <div style={{ position: "absolute", bottom: `calc(${lift - 48}px - var(--gap, 0px) / 2)`, height: `calc(var(--fig-h) * ${k})`, width: `calc(var(--fig-h) * ${(k * w / h).toFixed(3)})`, [side === "left" ? "right" : "left"]: side === "left" ? "calc(100% + 28px)" : "calc(100% + 64px)" }}>
      {/* Ground shadow: both figures stand on the same floor. */}
      <span className="absolute -bottom-2 left-1/2 h-6 w-[70%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-md" />
      <Link href="/item" tabIndex={-1} title={label} className="pointer-events-auto relative block transition duration-300 hover:-translate-y-1" style={{ width: "100%", height: "100%" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={w} height={h} className="drop-shadow-[0_18px_24px_rgb(0_0_0/0.5)]" style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "bottom" }} />
      </Link>
      {wares.map((b) => (
        <Link key={b.id} href={`/item/${b.id}`} tabIndex={-1} title={itemText(b.id, lang)?.name}
          className="bubble orb pointer-events-auto absolute"
          style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.s + 4, height: b.s + 4, marginLeft: -(b.s + 4) / 2, animationDelay: `-${b.d}s` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/items-hd/${b.id}.webp`} alt="" width={b.s} height={b.s} />
        </Link>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="pointer-events-none hidden lg:block" style={{ position: "absolute", inset: 0, zIndex: -10 }}>
      {figure("/shop/yak.webp", 1315, 1192, LEFT, "left", 1, 14)}
      {/* The thinking merchant has a question mark over his head: a little taller box so his body keeps the yak's scale. */}
      {figure("/shop/merchant-think.webp", 820, 1304, RIGHT, "right", 1.03)}
    </div>
  );
}

// A real recommendation on a fixed comp: shows what the live game page does, with our data, instead of describing it.
// Kayn jungle into three tanks: the comp triggers a rushed item, which is the point of the product.
const EX = { me: "Kayn", role: "JUNGLE", lane: "Sejuani", allies: ["Darius", "Kayn", "Syndra", "Kaisa", "Thresh"], enemies: ["Ornn", "Sejuani", "Ahri", "Jinx", "Leona"] } as const;
async function example(lang: Lang) {
  const build = await loadBuild(EX.me);
  const foes = EX.enemies.map(championById).filter((c) => c !== null);
  const rec = build ? recommend(build, EX.role, foes, lang) : null;
  if (!rec) return null;
  const laneKey = championById(EX.lane)?.key;
  return {
    core: rec.picks.data.core[0],
    adapt: rec.picks.active[0],
    matchup: rec.picks.matchups.find((m) => m.championId === laneKey) ?? rec.picks.matchups[0],
  };
}

export default async function Home() {
  const lang = await getLang();
  const t = T[lang];
  const f = fmt(lang);
  const roles = COMMON[lang].roles;
  const { rows, picks, patch, games } = tierlist;
  const ex = await example(lang);

  // All roles in one ranking (score order), names and numbers ready for the client table.
  const ranked = [...rows].sort((a, b) => TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier) || b.score - a.score);
  const tierRows: HomeTierRow[] = ranked.flatMap((r) => {
    const c = championById(r.id);
    return c ? [{ id: c.id, name: c.name, role: r.role, tier: r.tier, wr: r.wr, pr: r.pr, g: r.g }] : [];
  });
  const tierFmt = { wr: tierRows.map((r) => f.pct(r.wr)), pr: tierRows.map((r) => f.pct(r.pr)), g: tierRows.map((r) => f.n(r.g)) };

  return (
    <main>
      <HomeHeader>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <nav className="flex items-center gap-1 font-cond text-sm font-bold uppercase tracking-[0.08em]">
            <NavPill href="/tier-list">{COMMON[lang].nav.tierList}</NavPill>
            <NavPill href="/build" className="hidden sm:block">{COMMON[lang].nav.champions}</NavPill>
            <NavPill href="/item" className="hidden sm:block">{COMMON[lang].nav.items}</NavPill>
            <NavPill href="/build" className="hidden md:block">{COMMON[lang].nav.buildVsComp}</NavPill>
          </nav>
          <AccountLink />
          <LangSwitch />
        </div>
      </HomeHeader>
      {/* ───────── Hero: the search, framed by the two shopkeepers ───────── */}
      {/* --fig-h inline, not as a class: the figures keep their size even if the browser holds an older stylesheet. */}
      <div className="first-screen">
      <section className="relative isolate z-20 flex flex-col"
        style={{
          "--fig-h": "min(clamp(240px, 22vw, 340px), calc((50vw - 17rem - 28px - 32px) / 1.103), max(244px, calc(100svh - 506px)))",
          // How much taller the shopkeepers are than the text block. Half goes above the text, half
          // below, so the title, hint and search bar stay together, centred against the shopkeepers.
          // The figures stand 40px lower than the search bar, beside the recent-searches row (whose height is always reserved).
          "--gap": "max(0px, calc(var(--fig-h) - 40px - var(--above, 204px) - 1rem))",
        } as React.CSSProperties}>
        <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(60%_70%_at_50%_0%,rgb(255_255_255/0.035),transparent_70%)]" />


        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 pt-0 sm:px-8" style={{ paddingTop: "calc(var(--gap, 0px) / 2)", paddingBottom: "calc(1rem + var(--gap, 0px) / 2)" }}>
          <p className="rise flex items-stretch overflow-hidden rounded-full bg-white/[0.04] font-cond font-bold uppercase ring-1 ring-white/12">
            {/* The patch number opens the page that details the patch. */}
            <Link href="/patch" className="flex items-center gap-1.5 bg-white/[0.06] tracking-[0.12em] text-ink transition-colors hover:bg-white/[0.12] hover:text-accent-hi" style={{ padding: "3px 11px", fontSize: 11 }}>
              {t.patchLabel} {officialPatch(patch)} <span aria-hidden className="text-mute">›</span>
            </Link>
            <span className="flex items-center" style={{ gap: 7, padding: "3px 12px" }}>
              <span className="leading-none tracking-[0.02em] text-ink" style={{ fontSize: 13 }}>{f.n(games)}</span>
              <span className="leading-none tracking-[0.14em] text-mute" style={{ fontSize: 10, paddingTop: 1 }}>{t.gamesLabel}</span>
            </span>
          </p>
          {/* The wordmark, large, like the logo; the slogan sits just under it on one line. Sizes inline (stale stylesheets). */}
          <h1 className="hero-title rise text-center font-display" style={{ "--i": 1, marginTop: 28 } as React.CSSProperties}>
            <span className="block font-bold" style={{ fontSize: "clamp(3rem, 5.6vw, 4.6rem)", lineHeight: 1, letterSpacing: "-0.035em" }}>
              <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.22em" }}>
                <span aria-hidden style={{ display: "block", width: "1.06em", height: "1.06em", marginBlock: "-0.06em", flex: "none" }}><Mark className="size-full" /></span>
                <span>the<span className="grad-text">build</span></span>
              </span>
            </span>
            <span className="block font-medium text-ink/85" style={{ fontSize: "clamp(0.95rem, 1.35vw, 1.15rem)", lineHeight: 1.3, marginTop: 22 }}>{t.title}</span>
          </h1>
          <div className="hero-search rise relative isolate w-full" style={{ "--i": 2, maxWidth: "31rem", marginTop: 28 } as React.CSSProperties}>
            <div style={{ position: "relative", isolation: "isolate" }}>
              <Shopkeepers label={t.shop} lang={lang} />
              <SearchForm variant="hero" />
            </div>
            {/* The hint sits under the search bar; the slot keeps a fixed height so the figures' feet never reach the section below. */}
            <p className="text-center text-xs text-mute" style={{ minHeight: 40, paddingTop: 12 }}>{t.hint}</p>
          </div>
        </div>
      </section>

      {/* ───────── Tier list + what the patch changed, on the first screen ───────── */}
      <section className="trio-wrap mx-auto w-full max-w-[1240px] px-3 sm:px-6" style={{ position: "relative", isolation: "isolate" }}>
        <div aria-hidden className="glass-backdrop" style={{ position: "absolute", left: -120, right: -120, top: -60, bottom: -120, zIndex: -1, pointerEvents: "none" }} />
        <style dangerouslySetInnerHTML={{ __html: TRIO_CSS }} />
        <div className="home-trio">
          <div style={{ gridArea: "ha" }}><Bar label={t.tierList} sub={t.patch(officialPatch(patch))} /></div>
          <div style={{ gridArea: "hb" }}><Bar label={t.patchTitle} sub={`${NOTES.patch} · ${new Date(NOTES.date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", { day: "numeric", month: "long" })}`} end /></div>
          <div style={{ gridArea: "tl" }}><HomeTierList rows={tierRows} fmt={tierFmt}
            labels={{ all: t.allRoles, champion: t.colChampion, tier: t.colTier, winRate: COMMON[lang].winRate, pickRate: t.colPick, games: t.colGames, full: t.fullTierList, roles }} /></div>
          <PatchChampionsCard t={t} lang={lang} />
          <PatchItems t={t} lang={lang} />
        </div>
      </section>
      </div>

      <div className="mx-auto max-w-[1240px] space-y-14 px-3 pb-20 pt-10 sm:px-6">

        {/* ───────── Counters + what the live page does ───────── */}
        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
          <section>
            <Bar label={t.counters} sub={t.countersSub} />
            <ul aria-label={t.countersCaption} className="mt-4 overflow-hidden rounded-xl bg-night ring-1 ring-line">
              {TIER_ROLES.map((r) => (
                <li key={r.id} className="flex items-stretch border-b border-line last:border-b-0">
                  <span className="flex w-11 shrink-0 items-center justify-center border-r border-line" title={roles[r.id]}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/dd/position/${r.id}.svg`} alt={roles[r.id]} width={16} height={16} className="size-4 opacity-70" />
                  </span>
                  <span className="grid flex-1 grid-cols-2 divide-x divide-line">
                    {picks.filter((p) => p.role === r.id).slice(0, 2).map((p) => {
                      const a = championById(p.id), b = championById(p.vs);
                      if (!a || !b) return null;
                      return (
                        <Link key={`${p.id}-${p.vs}`} href={`/build/${a.id}?role=${p.role}&vs=${b.id}`} className="group flex min-w-0 items-center gap-2 px-3 py-2.5 transition-colors hover:bg-white/[0.03]">
                          <Icon kind="champion" id={a.id} alt={a.name} size={32} className="shrink-0 rounded-[2px] ring-1 ring-ally/60 group-hover:ring-white/30" />
                          <span className="min-w-0 flex-1 leading-tight">
                            <span className="block truncate text-sm font-semibold group-hover:text-ink">{a.name}</span>
                            <span className="block truncate text-xs text-mute">{t.beats} {b.name}</span>
                          </span>
                          <Icon kind="champion" id={b.id} alt="" size={24} className="shrink-0 rounded-[2px] opacity-70 ring-1 ring-enemy/50" />
                          <span className="w-12 shrink-0 text-right text-sm font-semibold tabular-nums text-ink" title={COMMON[lang].games(f.n(p.g))}>{f.pct(p.wr, 0)}</span>
                        </Link>
                      );
                    })}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Bar label={t.live} sub={t.liveSub} />
            <div className="mt-4 overflow-hidden rounded-xl bg-night ring-1 ring-line">
              {[{ label: t.yourTeam, team: EX.allies, ally: true }, { label: t.enemyTeam, team: EX.enemies, ally: false }].map(({ label, team, ally }) => (
                <div key={label} className={`flex items-center gap-3 border-l-2 px-3 py-2.5 ${ally ? "border-ally" : "border-enemy border-t border-t-line"}`}>
                  <span className="w-16 shrink-0 font-cond text-[11px] font-bold uppercase leading-tight tracking-[0.08em] text-mute">{label}</span>
                  <span className="flex gap-1.5">
                    {team.map((id) => {
                      const me = id === EX.me;
                      return (
                        <span key={id} className="relative">
                          <Icon kind="champion" id={id} alt={championById(id)?.name ?? id} size={36} className={`rounded-[2px] ${me ? "ring-2 ring-accent" : "ring-1 ring-white/10"}`} />
                          {me && <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-accent px-1 font-cond text-[9px] font-bold uppercase leading-tight text-night">{t.you}</span>}
                        </span>
                      );
                    })}
                  </span>
                </div>
              ))}

              {ex && (
                <div className="space-y-3 border-t border-line p-3">
                  <div className="flex items-center gap-3">
                    <span className="w-24 shrink-0 rounded-md bg-accent/15 px-2 py-1.5 text-center font-cond text-xs font-bold uppercase tracking-[0.08em] text-accent">{t.core}</span>
                    <span className="flex gap-1.5">
                      {ex.core.items.map((i) => <Link key={i} href={`/item/${i}`}><Icon kind="item" id={i} alt={itemText(i, lang)?.name ?? "Item"} size={32} className="rounded-[2px] ring-1 ring-white/10 transition hover:ring-white/40" /></Link>)}
                    </span>
                    <span className="ml-auto text-right text-xs text-mute"><span className="font-semibold text-ink">{f.pct(ex.core.winRate)}</span><br />{COMMON[lang].games(f.n(ex.core.games))}</span>
                  </div>
                  {ex.adapt && (
                    <div className="flex items-start gap-3">
                      <span className="w-24 shrink-0 rounded-md bg-panel px-2 py-1.5 text-center font-cond text-xs font-bold uppercase tracking-[0.08em] text-ink">{ex.adapt.rush ? t.rush : t.adapt}</span>
                      <Link href={`/item/${ex.adapt.item}`} className="shrink-0"><Icon kind="item" id={ex.adapt.item} alt={itemText(ex.adapt.item, lang)?.name ?? "Item"} size={32} className="rounded-[2px] ring-1 ring-accent/60 transition hover:ring-accent" /></Link>
                      <p className="text-sm leading-snug"><span className="font-semibold">{itemText(ex.adapt.item, lang)?.name}</span> <span className="text-mute">{ex.adapt.reason}</span></p>
                    </div>
                  )}
                  {ex.matchup && (
                    <p className="border-t border-line pt-3 text-sm text-mute">
                      <span className="font-semibold text-enemy">{t.matchup}</span> · {ex.matchup.note}
                    </p>
                  )}
                </div>
              )}
            </div>
            <p className="mt-2 text-xs text-mute">{t.liveNote}</p>
          </section>
        </div>

        {/* ───────── E-sport and pro builds, side by side. Each says "soon" until its data file is filled (README, "Données attendues par l'interface"): no invented results. ───────── */}
        <div className="relative isolate grid gap-x-8 gap-y-14 lg:grid-cols-2">
          <div aria-hidden className="es-orbs"><i /><i /><i /></div>
          <section>
            <Bar label={lang === "fr" ? "E-sport" : "Esports"} sub={lang === "fr" ? "le dernier titre" : "the latest title"} href="/esport" cta={lang === "fr" ? "Tout l'e-sport" : "All esports"} />
            <div className="mt-4 grid gap-3">
              {ESPORTS.featured ? <Champion f={ESPORTS.featured} lang={lang} /> : <p className="pro-soon"><b>{lang === "fr" ? "Bientôt" : "Soon"}</b>{lang === "fr" ? "Les résultats et les prochains matchs des grandes ligues arriveront ici." : "Results and upcoming matches of the major leagues will land here."}</p>}
              {ESPORTS.bracket?.length ? <Bracket games={ESPORTS.bracket} lang={lang} /> : null}
            </div>
          </section>
          <section>
            <Bar label="Pro builds" sub={lang === "fr" ? "les dernières parties des pros" : "the pros' latest games"} href="/esport" cta={lang === "fr" ? "Tous" : "All"} />
            <div className="mt-4">{PRO_GAMES.length > 0 ? <div className="grid gap-3"><ProChamps games={PRO_GAMES} lang={lang} max={7} /><ProBuilds games={PRO_GAMES.slice(0, 6)} lang={lang} /></div> : <p className="pro-soon"><b>{lang === "fr" ? "Bientôt" : "Soon"}</b>{lang === "fr" ? "Les builds joués par les pros en partie classée arriveront ici." : "The builds pros play in ranked games will land here."}</p>}</div>
          </section>
        </div>
      </div>
    </main>
  );
}
