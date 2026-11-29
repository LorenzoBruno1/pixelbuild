import Link from "next/link";
import type { ReactNode } from "react";
import { LOW_SAMPLE, ROLES, type Role } from "@/lib/recommend";
import { buildSteps, firstBackPlan, lanePlan, type BackPlan, type Build, type Playstyle, type RealRole, type Step } from "@/lib/plan";
import { abilities, gankProfile, isRanged, item, profiles, rune, shard, sheet, spell } from "@/lib/dd";
import { Icon } from "./Icon";
import { Tip } from "./Tip";

const ROLE_NAME: Record<Role, string> = { TOP: "Top", JUNGLE: "Jungle", MIDDLE: "Mid", BOTTOM: "Bot", UTILITY: "Support" };
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
const n = (x: number) => x.toLocaleString("en-US");
const itemName = (id: number) => item(id)?.name ?? `Item ${id}`;

export function ItemIcon({ id, size = 32, className = "", end }: { id: number; size?: number; className?: string; /** Open the hover card leftward (icons near the right edge). */ end?: boolean }) {
  const it = item(id);
  return (
    <Tip end={end} title={itemName(id)} aside={it && (it.gold > 0 ? `${n(it.gold)} gold` : "Free")}
      card={<>
        {it?.stats.length ? <span className="mt-2 block text-mute">{it.stats.map((s) => <span key={s} className="block">{s}</span>)}</span> : null}
        {it?.effects.map((e, i) => (
          <span key={i} className="mt-2 block">
            {e.name && <span className="font-semibold text-gold-hi">{e.name === e.kind ? e.kind : `${e.kind} · ${e.name}`}: </span>}
            {e.text}
          </span>
        ))}
        {it && !it.effects.length && it.plaintext && <span className="mt-2 block">{it.plaintext}</span>}
      </>}>
      <Icon kind="item" id={id} alt={itemName(id)} size={size} className={className} tip />
    </Tip>
  );
}

function RuneIcon({ id, size, className = "!rounded-full !bg-transparent" }: { id: number; size: number; className?: string }) {
  const r = rune(id);
  return (
    <Tip title={r?.name ?? `Rune ${id}`} card={r?.desc && <span className="mt-2 block">{r.desc}</span>}>
      <Icon kind="rune" id={id} alt={r?.name ?? ""} size={size} className={className} tip />
    </Tip>
  );
}

function SpellIcon({ id, size }: { id: number; size: number }) {
  const sp = spell(id);
  return (
    <Tip end title={sp?.name ?? `Spell ${id}`} aside={sp?.cd ? `${sp.cd}s cooldown` : undefined} card={sp?.desc && <span className="mt-2 block">{sp.desc}</span>}>
      <Icon kind="spell" id={sp?.id ?? id} alt={sp?.name ?? ""} size={size} tip />
    </Tip>
  );
}

