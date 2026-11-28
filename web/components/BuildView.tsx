import Link from "next/link";
import type { ReactNode } from "react";
import { LOW_SAMPLE, ROLES, type Role } from "@/lib/recommend";
import { laneSwing, type BuildPath, type Playstyle, type RealRole } from "@/lib/plan";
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
  return games < LOW_SAMPLE ? <span className="cap ml-1.5 bg-enemy/15 px-1 text-[10px] text-enemy">Low sample</span> : null;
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
    <section>
      <h3 className={`cap inline-block px-3 py-1.5 text-sm font-bold ${accent ? "bg-gold text-night" : "bg-panel text-ink"}`}>{title}</h3>
      <div className="border-t border-gold/40 pt-3">{children}</div>
    </section>
  );
}

function Step({ label, children, name, sub, wide }: { label: string; children: ReactNode; name: string; sub?: string; wide?: boolean }) {
  return (
    <li className={`flex flex-col gap-1.5 ${wide ? "w-28" : "w-[4.75rem]"}`}>
      <span className="cap text-[11px] font-bold text-mute">{label}</span>
      <span className="flex h-12 items-center gap-1">{children}</span>
      <span className="text-xs leading-tight text-ink">{name}</span>
      {sub && <span className="text-[11px] leading-tight text-mute">{sub}</span>}
    </li>
  );
}

const STYLE_NAME = { aggressive: "Aggressive", safe: "Safe" } as const;
const STYLE_NOTE = { aggressive: "More damage: for lanes you can win", safe: "More survival: for lanes you must not lose" } as const;

/** One build, left to right: start, boots, then items in buying order. */
function PathStrip({ path, suggested, solo }: { path: BuildPath; suggested: boolean; solo: boolean }) {
  const adapted = path.items.filter((i) => i.adapted);
  return (
    <section className={`bg-night ring-1 ${suggested ? "ring-gold/60" : "ring-line"}`}>
      <header className="flex flex-wrap items-center gap-x-3 border-b border-line">
        <h3 className={`cap px-3 py-1.5 text-base font-bold ${suggested ? "bg-gold text-night" : "bg-panel text-ink"}`}>{solo ? "Main build" : STYLE_NAME[path.style]}</h3>
        {!solo && <p className="text-xs text-mute">{STYLE_NOTE[path.style]}</p>}
        {suggested && !solo && <p className="cap ml-auto px-3 text-[11px] font-bold text-gold">Suggested for this lane</p>}
      </header>
      <ol className="flex flex-wrap items-start gap-x-3 gap-y-4 p-3 sm:p-4">
        {path.starter && (
          <Step label="Start" wide name={path.starter.items.map(itemName).join(" + ")} sub={`${pct(path.starter.share, 0)} play`}>
            {path.starter.items.map((id, i) => <ItemIcon key={i} id={id} size={30} />)}
          </Step>
        )}
        {path.boots && (
          <Step label="Boots" name={itemName(path.boots.item)} sub={`${pct(path.boots.share, 0)} play`}>
            <ItemIcon id={path.boots.item} size={44} />
          </Step>
        )}
        {path.items.map((it, i) => (
          <Step key={it.item} label={i === 0 ? "First item" : `Item ${i + 1}`} name={itemName(it.item)}
            sub={it.adapted ? "For this comp" : it.share !== undefined ? `${pct(it.share, 0)} play` : undefined}>
            <ItemIcon id={it.item} size={i === 0 ? 48 : 44} className={it.adapted ? "ring-2 ring-gold" : ""} />
          </Step>
        ))}
      </ol>
      {adapted.length > 0 && (
        <ul className="border-t border-line px-3 py-2 text-sm sm:px-4">
          {adapted.map((it) => (
            <li key={it.item}><span className="font-semibold text-gold-hi">{itemName(it.item)}</span> <span className="text-mute">{it.adapted}</span></li>
          ))}
        </ul>
      )}
    </section>
  );
}

