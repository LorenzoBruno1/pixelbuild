import Link from "next/link";
import type { ReactNode } from "react";
import type { Role } from "@/lib/recommend";
import { GAMES } from "@/lib/brand";
import { COMMON, dict, fmt, type Lang } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { Mark } from "./Header";
import { Icon } from "./Icon";

const T = dict({
  you: "You",
  vs: "vs",
  perfect: ["The ", "perfect build", " for every situation"] as readonly [string, string, string],
  finding: "Finding your game…",
  empty: "Empty",
  add: "Add",
  yourTeam: "Your team",
  opponents: "Opponents",
  details: "Players, ranks and spells",
}, {
  fr: {
    you: "Toi",
    vs: "vs",
    perfect: ["Le ", "build parfait", " pour chaque situation"],
    finding: "On cherche ta partie…",
    empty: "Vide",
    add: "Ajouter",
    yourTeam: "Ton équipe",
    opponents: "Adversaires",
    details: "Joueurs, rangs et sorts",
  },
});
type Strings = (typeof T)["en"];

const ROLE_NAME = COMMON.en.roles as Record<Role, string>; // the same words in every language we have
/** The game's own position icon (public/dd/position, from CommunityDragon). */
export function RoleIcon({ role, className = "" }: { role: Role; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/dd/position/${role}.svg`} alt={ROLE_NAME[role]} title={ROLE_NAME[role]} width={34} height={34} className={`shrink-0 ${className}`} />;
}

export type Slot = {
  champ: { id: string; name: string } | null;
  role?: Role;
  riotId?: string;
  spells?: { id: string; name: string }[];
  keystone?: { id: number; name: string };
  rank?: ReactNode;
  me?: boolean;
  /** Makes the slot a link (manual comp: remove / add). */
  href?: string;
  hrefLabel?: string;
};

/* ---------- Intro: full-screen face-off, enemies on top, your team below ---------- */

function IntroColumn({ s, side, i, t }: { s: Slot; side: "ally" | "enemy"; i: number; t: Strings }) {
  return (
    <div className={`ic min-w-0 flex-1 ${s.me ? "is-me" : ""}`} style={{ "--i": i } as React.CSSProperties}>
      <div className={`ic-card relative h-full overflow-hidden rounded-xl bg-panel ${s.me ? "ring-2 ring-inset ring-accent" : ""}`}>
        <div className={`absolute inset-x-0 top-0 z-10 h-[3px] ${s.me ? "bg-accent" : side === "ally" ? "bg-ally" : "bg-enemy"}`} />
        {s.champ && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/dd/loading/${s.champ.id}.webp`} alt="" width={240} height={436} className="ic-img absolute inset-0 h-full w-full object-cover object-top" />
        )}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-deep via-deep/70 to-transparent" />
        <span className="ic-sheen" />
        <div className="ic-text absolute inset-x-0 bottom-0 z-10 p-1.5 sm:p-4">
          <p className="cap flex items-center gap-1.5 text-[10px] font-bold text-mute sm:text-sm">
            {s.role && <RoleIcon role={s.role} className="size-3.5 text-ink sm:size-5" />}
            {s.me && <span className="rounded bg-accent px-1 text-night">{t.you}</span>}
          </p>
          <p className="text-[11px] font-extrabold leading-tight tracking-tight [overflow-wrap:normal] sm:text-2xl">{s.champ?.name}</p>
          {s.riotId && <p className="hidden truncate text-sm text-mute sm:block">{s.riotId}</p>}
        </div>
      </div>
    </div>
  );
}

function Seam({ t }: { t: Strings }) {
  return (
    <div className="seam flex items-center gap-4 px-4">
      <span className="seam-l h-px flex-1 bg-enemy/60" />
      <span className="vs cap text-2xl font-bold leading-none text-accent sm:text-4xl">{t.vs}</span>
      <span className="seam-r h-px flex-1 bg-ally/60" />
    </div>
  );
}

/**
 * Plays once over the page. The VS lands on the seam, the lines run out from it, the ten cards slide in toward the seam
 * one after the other (enemies from above, your team from below) with a light running over each; then the two rows part
 * like doors and the page shows through. Decorative: the same data is in <Teams>.
 */
