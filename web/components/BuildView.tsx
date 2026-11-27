import Link from "next/link";
import type { ReactNode } from "react";
import { LOW_SAMPLE, ROLES, type Picks, type Reason, type Role } from "@/lib/recommend";
import { abilities, item, rune, shard, spell } from "@/lib/dd";
import { Icon } from "./Icon";
import { Tip } from "./Tip";

const ROLE_NAME: Record<Role, string> = { TOP: "Top", JUNGLE: "Jungle", MIDDLE: "Mid", BOTTOM: "Bot", UTILITY: "Support" };
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
const n = (x: number) => x.toLocaleString("en-US");
const itemName = (id: number) => item(id)?.name ?? `Item ${id}`;

function ItemIcon({ id, size = 32, className = "" }: { id: number; size?: number; className?: string }) {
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
    <Tip title={sp?.name ?? `Spell ${id}`} aside={sp?.cd ? `${sp.cd}s cooldown` : undefined} card={sp?.desc && <span className="mt-2 block">{sp.desc}</span>}>
      <Icon kind="spell" id={sp?.id ?? id} alt={sp?.name ?? ""} size={size} tip />
    </Tip>
  );
}

/** A champion ability (Q, W, E or R) with its key in the corner. */
function AbilityIcon({ championId, k, size = 34 }: { championId: string; k: string; size?: number }) {
  const a = abilities(championId)["QWER".indexOf(k)];
  if (!a) return <span className="cap text-base font-bold">{k}</span>;
  return (
    <Tip title={`${k} · ${a.name}`} aside={a.cd ? `${a.cd}s` : undefined} card={<span className="mt-2 block">{a.desc}</span>}>
      <span className="relative inline-flex">
        <Icon kind="ability" id={`${championId}${k}`} alt={`${k}: ${a.name}`} size={size} tip />
        <span aria-hidden className="cap absolute -bottom-1 -right-1 bg-deep px-1 text-[11px] font-bold leading-4 text-ink ring-1 ring-line">{k}</span>
      </span>
    </Tip>
  );
}

function Items({ ids, size = 32 }: { ids: number[]; size?: number }) {
  return (
    <span className="flex shrink-0 items-center gap-1.5">
      {ids.map((id, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden className="text-mute">›</span>}
          <ItemIcon id={id} size={size} />
        </span>
      ))}
    </span>
  );
}

function LowSample({ games }: { games: number }) {
  return games < LOW_SAMPLE ? <span className="cap ml-1.5 bg-enemy/15 px-1 text-[10px] text-enemy">Low sample</span> : null;
}

type Stat = { games: number; winRate: number; share?: number };
function Stats({ s }: { s: Stat }) {
  return (
    <dl className="grid shrink-0 grid-cols-3 gap-3 text-right text-sm sm:w-52">
      <div><dt className="sr-only">Win rate</dt><dd className="font-semibold text-ink">{pct(s.winRate)}</dd></div>
      <div><dt className="sr-only">Played by</dt><dd className="text-mute">{s.share !== undefined ? pct(s.share, 0) : "–"}</dd></div>
      <div><dt className="sr-only">Games</dt><dd className="text-mute">{n(s.games)}<LowSample games={s.games} /></dd></div>
    </dl>
  );
}

/** Tags the most played option and, when it differs and has enough games, the best win rate. */
function tagsFor<T extends Stat>(opts: T[]) {
  const mostPlayed = opts.reduce((a, b) => ((b.share ?? 0) > (a.share ?? 0) ? b : a), opts[0]);
  const solid = opts.filter((o) => o.games >= LOW_SAMPLE);
  const best = solid.reduce<T | undefined>((a, b) => (!a || b.winRate > a.winRate ? b : a), undefined);
  return (o: T) => [o === mostPlayed && "Most played", best && best !== mostPlayed && o === best && "Best win rate"].filter(Boolean) as string[];
}

function Row({ left, stat, tags = [], note }: { left: ReactNode; stat: Stat; tags?: string[]; note?: ReactNode }) {
  return (
    <li className="flex flex-col gap-2 border-t border-line py-3 first:border-t-0 sm:flex-row sm:items-center sm:gap-4">
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {left}
          {tags.map((t) => <span key={t} className="cap bg-ally/12 px-1.5 text-[11px] text-ally">{t}</span>)}
        </div>
        {note && <p className="text-sm text-mute">{note}</p>}
      </div>
      <Stats s={stat} />
    </li>
  );
}