const SIDE = {
  ahead: ["Lane going well", "up on your lane opponent", "ring-ally/50", "text-ally"],
  behind: ["Lane going badly", "down on your lane opponent", "ring-enemy/50", "text-enemy"],
} as const;
const SLOT = { secondItem: "2nd item", thirdItem: "3rd item" } as const;

/** What high-elo players switch to when their lane is won or lost: a plan to read before the game. */
function LaneSwing({ data }: { data: RealRole }) {
  const swing = laneSwing(data.gameState?.shifts);
  const sides = (["ahead", "behind"] as const).filter((k) => swing[k].length);
  if (!sides.length) return null;
  const lead = n(data.gameState!.lead);
  return (
    <section className="bg-night ring-1 ring-line">
      <h3 className="cap border-b border-line px-3 py-1.5 text-base font-bold">If your lane goes well, or badly</h3>
      <div className="grid gap-3 p-3 sm:grid-cols-2 sm:p-4">
        {sides.map((k) => {
          const [title, sub, ring, tone] = SIDE[k];
          return (
            <div key={k} className={`p-3 ring-1 ${ring}`}>
              <p className={`cap text-sm font-bold ${tone}`}>{title}</p>
              <p className="text-xs text-mute">{lead}+ gold {sub} when you buy the item</p>
              <ul className="mt-3 space-y-3">
                {swing[k].map((x) => {
                  const [mine, other] = k === "ahead" ? [x.aheadShare, x.behindShare] : [x.behindShare, x.aheadShare];
                  return (
                    <li key={x.item} className="flex items-center gap-2.5">
                      <ItemIcon id={x.item} size={36} />
                      <span className="text-sm leading-snug">
                        <span className="font-semibold">{itemName(x.item)}</span> <span className="text-mute">as {SLOT[x.slot]}</span>
                        <span className="block text-xs text-mute">
                          <span className={`font-semibold ${tone}`}>{pct(mine, 0)}</span> of players, against {pct(other, 0)} when {k === "ahead" ? "behind" : "ahead"}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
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
  championId, championName, patch, role, data, roles, roleHref, paths, style,
}: {
  /** Data Dragon id, e.g. "Kaisa": used for the ability icons. */
  championId: string;
  championName: string;
  patch: string;
  role: Role;
  data: RealRole;
  roles: Role[];
  roleHref: (r: Role) => string;
  paths: BuildPath[];
  style: Playstyle;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="cap text-2xl font-bold leading-none sm:text-3xl">{championName} build</h2>
          <p className="mt-1 text-sm text-mute">
            Patch {patch} · {n(data.games)} high-elo games · {pct(data.winRate)} win rate<LowSample games={data.games} />
          </p>
        </div>
        <nav aria-label="Role" className="flex flex-wrap gap-1">
          {ROLES.filter((r) => roles.includes(r)).map((r) => (
            <Link key={r} href={roleHref(r)} scroll={false} aria-current={r === role ? "true" : undefined}
              className={`cap px-2.5 py-1 text-xs font-bold ring-1 ${r === role ? "bg-gold text-night ring-gold" : "text-mute ring-line hover:text-ink"}`}>
              {ROLE_NAME[r]}
            </Link>
          ))}
        </nav>
      </div>

      <div className="grid gap-x-8 gap-y-6 xl:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          {paths.map((p) => <PathStrip key={p.style} path={p} solo={paths.length === 1} suggested={paths.length === 1 || p.style === style.lean} />)}

          <LaneSwing data={data} />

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
    <div className="space-y-5 bg-night px-5 py-8 ring-1 ring-line">
      <h2 className="cap text-2xl font-bold">{championName}: no build data yet</h2>
      <p className="mt-2 max-w-prose text-mute">
        We&apos;re still collecting high-elo games for {championName}. The teams are live; the build will show here as soon as we have enough games.
      </p>
      {children}
    </div>
  );
}