export async function Intro({ allies, enemies }: { allies: Slot[]; enemies: Slot[] }) {
  const t = T[await getLang()];
  return (
    <div aria-hidden className="intro pointer-events-none fixed inset-x-0 bottom-0 top-14 z-40 flex-col gap-2 p-2 sm:gap-3 sm:p-4">
      <div className="intro-row is-enemy flex min-h-0 flex-1 gap-1 sm:gap-2">{enemies.map((s, i) => <IntroColumn key={i} s={s} side="enemy" i={i} t={t} />)}</div>
      <Seam t={t} />
      <div className="intro-row is-ally flex min-h-0 flex-1 gap-1 sm:gap-2">{allies.map((s, i) => <IntroColumn key={i} s={s} side="ally" i={i} t={t} />)}</div>
    </div>
  );
}

/** Same geometry as <Intro>, shown while the game is being fetched: champions then lock into these slots. */
export async function IntroSkeleton() {
  const lang: Lang = await getLang();
  const t = T[lang];
  const row = (c: string) => (
    <div className="flex min-h-0 flex-1 gap-1 sm:gap-2">
      {Array.from({ length: 5 }, (_, i) => <div key={i} className={`skel flex-1 border-t-[3px] ${c}`} />)}
    </div>
  );
  return (
    <div aria-busy className="fixed inset-x-0 bottom-0 top-14 z-40 flex flex-col gap-2 bg-deep p-2 sm:gap-3 sm:p-4">
      {row("border-enemy/50")}
      <Seam t={t} />
      {row("border-ally/50")}
      {/* the wait is the brand's moment: mark, slogan and proof over the empty draft */}
      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="card flex max-w-md flex-col items-center gap-3 px-8 py-7 text-center">
          <Mark className="size-12 motion-safe:animate-pulse" />
          <p className="font-display text-2xl font-bold leading-tight tracking-tight">{t.perfect[0]}<span className="grad-text">{t.perfect[1]}</span>{t.perfect[2]}</p>
          <p className="text-xs text-mute">{COMMON[lang].proof(fmt(lang).n(GAMES))}</p>
          <p role="status" className="cap mt-1 text-[11px] font-bold text-label">{t.finding}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Teams: the compact comp beside the build ---------- */

function Wrap({ s, className, children }: { s: Slot; className: string; children: ReactNode }) {
  return s.href ? (
    <Link href={s.href} scroll={false} aria-label={s.hrefLabel} className={`${className} hover:bg-panel`}>{children}</Link>
  ) : (
    <div className={className}>{children}</div>
  );
}

function Row({ s, side, t }: { s: Slot; side: "ally" | "enemy"; t: Strings }) {
  return (
    <li className="prow min-h-0 min-w-0">
      {/* rows share the panel's height: on a short screen they get thinner and the portrait follows */}
      <Wrap s={s} className={`flex h-full min-h-0 items-center gap-3 rounded-2xl px-2.5 py-1 transition-colors ${s.me ? "tint-accent" : `tint-${side}`}`}>
        {s.champ ? (
          <span className="relative aspect-square h-full max-h-11 min-h-7 shrink-0">
            <Icon kind="champion" id={s.champ.id} alt="" size={44} className="h-full w-full rounded-[14px] ring-1 ring-white/20" />
            {s.role && (
              <span className="absolute -bottom-1 -right-1.5 grid size-5 place-items-center rounded-full bg-[#10111d] ring-1 ring-white/25">
                <RoleIcon role={s.role} className="size-3.5" />
              </span>
            )}
          </span>
        ) : (
          <span className="size-11 shrink-0 rounded-[14px] border border-dashed border-mute/50" />
        )}
        <div className="min-w-0 flex-1 leading-tight">
          {/* The player's name (without the #tag): the portrait already shows the champion, named on hover. Before a
              player is known, the champion's name as before. Ranks sit below in fixed columns so they line up. */}
          <p className="flex items-baseline gap-2">
            {s.riotId
              ? <span className={`prow-name min-w-0 truncate font-display font-bold ${s.me ? "text-accent" : "text-ink"}`} title={`${s.riotId}${s.champ ? ` · ${s.champ.name}` : ""}`}>{s.riotId.split("#")[0]}</span>
              : <span className={`prow-name shrink-0 font-display font-bold ${s.champ ? (s.me ? "text-accent" : "text-ink") : "text-mute"}`}>{s.champ?.name ?? s.hrefLabel ?? t.empty}</span>}
          </p>
          {s.rank && <p className="prow-sub pl-1.5">{s.rank}</p>}
        </div>
        {(s.spells || s.keystone) && (
          <div className="flex shrink-0 items-center gap-0.5 rounded-lg bg-black/30 p-0.5 ring-1 ring-white/10">
            {s.keystone && <Icon kind="rune" id={s.keystone.id} alt={s.keystone.name} size={16} className="rounded-full" />}
            {s.spells?.map((sp) => <Icon key={sp.id} kind="spell" id={sp.id} alt={sp.name} size={16} className="rounded-[5px]" />)}
          </div>
        )}
      </Wrap>
    </li>
  );
}

type Group = [team: Slot[], label: string, text: string, border: string, side: "ally" | "enemy"];

function Lists({ groups, t }: { groups: Group[]; t: Strings }) {
  return (
    <div className="card flex min-h-0 flex-col gap-3 p-3">
      {groups.map(([team, label, text, , side]) => (
        <section key={label} className="flex min-h-0 flex-col" style={{ flex: `0 ${team.length} auto` }}>
          <h2 className={`mb-2 flex shrink-0 items-center gap-2 font-display text-sm font-bold ${text}`}>
            <span aria-hidden className={`size-2 rounded-full ${side === "ally" ? "bg-ally shadow-[0_0_10px_var(--color-ally)]" : "bg-enemy shadow-[0_0_10px_var(--color-enemy)]"}`} />{label}
            <span aria-hidden className={`h-px flex-1 bg-gradient-to-r to-transparent ${side === "ally" ? "from-ally/50" : "from-enemy/50"}`} />
          </h2>
          <ul className="stagger grid min-h-0 auto-rows-[minmax(0,3.75rem)] grid-cols-[minmax(0,1fr)] gap-1.5" style={{ height: `${team.length * 4.125}rem` }}>{team.map((s, i) => <Row key={i} s={s} side={side} t={t} />)}</ul>
        </section>
      ))}
    </div>
  );
}

/** Enemies first, then your team. Desktop: full rows. Phone: two icon strips, rows behind a disclosure. */
export async function Teams({ allies, enemies, allyLabel, enemyLabel }: { allies: Slot[]; enemies: Slot[]; allyLabel?: string; enemyLabel?: string }) {
  const t = T[await getLang()];
  allyLabel ??= t.yourTeam;
  enemyLabel ??= t.opponents;
  const groups: Group[] = [
    [enemies, enemyLabel, "text-enemy", "border-enemy", "enemy"],
    [allies, allyLabel, "text-ally", "border-ally", "ally"],
  ];
  const detailed = [...allies, ...enemies].some((s) => s.riotId !== undefined);
  return (
    <div className="lg:flex lg:min-h-0 lg:flex-col">
      <div className="hidden lg:flex lg:min-h-0 lg:flex-col"><Lists groups={groups} t={t} /></div>
      <div className="grid gap-x-4 gap-y-2 sm:grid-cols-2 lg:hidden">
        {groups.map(([team, label, text, border]) => (
          <section key={label}>
            <h2 className={`cap mb-1 text-[11px] font-bold ${text}`}>{label}</h2>
            <ul className="flex gap-1">
              {team.map((s, i) => (
                <li key={i} className="w-[calc((100%-1rem)/5)] shrink-0">
                  <Wrap s={s} className={`block overflow-hidden rounded-lg border-t-2 ${s.me ? "border-accent" : border}`}>
                    {s.champ ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`/dd/champion/${s.champ.id}.webp`} alt={s.champ.name} width={96} height={96} className="aspect-square w-full bg-panel" />
                    ) : (
                      <span className="cap grid aspect-square w-full place-items-center bg-night text-[10px] text-mute">{s.href ? t.add : ""}</span>
                    )}
                  </Wrap>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {detailed && (
          <details className="group sm:col-span-2">
            <summary className="card cap flex cursor-pointer list-none items-center justify-between px-3 py-2 text-xs font-bold text-mute">
              {t.details} <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
            </summary>
            <div className="mt-2"><Lists groups={groups} t={t} /></div>
          </details>
        )}
      </div>
    </div>
  );
}
