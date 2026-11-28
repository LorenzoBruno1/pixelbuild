import Link from "next/link";
import type { ReactNode } from "react";
import { LOW_SAMPLE, ROLES, type Role } from "@/lib/recommend";
import type { Build, Playstyle, RealRole, Swap } from "@/lib/plan";
import { abilities, item, rune, shard, spell } from "@/lib/dd";
import { Icon } from "./Icon";
import { Tip } from "./Tip";
import { Matchups } from "./Matchups";

const ROLE_NAME: Record<Role, string> = { TOP: "Top", JUNGLE: "Jungle", MIDDLE: "Mid", BOTTOM: "Bot", UTILITY: "Support" };
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
const n = (x: number) => x.toLocaleString("en-US");
const itemName = (id: number) => item(id)?.name ?? `Item ${id}`;

export function ItemIcon({ id, size = 32, className = "" }: { id: number; size?: number; className?: string }) {
  const it = item(id);
  return (
    <Tip title={itemName(id)} aside={it && (it.gold > 0 ? `${n(it.gold)} gold` : "Free")}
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

function RuneIcon({ id, size, className = "rounded-full" }: { id: number; size: number; className?: string }) {
  // Runes live in the right-hand column on wide screens: open the card leftward.
  const r = rune(id);
  return (
    <Tip end title={r?.name ?? `Rune ${id}`} card={r?.desc && <span className="mt-2 block">{r.desc}</span>}>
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

function Panel({ title, children, accent }: { title: string; children: ReactNode; accent?: boolean }) {
  return (
    <section className="card p-4">
      <h3 className={`cap mb-3 text-xs font-bold ${accent ? "text-gold" : "text-label"}`}>{title}</h3>
      {children}
    </section>
  );
}

function Step({ label, children, name, sub, wide, extra }: { label: string; children: ReactNode; name: string; sub?: string; wide?: boolean; extra?: ReactNode }) {
  return (
    <li className={`flex flex-col gap-1.5 ${wide ? "w-28" : "w-[4.9rem]"}`}>
      <span className="cap text-[10px] font-bold text-label">{label}</span>
      <span className="flex h-12 items-center gap-1">{children}</span>
      <span className="text-xs leading-tight text-ink">{name}</span>
      {sub && <span className="text-[11px] leading-tight text-mute">{sub}</span>}
      {extra}
    </li>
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
  damage: ["More damage", "tint-gold", "text-gold"],
  safe: ["Safer", "tint-label", "text-label"],
  option: ["Also played", "tint-label", "text-label"],
} as const;

/** The swaps of a slot, right under its item: a small icon and when to take it. */
function Swaps({ swaps }: { swaps: Swap[] }) {
  return swaps.map((w) => (
    <span key={w.kind} className={`mt-0.5 flex items-center gap-1 rounded-lg py-1 pl-1.5 pr-0.5 ${KIND[w.kind][1]}`}>
      <ItemIcon id={w.item} size={22} />
      <span className={`text-[10px] font-bold leading-tight ${KIND[w.kind][2]}`}>{KIND[w.kind][0]}</span>
    </span>
  ));
}

/** The one build we recommend, left to right in buying order, with the conditions that change a slot. */
function BuildCard({ build }: { build: Build }) {
  const steps = [...(build.boots ? [["Boots", build.boots] as const] : []), ...build.slots.map((s, i) => [`Item ${i + 1}`, s] as const)];
  const notes = steps.flatMap(([label, s]) => [
    ...(s.adapted ? [{ label, item: s.item, title: "For this comp", tone: "text-gold", text: s.adapted }] : []),
    ...s.swaps.map((w) => ({ label, item: w.item, title: KIND[w.kind][0], tone: KIND[w.kind][2], text: w.text })),
  ]);
  return (
    <section className="card overflow-hidden">
      <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 pt-4">
        <h3 className="text-xl font-black tracking-tight">Recommended <span className="grad-text">build</span></h3>
        <p className="text-xs text-mute">What high-elo players buy, in order, adjusted to this enemy comp</p>
      </header>
      <ol className="flex flex-wrap items-start gap-x-3 gap-y-5 px-5 pb-5 pt-4">
        {build.starter && (
          <Step label="Start" wide name={stack(build.starter.items).map(([id, k]) => `${k > 1 ? `${k}× ` : ""}${itemName(id)}`).join(" + ")} sub={`${pct(build.starter.share, 0)} play`}>
            {stack(build.starter.items).map(([id, k]) => (
              <span key={id} className="relative inline-flex">
                <ItemIcon id={id} size={30} />
                {k > 1 && <span aria-hidden className="absolute -bottom-1 -right-1 rounded bg-deep px-1 text-[10px] font-bold leading-4 ring-1 ring-line">{k}</span>}
              </span>
            ))}
          </Step>
        )}
        {steps.map(([label, s]) => (
          <Step key={label} label={label} name={itemName(s.item)} sub={s.adapted ? "For this comp" : s.share !== undefined ? `${pct(s.share, 0)} play` : undefined} extra={<Swaps swaps={s.swaps} />}>
            <ItemIcon id={s.item} size={label === "Item 1" ? 52 : 46} className={s.adapted ? "ring-2 ring-gold shadow-[0_0_18px_-2px_var(--color-gold)]" : "ring-1 ring-white/10"} />
          </Step>
        ))}
      </ol>
      {notes.length > 0 && (
        <div className="border-t border-white/10 bg-black/20 px-5 py-3.5">
          <h4 className="cap text-[10px] font-bold text-label">When to change it</h4>
          <ul className="mt-2 space-y-2">
            {notes.map((x, i) => (
              <li key={i} className="flex items-center gap-2.5 text-sm">
                <span className="w-12 shrink-0 text-xs font-semibold text-mute">{x.label}</span>
                <ItemIcon id={x.item} size={28} />
                <span className="leading-snug">
                  <span className={`font-bold ${x.tone}`}>{x.title}</span> <span className="font-semibold">→ {itemName(x.item)}</span>
                  <span className="block text-xs text-mute">{x.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

const VERDICT_SHORT = {
  favoured: ["Favoured", "text-ally"], even: ["Even", "text-ink"], hard: ["Hard", "text-enemy"], unknown: ["–", "text-mute"],
} as const;

/** One headline number of the summary card. */
function Stat({ label, value, tone = "text-ink" }: { label: string; value: string; tone?: string }) {
  return (
    <div>
      <dt className="cap text-[10px] font-bold text-label">{label}</dt>
      <dd className={`glow-text mt-0.5 text-2xl font-black sm:text-3xl tracking-tight ${tone}`}>{value}</dd>
    </div>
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
  return (
    <div className="space-y-4">
      <div className="card flex flex-wrap items-center gap-x-8 gap-y-4 p-5">
        <div className="flex items-center gap-4">
          <span className="btn-grad rounded-[22px] p-[3px]"><Icon kind="champion" id={championId} alt="" size={72} className="block rounded-[19px]" /></span>
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{championName} <span className="grad-text">{ROLE_NAME[role]}</span></h2>
            <p className="mt-1 flex flex-wrap gap-1.5 text-xs">
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-semibold text-ink">Patch {patchName(patch)}</span>
              <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-mute">High elo</span>
              <LowSample games={data.games} />
            </p>
          </div>
        </div>
        <dl className="flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-8">
          <Stat label="Win rate" value={pct(data.winRate)} tone={data.winRate >= 0.5 ? "text-ally" : "text-enemy"} />
          <Stat label="Games" value={n(data.games)} />
          <Stat label="This lane" value={VERDICT_SHORT[style.verdict][0]} tone={VERDICT_SHORT[style.verdict][1]} />
        </dl>
        <nav aria-label="Role" className="flex flex-wrap gap-1 rounded-full bg-black/40 p-1 ring-1 ring-white/10 xl:ml-auto">
          {ROLES.filter((r) => roles.includes(r)).map((r) => (
            <Link key={r} href={roleHref(r)} scroll={false} aria-current={r === role ? "true" : undefined}
              className={`rounded-full px-4 py-1.5 text-xs font-bold ${r === role ? "btn-grad" : "text-mute hover:text-ink"}`}>
              {ROLE_NAME[r]}
            </Link>
          ))}
        </nav>
      </div>

      <div className="grid gap-x-8 gap-y-6 xl:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <BuildCard build={build} />

          <Matchups style={style} />
        </div>

        <div className="space-y-6">
          <Panel title="Runes">
            <ul className="space-y-4">
              {data.runes.slice(0, 2).map((o, i) => (
                <li key={i} className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <RuneIcon id={o.keystone} size={40} />
                    {o.perks.map((p) => <RuneIcon key={p} id={p} size={26} />)}
                    <span aria-hidden className="mx-1 h-5 w-px bg-line" />
                    {o.perks2.map((p) => <RuneIcon key={p} id={p} size={24} />)}
                  </div>
                  <p className="text-sm">{rune(o.keystone)?.name} · {rune(o.secondary)?.name} <span className="text-mute">· {o.shards.map(shard).join(", ")}</span></p>
                  <StatLine s={o} />
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Summoner spells">
            <ul className="space-y-3">
              {data.spells.slice(0, 2).map((o, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="flex gap-1">{o.spells.map((s) => <SpellIcon key={s} id={s} size={32} />)}</span>
                  <span><span className="block text-sm">{o.spells.map((s) => spell(s)?.name).join(" + ")}</span><StatLine s={o} /></span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Skill order">
            <ul className="space-y-3">
              {data.skillOrder.slice(0, 2).map((o, i) => (
                <li key={i} className="space-y-1.5">
                  <span className="flex items-center gap-2.5">
                    {maxOrder(o.order).map((k, j) => (
                      <span key={k} className="flex items-center gap-2.5">
                        {j > 0 && <span aria-hidden className="text-mute">›</span>}
                        <AbilityIcon championId={championId} k={k} />
                      </span>
                    ))}
                  </span>
                  <StatLine s={o} />
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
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