function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section id={id}>
      <div className="flex items-center justify-between border-b border-gold/40">
        <h3 className="cap bg-panel px-3 py-1.5 text-sm font-bold text-ink">{title}</h3>
        <div aria-hidden className="cap hidden w-52 grid-cols-3 gap-3 px-3 text-right text-[11px] text-mute sm:grid">
          <span>Win rate</span><span>Played</span><span>Games</span>
        </div>
      </div>
      <ul className="px-1 sm:px-3">{children}</ul>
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
  championId, championName, patch, picks, reasons, roles, roleHref,
}: {
  /** Data Dragon id, e.g. "Kaisa": used for the ability icons. */
  championId: string;
  championName: string;
  patch: string;
  picks: Picks;
  reasons: Reason[];
  roles: Role[];
  roleHref: (r: Role) => string;
}) {
  const d = picks.data;
  const starter = d.starter[0];
  const rush = picks.active.find((a) => a.rush);
  const firstItem = rush?.item ?? d.core[0]?.items[0];
  const coreTag = tagsFor(d.core), runeTag = tagsFor(d.runes), starterTag = tagsFor(d.starter);

  return (
    <div className="space-y-4">
      {/* First buy: the lower-third the page is built around. */}
      <div className="lock-in flex flex-col bg-night ring-1 ring-gold/60 sm:flex-row">
        <div className="cap flex items-center bg-gold px-3 py-1 text-base font-bold text-night sm:w-36 sm:px-4 sm:py-2 sm:text-xl">Buy first</div>
        <div className="flex flex-1 flex-col gap-3 px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:px-4">
          {starter && (
            <div className="flex items-center gap-3">
              <span className="sm:hidden"><Items ids={starter.items} size={44} /></span><span className="hidden sm:block"><Items ids={starter.items} size={56} /></span>
              <div className="text-sm"><p className="cap text-lg font-bold leading-tight sm:text-2xl">{starter.items.map(itemName).join(" + ")}</p><p className="text-mute">{pct(starter.winRate)} · {pct(starter.share, 0)} start this</p></div>
            </div>
          )}
          {firstItem && (
            <>
              <span aria-hidden className="cap text-sm text-gold sm:text-base">then</span>
              <div className="flex items-center gap-3">
                <ItemIcon id={firstItem} size={56} className="size-11 sm:size-14" />
                <div className="text-sm">
                  <p className="cap text-lg font-bold leading-tight sm:text-2xl">{itemName(firstItem)}</p>
                  <p className="text-mute">{rush ? rush.reason : "First core item"}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3 pt-2">
        <div>
          <h2 className="cap text-2xl font-bold leading-none sm:text-3xl">{championName} build</h2>
          <p className="mt-1 text-sm text-mute">
            Patch {patch} · {n(d.games)} high-elo games · {pct(d.winRate)} win rate
          </p>
        </div>
        <nav aria-label="Role" className="flex flex-wrap gap-1">
          {ROLES.filter((r) => roles.includes(r)).map((r) => (
            <Link key={r} href={roleHref(r)} scroll={false} aria-current={r === picks.role ? "true" : undefined}
              className={`cap px-2.5 py-1 text-xs font-bold ring-1 ${r === picks.role ? "bg-gold text-night ring-gold" : "text-mute ring-line hover:text-ink"}`}>
              {ROLE_NAME[r]}
            </Link>
          ))}
        </nav>
      </div>

      <div className="gap-x-10 xl:columns-2 [&>*]:mb-5 [&>*]:break-inside-avoid">
      <section aria-label="Why">
        <h3 className="cap inline-block bg-gold px-3 py-1.5 text-sm font-bold text-night">Why, for this game</h3>
        {reasons.length ? (
          <ul className="divide-y divide-line border-t border-gold/40 px-1 sm:px-3">
            {reasons.map((r, i) => (
              <li key={i} className="flex flex-wrap items-baseline gap-x-2 py-2 text-[15px]">
                <span className="text-ink">{r.text}</span>
                {r.champions.length > 0 && <span className="text-sm text-mute">({r.champions.join(", ")})</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="border-t border-gold/40 px-1 py-3 text-[15px] text-mute sm:px-3">Nothing in this comp calls for a change: the standard build holds.</p>
        )}
      </section>

      <Section title="Starting items">
        {d.starter.map((o, i) => (
          <Row key={i} left={<><Items ids={o.items} /><span className="text-sm">{o.items.map(itemName).join(" + ")}</span></>} stat={o} tags={starterTag(o)} />
        ))}
      </Section>

      <Section title="Boots">
        {picks.boots.map((o, i) => (
          <Row key={i} left={<><Items ids={[o.item]} /><span className="text-sm">{itemName(o.item)}</span></>} stat={o}
            tags={o.matched ? ["Fits this game"] : []} note={o.matched} />
        ))}
      </Section>

      <Section title="Core build">
        {d.core.map((o, i) => (
          <Row key={i} left={<><Items ids={o.items} /><span className="text-sm">{o.items.map(itemName).join(" › ")}</span></>} stat={o} tags={coreTag(o)} />
        ))}
      </Section>


      <Section title="Situational">
        {picks.active.map((o) => (
          <Row key={o.item} left={<><Items ids={[o.item]} /><span className="text-sm">{itemName(o.item)}</span></>}
            stat={o} tags={[o.rush ? "Rush" : "Fits this game"]}
            note={<>{o.reason} · <span className="text-ink">+{(o.deltaWinRate * 100).toFixed(1)} pts</span> when bought</>} />
        ))}
        {picks.other.map((o) => (
          <Row key={o.item} left={<><Items ids={[o.item]} /><span className="text-sm text-ink/80">{itemName(o.item)}</span></>}
            stat={o} note={`${o.reason}. Not needed against this comp.`} />
        ))}
      </Section>

      <Section title="Runes">
        {d.runes.map((o, i) => (
          <Row key={i} stat={o} tags={runeTag(o)}
            left={
              <div className="flex flex-wrap items-center gap-2">
                <RuneIcon id={o.keystone} size={40} />
                {o.perks.map((p) => <RuneIcon key={p} id={p} size={26} />)}
                <span aria-hidden className="mx-1 h-5 w-px bg-line" />
                {o.perks2.map((p) => <RuneIcon key={p} id={p} size={24} />)}
                <span className="w-full text-sm sm:w-auto">
                  {rune(o.keystone)?.name} · {rune(o.secondary)?.name} · <span className="text-mute">{o.shards.map(shard).join(", ")}</span>
                </span>
              </div>
            } />
        ))}
      </Section>

        <Section title="Summoner spells">
          {d.spells.map((o, i) => (
            <Row key={i} stat={o}
              left={<span className="flex items-center gap-2">{o.spells.map((s) => <SpellIcon key={s} id={s} size={30} />)}<span className="text-sm">{o.spells.map((s) => spell(s)?.name).join(" + ")}</span></span>} />
          ))}
        </Section>
        <Section title="Skill order">
          {d.skillOrder.map((o, i) => (
            <Row key={i} stat={o}
              left={
                <span className="flex items-center gap-2.5">
                  {maxOrder(o.order).map((k, j) => (
                    <span key={k} className="flex items-center gap-2.5">
                      {j > 0 && <span aria-hidden className="text-mute">›</span>}
                      <AbilityIcon championId={championId} k={k} />
                    </span>
                  ))}
                </span>
              }
              note={<span className="font-mono text-xs tracking-[0.2em] text-mute" aria-label={`Levels 1 to 18: ${[...o.order].join(" ")}`}>{o.order}</span>} />
          ))}
        </Section>

      {picks.matchups.length > 0 && (
        <section aria-label="Matchups">
          <h3 className="cap inline-block bg-panel px-3 py-1.5 text-sm font-bold">Against these opponents</h3>
          <ul className="divide-y divide-line border-t border-gold/40 px-1 sm:px-3">
            {picks.matchups.map((m) => (
              <li key={m.championId} className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-[15px]">
                <span>{m.note}</span>
                <span className="text-sm text-mute">{pct(m.winRate)} in {n(m.games)} games<LowSample games={m.games} /></span>
              </li>
            ))}
          </ul>
        </section>
      )}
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