/** A champion ability (Q, W, E or R) with its key in the corner. */
function AbilityIcon({ championId, k, size = 34 }: { championId: string; k: string; size?: number }) {
  const a = abilities(championId)["QWER".indexOf(k)];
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

function LowSample({ games }: { games: number }) {
  return games < LOW_SAMPLE ? <span className="ml-1.5 rounded-full bg-enemy/15 px-1.5 py-0.5 text-[10px] font-bold text-enemy">Low sample</span> : null;
}

/** Win rate, play rate and games on one quiet line. */
function StatLine({ s }: { s: { games: number; winRate: number; share?: number } }) {
  return (
    <p className="text-xs text-mute">
      <span className="font-semibold text-ink">{pct(s.winRate)}</span> win{s.share !== undefined && <> · {pct(s.share, 0)} play</>} · {n(s.games)} games
      <LowSample games={s.games} />
    </p>
  );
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
function Tree({ id, label, children, className = "" }: { id?: number; /** For a capsule that is not a rune tree (the shards). */ label?: string; children: ReactNode; className?: string }) {
  const c = id === undefined ? "#9aa0bd" : treeColor(id);
  return (
    <div className={`flex shrink-0 items-center gap-3 rounded-2xl px-3 py-1.5 ${className}`} style={{ background: `linear-gradient(120deg, color-mix(in oklab, ${c} 20%, transparent), color-mix(in oklab, ${c} 4%, transparent))`, boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${c} 38%, transparent)` }}>
      {(label ?? id) !== undefined && <p className="cap shrink-0 text-[10px] font-bold" style={{ color: c }}>{label ?? rune(id!)?.name}</p>}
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

const KIND = {
  ahead: ["Winning lane", "tint-ally", "text-ally"],
  behind: ["Losing lane", "tint-enemy", "text-enemy"],
  comp: ["For this comp", "tint-gold", "text-gold"],
  ally: ["Ally has anti-heal", "tint-label", "text-label"],
  damage: ["More damage", "tint-gold", "text-gold"],
  safe: ["Safer", "tint-label", "text-label"],
  option: ["Also played", "tint-label", "text-label"],
} as const;

function Note({ id, title, tone, text }: { id?: number; title: string; tone: string; text: string }) {
  return (
    <span className="mt-1 flex min-w-0 items-center gap-2 text-xs leading-tight">
      {id !== undefined && <ItemIcon id={id} size={24} />}
      <span className="min-w-0">
        <span className="block"><span className={`font-bold ${tone}`}>{title}</span>{id !== undefined && <span className="font-semibold"> → {itemName(id)}</span>}</span>
        <span className="block text-[11px] text-mute">{text}</span>
      </span>
    </span>
  );
}

const Gold = ({ g }: { g: number }) => (
  <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold/10 py-0.5 pl-2 pr-2 font-display text-xs font-bold text-gold ring-1 ring-gold/25">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/dd/ui/gold.png" alt="gold" width={16} height={12} className="h-3 w-auto" />{n(g)}
  </span>
);
const minute = (t: number) => `${Math.max(1, Math.round(t))} min`;
const Count = ({ k }: { k: number }) => (k > 1 ? <span aria-hidden className="absolute -bottom-1 -right-1 rounded-md bg-deep px-1 text-[10px] font-bold leading-4 ring-1 ring-white/20">{k}</span> : null);

/** The whole build at a glance, on a lit rail, in the order the items get finished. */
function FinalBuild({ steps }: { steps: Step[] }) {
  return (
    <section className="card rise p-5" style={{ "--i": 1 } as React.CSSProperties}>
      <h3 className="hud"><span className="hud-n">01</span>Final build</h3>
      <ol className="rail stagger mt-3.5 grid grid-cols-3 gap-y-5 sm:grid-cols-6">
        {steps.filter((x) => x.slot).map((x, i) => (
          <li key={x.item} className="lift flex flex-col items-center gap-1.5 px-1 text-center">
            <span className="font-display text-xs font-bold text-label">≈ {minute(x.at)}</span>
            <span className="relative">
              <span className={`slot ${x.slot!.adapted ? "!bg-gold shadow-[0_0_26px_-4px_var(--color-gold)]" : ""}`}><ItemIcon id={x.item} size={54} end={i >= 4} /></span>
              <span aria-hidden className="btn-grad absolute -left-2 -top-2 grid size-[22px] place-items-center rounded-full font-display text-[11px] font-bold">{i + 1}</span>
            </span>
            <span className="text-xs font-semibold leading-tight">{itemName(x.item)}</span>
            {x.slot!.adapted && <span className="text-[11px] font-semibold text-gold">for this comp</span>}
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

const BACK = {
  even: ["Even lane", "No kill, no death, or as many of each", "var(--color-label)", "text-label"],
  kill: ["After a kill", "More kills than deaths", "var(--color-ally)", "text-ally"],
  death: ["After a death", "More deaths than kills", "var(--color-enemy)", "text-enemy"],
} as const;

/** The first back, three ways: what players buy when even, ahead in kills, or behind. */
function FirstBack({ plans }: { plans: BackPlan[] }) {
  if (!plans.length) return null;
  return (
    <section className="card rise px-5 py-4" style={{ "--i": 2 } as React.CSSProperties}>
      <h3 className="hud"><span className="hud-n">05</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/dd/ui/recall.png" alt="" width={24} height={24} className="size-6 rounded-lg ring-1 ring-white/20" />First back <span className="font-sans text-xs font-normal text-mute max-sm:hidden">≈ {minute(plans[0].minute)} · by kills and deaths so far</span></h3>
      <ul className="stagger mt-3 grid gap-2.5 md:grid-cols-3">
        {plans.map((p) => {
          const [title, sub, color, tone] = BACK[p.state];
          const gold = p.items.reduce((sum, id) => sum + (item(id)?.gold ?? 0), 0);
          return (
            <li key={p.state} title={sub} className="lift pop rounded-2xl bg-white/[0.04] px-3 py-2.5 ring-1 ring-white/10 hover:bg-white/[0.08]"
              style={{ boxShadow: `inset 0 2px 0 ${color}, 0 14px 30px -24px ${color}` }}>
              <p className="flex items-center justify-between gap-2">
                <span className={`inline-flex items-center gap-1.5 font-display text-sm font-bold ${tone}`}>
                  <svg aria-hidden viewBox="0 0 24 24" fill="none" className="size-[18px] drop-shadow-[0_0_6px_currentColor]">{MARK[p.state]}</svg>{title}
                </span>
                <span className="text-[10px] text-mute">{pct(p.share, 0)} of {n(p.games)}{p.vs ? ` vs ${p.vs}` : ""}</span>
              </p>
              <p className="mt-1.5 flex items-center gap-2">
                {stack(p.items).map(([id, k]) => <span key={id} className="relative inline-flex shrink-0"><ItemIcon id={id} size={30} /><Count k={k} /></span>)}
                <span className="min-w-0 truncate text-[13px] font-semibold">{stack(p.items).map(([id, k]) => `${k > 1 ? `${k}× ` : ""}${itemName(id)}`).join(" + ")}</span>
                <Gold g={gold} />
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Every purchase in order, items mixed, so the player only reads the next line. */
function Steps({ build, steps }: { build: Build; steps: Step[] }) {
  const line = "flex items-center gap-2.5 rounded-2xl px-2 py-1.5";
  // The path between the numbers: an arrow to the right-hand step, then one back down to the next row.
  const arrow = (
    <>
      {["ar -right-[21px] top-1/2 -translate-y-1/2", "ad -bottom-[11px] -left-[21px] rotate-[135deg]"].map((c) => (
        <svg key={c} aria-hidden viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          className={`pointer-events-none absolute size-3.5 text-label drop-shadow-[0_0_6px_var(--color-label)] motion-safe:animate-pulse ${c}`}>
          <path d="M2 7h9M7.5 3.5 11 7l-3.5 3.5" />
        </svg>
      ))}
    </>
  );
  // null = the starting items, then every purchase.
  const rows: (Step | null)[] = [...(build.starter ? [null] : []), ...steps];
  return (
    <section className="card rise p-5" style={{ "--i": 3 } as React.CSSProperties}>
      <h3 className="hud"><span className="hud-n">06</span>Step by step <span className="font-sans text-xs font-normal text-mute max-sm:hidden">follow the arrows: on each back, buy the next step you can afford</span></h3>
      {/* one grid, read like text: 1 left, 2 right, 3 under 1... */}
      <ol className="flow stagger mt-4 grid grid-cols-[minmax(0,1fr)] items-center gap-x-7 gap-y-2 md:grid-cols-2">
            {rows.map((x, i) => {
              if (!x) return (
                <li key="start" className={`lift ${line}`}>
                  <span className="node">1</span>
                  <span className="flex shrink-0 gap-1">{stack(build.starter!.items).map(([id, k]) => <span key={id} className="relative inline-flex"><ItemIcon id={id} size={30} /><Count k={k} /></span>)}</span>
                  <span className="min-w-0 leading-tight"><span className="block text-sm font-semibold">Start of the game</span><span className="block text-[11px] text-mute">{pct(build.starter!.share, 0)} play</span></span>
                  {arrow}
                </li>
              );
              const s = x.slot;
              return (
                <li key={`${x.item}-${i}`} className={`lift ${line} ${s ? "fin" : "hover:bg-white/[0.05]"}`}>
                  <span className="node">{i + 1}</span>
                  <ItemIcon id={x.item} size={s ? 34 : 26} end={i % 2 === 1} className={s?.adapted ? "ring-2 ring-gold" : ""} />
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="flex items-center gap-2">
                      <span className="min-w-0">
                        <span className={`block truncate text-sm ${s ? "font-display font-bold" : "font-medium text-ink/90"}`}>
                          {itemName(x.item)}
                          {!s && x.into !== undefined && <span className="text-[11px] font-normal text-mute"> · for {itemName(x.into)}</span>}
                        </span>
                        {s && <span className="block text-[11px] text-label">Item finished · ≈ {minute(x.at)}</span>}
                      </span>
                      {x.gold > 0 && <Gold g={x.gold} />}
                    </span>
                    {s?.adapted && <Note title="For this comp" tone="text-gold" text={s.adapted} />}
                    {s?.swaps.map((w) => <Note key={w.kind} id={w.item} title={KIND[w.kind][0]} tone={KIND[w.kind][2]} text={w.text} />)}
                  </span>
                  {arrow}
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
const TIP = { wave: "var(--color-label)", danger: "var(--color-enemy)", team: "var(--color-ally)", jungle: "var(--color-gold)", win: "#a78bfa" } as const;

const VERDICT_SHORT = {
  favoured: ["Favoured", "text-ally"], even: ["Even", "text-ink"], hard: ["Hard", "text-enemy"], unknown: ["–", "text-mute"],
} as const;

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

/** The face-off: both splash arts fading into a beam of light, names over them, then the stats on glass. */
function Hero({ me, mate, foe, foe2, role, patch, data, style, roles, roleHref }: {
  me: Face; mate?: Face; foe?: Face; foe2?: Face; role: Role; patch: string; data: RealRole; style: Playstyle; roles: Role[]; roleHref: (r: Role) => string;
}) {
  const name = "font-display text-[clamp(1.6rem,4.4vw,3.25rem)] font-bold leading-[0.95] tracking-tight [text-shadow:0_4px_30px_rgb(0_0_0/0.8)]";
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
          <span className="rounded-full bg-black/50 px-2.5 py-1 font-semibold text-ink ring-1 ring-white/15 backdrop-blur">Patch {patchName(patch)}</span>
          <span className="rounded-full bg-black/50 px-2.5 py-1 text-mute ring-1 ring-white/15 backdrop-blur">High elo</span>
          <LowSample games={data.games} />
        </p>
        <nav aria-label="Role" className="flex flex-wrap gap-1 rounded-full bg-black/55 p-1 ring-1 ring-white/15 backdrop-blur">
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
          <p className="cap text-[10px] font-bold text-label">You · {ROLE_NAME[role]}</p>
          <h2 className={name}>{me.name}</h2>
          {mate && <p className="mt-2"><Chip c={mate} pre="with" /></p>}
        </div>
        {foe && <span aria-label="versus" className="grad-text self-center px-[0.18em] font-display text-4xl font-bold italic leading-none sm:text-6xl [filter:drop-shadow(0_0_18px_rgb(110_120_255/0.8))]">VS</span>}
        {foe && (
          <div className="min-w-0 text-right">
            <p className="cap text-[10px] font-bold text-enemy">Lane opponent</p>
            <p className={name}>{foe.name}</p>
            {foe2 && <p className="mt-2"><Chip c={foe2} pre="and" /></p>}
          </div>
        )}
      </div>

      <dl className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <Stat label="Win rate" value={pct(data.winRate)} tone={data.winRate >= 0.5 ? "text-ally" : "text-enemy"} bar={(data.winRate - 0.4) / 0.2} />
        <Stat label="High-elo games" value={n(data.games)} />
        <Stat label="This lane" value={VERDICT_SHORT[style.verdict][0]} tone={VERDICT_SHORT[style.verdict][1]} />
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


export function BuildView({
  championId, championName, patch, role, data, roles, roleHref, build, style,
}: {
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
}) {
  // Your direct lane opponent (same role), and in bot lane the other one beside them.
  const laners = style.foes.filter((f) => f.where === "lane");
  const foe = laners.find((f) => f.role === role) ?? laners[0];
  const foe2 = laners.find((f) => f !== foe);
  const steps = buildSteps(build, data, (id) => item(id)?.gold ?? 0);
  const jungler = style.foes.find((f) => f.where === "jungle");
  const plan = lanePlan({ me: { id: championId, name: championName }, role, mate: style.mate, laners: laners.map((f) => f.champ),
    jungler: jungler && { ...jungler.champ, keystone: jungler.keystone }, kit: sheet, profiles, ranged: isRanged, partnerLine: style.partner,
    ganks: gankProfile, runeName: (id) => rune(id)?.name });
  return (
    <div className="space-y-5">
      <Hero me={{ id: championId, name: championName }} mate={style.mate} foe={foe?.champ} foe2={foe2?.champ}
        role={role} patch={patch} data={data} style={style} roles={roles} roleHref={roleHref} />

      {/* One wide column in horizontal bands: no side column scrolling at its own pace. */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <FinalBuild steps={steps} />

        <Panel title="Spells and skills" n="02">
          <div className="grid grid-cols-2 gap-3">
            {data.spells.slice(0, 1).map((o, i) => (
              <div key={i} className="min-w-0">
                <p className="cap mb-2 text-[10px] font-bold text-mute">Summoner spells</p>
                <span className="flex gap-1.5">{o.spells.map((s) => <SpellIcon key={s} id={s} size={34} />)}</span>
                <p className="mt-2 truncate text-sm font-semibold">{o.spells.map((s) => spell(s)?.name).join(" + ")}</p>
                <p className="text-[11px] text-mute">{pct(o.winRate)} win · {pct(o.share, 0)} play</p>
                {data.spells.slice(1, 2).map((alt, j) => (
                  <p key={j} className="mt-1.5 truncate text-[11px] text-mute">or {alt.spells.map((s) => spell(s)?.name).join(" + ")} · {pct(alt.share, 0)}</p>
                ))}
              </div>
            ))}
            {data.skillOrder.slice(0, 1).map((o, i) => (
              <div key={i} className="min-w-0 border-l border-white/10 pl-3">
                <p className="cap mb-2 text-[10px] font-bold text-mute">Max order</p>
                <span className="flex items-center gap-1">
                  {maxOrder(o.order).map((k, j) => (
                    <span key={k} className="flex items-center gap-1">
                      {j > 0 && <span aria-hidden className="text-label">›</span>}
                      <AbilityIcon championId={championId} k={k} size={28} />
                    </span>
                  ))}
                </span>
                <p className="mt-2 text-sm font-semibold">{maxOrder(o.order).join(" › ")}</p>
                <p className="text-[11px] text-mute">{pct(o.winRate)} win · {pct(o.share, 0)} play</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Runes: one strip across the full width, same header as every other card */}
      <section className="card rise p-5" style={{ "--i": 1 } as React.CSSProperties}>
        <h3 className="hud mb-3.5">
          <span className="hud-n">03</span>Runes
          {data.runes.slice(0, 1).map((o, i) => (
            <span key={i} className="font-sans text-xs font-normal text-mute">
              <span className={`glow-text font-display text-base font-bold ${o.winRate >= 0.5 ? "text-ally" : "text-enemy"}`}>{pct(o.winRate)}</span> win · {pct(o.share, 0)} play · {n(o.games)} games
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
                  <Tip key={j} title={shard(sh)} aside={`${["Offense", "Flex", "Defense"][j]} shard`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/dd/shard/${sh}.png`} alt={shard(sh)} width={22} height={22} className="size-[22px] rounded-full bg-[#15161f] ring-1 ring-white/20" />
                  </Tip>
                ))}
              </Tree>
            </div>
          ))}
          {data.runes.slice(1, 2).map((o, i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-2xl bg-white/[0.03] px-3 py-2 ring-1 ring-white/10 max-xl:w-full">
              <span className="cap text-[9px] font-bold text-mute">or</span>
              <RuneIcon id={o.keystone} size={30} />
              <span className="leading-tight">
                <span className="block text-xs font-semibold">{rune(o.keystone)?.name} <span className="font-normal" style={{ color: treeColor(o.secondary) }}>· {rune(o.secondary)?.name}</span></span>
                <span className="block text-[11px] text-mute">{pct(o.winRate)} win · {pct(o.share, 0)} play</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {plan.length > 0 && (
        <section className="card rise p-5" style={{ "--i": 2 } as React.CSSProperties}>
          <h3 className="hud"><span className="hud-n">04</span>Lane plan</h3>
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

export function NoBuildData({ championName, children }: { championName: string; children?: ReactNode }) {
  return (
    <div className="card space-y-5 px-5 py-8">
      <h2 className="text-2xl font-extrabold tracking-tight">{championName}: no build data yet</h2>
      <p className="mt-2 max-w-prose text-mute">
        We&apos;re still collecting high-elo games for {championName}. The teams are live; the build will show here as soon as we have enough games.
      </p>
      {children}
    </div>
  );
}
