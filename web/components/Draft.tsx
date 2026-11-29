import Link from "next/link";
import type { ReactNode } from "react";
import type { Role } from "@/lib/recommend";
import { Icon } from "./Icon";

const ROLE_NAME: Record<Role, string> = { TOP: "Top", JUNGLE: "Jungle", MIDDLE: "Mid", BOTTOM: "Bot", UTILITY: "Support" };
// Our own lane marks (Riot's position icons are not in Data Dragon): the map as a square, the lane drawn bold.
const ROLE_PATH: Record<Role, React.ReactNode> = {
  TOP: <><path d="M2.5 13.5v-11h11" strokeWidth="3" /><path d="M13.5 6.5v7h-7" strokeWidth="1" opacity=".35" /></>,
  BOTTOM: <><path d="M13.5 2.5v11h-11" strokeWidth="3" /><path d="M2.5 9.5v-7h7" strokeWidth="1" opacity=".35" /></>,
  MIDDLE: <><path d="M3 13 13 3" strokeWidth="3" /><path d="M2.5 8.5v-6h6M13.5 7.5v6h-6" strokeWidth="1" opacity=".35" /></>,
  JUNGLE: <path d="M8 14V8M8 10 4 2.5c2.5 1 4 3 4 5.5 0-2.5 1.5-4.5 4-5.5L8 10" strokeWidth="1.6" fill="currentColor" strokeLinejoin="round" />,
  UTILITY: <path d="M8 2 13 4v4c0 3-2 5-5 6-3-1-5-3-5-6V4z" strokeWidth="1.4" fill="currentColor" fillOpacity=".3" strokeLinejoin="round" />,
};
export function RoleIcon({ role, className = "" }: { role: Role; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" role="img" aria-label={ROLE_NAME[role]} fill="none" stroke="currentColor" strokeLinecap="square" className={`shrink-0 ${className}`}>
      <title>{ROLE_NAME[role]}</title>
      {ROLE_PATH[role]}
    </svg>
  );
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

function IntroColumn({ s, side, i }: { s: Slot; side: "ally" | "enemy"; i: number }) {
  return (
    <div className={`lock relative min-w-0 flex-1 overflow-hidden rounded-xl bg-panel ${s.me ? "ring-2 ring-inset ring-gold" : ""}`} style={{ "--i": i } as React.CSSProperties}>
      <div className={`absolute inset-x-0 top-0 z-10 h-[3px] ${s.me ? "bg-gold" : side === "ally" ? "bg-ally" : "bg-enemy"}`} />
      {s.champ && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/dd/loading/${s.champ.id}.webp`} alt="" width={240} height={436} className="absolute inset-0 h-full w-full object-cover object-top" />
      )}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-deep via-deep/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 z-10 p-1.5 sm:p-4">
        <p className="cap flex items-center gap-1.5 text-[10px] font-bold text-mute sm:text-sm">
          {s.role && <RoleIcon role={s.role} className="size-3.5 text-ink sm:size-5" />}
          {s.me && <span className="rounded bg-gold px-1 text-night">You</span>}
        </p>
        <p className="text-[11px] font-extrabold leading-tight tracking-tight [overflow-wrap:normal] sm:text-2xl">{s.champ?.name}</p>
        {s.riotId && <p className="hidden truncate text-sm text-mute sm:block">{s.riotId}</p>}
      </div>
    </div>
  );
}

function Seam() {
  return (
    <div className="flex items-center gap-4 px-4">
      <span className="h-px flex-1 bg-enemy/60" />
      <span className="vs cap text-2xl font-bold leading-none text-gold sm:text-4xl">vs</span>
      <span className="h-px flex-1 bg-ally/60" />
    </div>
  );
}

/** Plays once over the page, then shrinks away toward the team list. Decorative: the same data is in <Teams>. */
export function Intro({ allies, enemies }: { allies: Slot[]; enemies: Slot[] }) {
  return (
    <div aria-hidden className="intro pointer-events-none fixed inset-x-0 bottom-0 top-14 z-40 flex-col gap-2 bg-deep p-2 sm:gap-3 sm:p-4">
      <div className="flex min-h-0 flex-1 gap-1 sm:gap-2">{enemies.map((s, i) => <IntroColumn key={i} s={s} side="enemy" i={i} />)}</div>
      <Seam />
      <div className="flex min-h-0 flex-1 gap-1 sm:gap-2">{allies.map((s, i) => <IntroColumn key={i} s={s} side="ally" i={i + 5} />)}</div>
    </div>
  );
}

/** Same geometry as <Intro>, shown while the game is being fetched: champions then lock into these slots. */
export function IntroSkeleton() {
  const row = (c: string) => (
    <div className="flex min-h-0 flex-1 gap-1 sm:gap-2">
      {Array.from({ length: 5 }, (_, i) => <div key={i} className={`skel flex-1 border-t-[3px] ${c}`} />)}
    </div>
  );
  return (
    <div aria-busy className="fixed inset-x-0 bottom-0 top-14 z-40 flex flex-col gap-2 bg-deep p-2 sm:gap-3 sm:p-4">
      {row("border-enemy/50")}
      <Seam />
      {row("border-ally/50")}
      <p role="status" className="cap absolute inset-x-0 top-6 text-center text-sm font-bold text-mute">Finding your game…</p>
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

function Row({ s, side }: { s: Slot; side: "ally" | "enemy" }) {
  return (
    <li className="prow min-h-0 min-w-0">
      {/* rows share the panel's height: on a short screen they get thinner and the portrait follows */}
      <Wrap s={s} className={`flex h-full min-h-0 items-center gap-3 rounded-2xl px-2.5 py-1 transition-colors ${s.me ? "tint-gold" : `tint-${side}`}`}>
        {s.champ ? (
          <span className="relative aspect-square h-full max-h-11 min-h-7 shrink-0">
            <Icon kind="champion" id={s.champ.id} alt="" size={44} className="h-full w-full rounded-[14px] ring-1 ring-white/20" />
            {s.role && (
              <span className="absolute -bottom-1 -right-1.5 grid size-5 place-items-center rounded-full bg-[#10111d] ring-1 ring-white/25">
                <RoleIcon role={s.role} className={`size-3 ${s.me ? "text-gold" : "text-ink"}`} />
              </span>
            )}
          </span>
        ) : (
          <span className="size-11 shrink-0 rounded-[14px] border border-dashed border-mute/50" />
        )}
        <div className="min-w-0 flex-1 leading-tight">
          <p className={`prow-name truncate font-display font-bold ${s.champ ? (s.me ? "text-gold" : "text-ink") : "text-mute"}`}>{s.champ?.name ?? s.hrefLabel ?? "Empty"}</p>
          {/* the name gets the full line; the Riot ID gives way to the rank */}
          {(s.riotId !== undefined || s.rank) && (
            <p className="prow-sub flex items-center justify-between gap-2">
              <span className="min-w-0 truncate text-mute">{s.riotId}</span>
              {s.rank && <span className="shrink-0">{s.rank}</span>}
            </p>
          )}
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

function Lists({ groups }: { groups: Group[] }) {
  return (
    <div className="card flex min-h-0 flex-1 flex-col gap-3 p-3">
      {groups.map(([team, label, text, , side]) => (
        <section key={label} className="flex min-h-0 flex-col" style={{ flex: `${team.length} 1 0%` }}>
          <h2 className={`mb-2 flex shrink-0 items-center gap-2 font-display text-sm font-bold ${text}`}>
            <span aria-hidden className={`size-2 rounded-full ${side === "ally" ? "bg-ally shadow-[0_0_10px_var(--color-ally)]" : "bg-enemy shadow-[0_0_10px_var(--color-enemy)]"}`} />{label}
            <span aria-hidden className={`h-px flex-1 bg-gradient-to-r to-transparent ${side === "ally" ? "from-ally/50" : "from-enemy/50"}`} />
          </h2>
          <ul className="grid min-h-0 flex-1 auto-rows-[minmax(0,3.75rem)] grid-cols-[minmax(0,1fr)] gap-1.5">{team.map((s, i) => <Row key={i} s={s} side={side} />)}</ul>
        </section>
      ))}
    </div>
  );
}

/** Enemies first, then your team. Desktop: full rows. Phone: two icon strips, rows behind a disclosure. */
export function Teams({ allies, enemies, allyLabel = "Your team", enemyLabel = "Opponents" }: { allies: Slot[]; enemies: Slot[]; allyLabel?: string; enemyLabel?: string }) {
  const groups: Group[] = [
    [enemies, enemyLabel, "text-enemy", "border-enemy", "enemy"],
    [allies, allyLabel, "text-ally", "border-ally", "ally"],
  ];
  const detailed = [...allies, ...enemies].some((s) => s.riotId !== undefined);
  return (
    <div className="lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
      <div className="hidden lg:flex lg:min-h-0 lg:flex-1 lg:flex-col"><Lists groups={groups} /></div>
      <div className="space-y-2 lg:hidden">
        {groups.map(([team, label, text, border]) => (
          <section key={label}>
            <h2 className={`cap mb-1 text-[11px] font-bold ${text}`}>{label}</h2>
            <ul className="flex gap-1">
              {team.map((s, i) => (
                <li key={i} className="w-[calc((100%-1rem)/5)] shrink-0">
                  <Wrap s={s} className={`block overflow-hidden rounded-lg border-t-2 ${s.me ? "border-gold" : border}`}>
                    {s.champ ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`/dd/champion/${s.champ.id}.webp`} alt={s.champ.name} width={96} height={96} className="aspect-square w-full bg-panel" />
                    ) : (
                      <span className="cap grid aspect-square w-full place-items-center bg-night text-[10px] text-mute">{s.href ? "Add" : ""}</span>
                    )}
                  </Wrap>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {detailed && (
          <details className="group">
            <summary className="card cap flex cursor-pointer list-none items-center justify-between px-3 py-2 text-xs font-bold text-mute">
              Players, ranks and spells <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
            </summary>
            <div className="mt-2"><Lists groups={groups} /></div>
          </details>
        )}
      </div>
    </div>
  );
}
