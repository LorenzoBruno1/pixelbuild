// Pure: two build paths (aggressive / safe) adapted to the enemy comp, and how to play the lane.
// Tested in plan.test.ts. No I/O: data comes in as arguments.
import type { ChampInfo, Role, RoleBuild } from "./recommend";

/** Measured in real games by the data session (data/builds/_profiles.json), keyed by champion id. */
export type Profile = { apShare: number; tags: string[] };
export type Profiles = Record<string, Profile | undefined>;

/* ---------- Comp model: port of predict() in comp_model.py ---------- */

export type CompModel = {
  features: string[];
  mean: number[];
  std: number[];
  /** Champion keys with attack range >= 350. */
  ranged: number[];
  groups: Record<string, { items: Record<string, number[]> } | undefined>;
};
export type Lift = { item: number; base: number; p: number; lift: number; because: string | null; champions: string[] };

const TAG: Record<string, string> = { healers: "Healer", tanks: "Tank", assassins: "Assassin", heavyCC: "HeavyCC" };
const LABELS: Record<string, string> = {
  enemyAPShare: "magic damage", healers: "healers", tanks: "tanks", assassins: "assassins",
  heavyCC: "heavy crowd control", ranged: "ranged champions",
};
const logit = (p: number) => Math.log(Math.min(Math.max(p, 0.01), 0.99) / (1 - Math.min(Math.max(p, 0.01), 0.99)));

/** How much this enemy comp raises each item's play rate for this champion-role, best lift first. */
export function compLifts(model: CompModel, data: Pick<RealRole, "group" | "itemRates">, enemies: ChampInfo[], profiles: Profiles): Lift[] {
  const weights = model.groups[data.group ?? ""]?.items;
  if (!weights || !data.itemRates || !enemies.length) return [];
  const prof = enemies.map((e) => profiles[e.id]);
  const ranged = new Set(model.ranged);
  const count = (f: string) => prof.filter((p) => p?.tags.includes(TAG[f])).length;
  const traits = [
    prof.reduce((s, p) => s + (p?.apShare ?? 0.5), 0) / prof.length,
    count("healers"), count("tanks"), count("assassins"), count("heavyCC"),
    enemies.filter((e) => ranged.has(Number(e.key))).length,
  ];
  const z = traits.map((t, i) => (t - model.mean[i]) / model.std[i]);
  const out: Lift[] = [];
  for (const [id, w] of Object.entries(weights)) {
    const base = data.itemRates[id];
    if (!base) continue; // never recommend an item this champion does not build
    const contrib = w.map((x, i) => x * z[i]);
    const p = 1 / (1 + Math.exp(-(logit(base) + contrib.reduce((a, b) => a + b, 0))));
    const top = contrib.reduce((best, c, i) => (Math.abs(c) > Math.abs(contrib[best]) ? i : best), 0);
    const f = model.features[top];
    const more = z[top] > 0;
    const because = contrib[top] ? (more ? LABELS[f] : f === "enemyAPShare" ? "physical damage" : `few ${LABELS[f]}`) : null;
    const champions = TAG[f] && more ? enemies.filter((e) => profiles[e.id]?.tags.includes(TAG[f])).map((e) => e.name) : [];
    out.push({ item: Number(id), base, p, lift: p - base, because, champions });
  }
  return out.sort((a, b) => b.lift - a.lift);
}

/* ---------- Two build paths ---------- */

type Stat = { games: number; winRate: number; share: number };
/** Fields the real data adds on top of the V1 contract. */
export type RealRole = RoleBuild & {
  firstItem?: (Stat & { item: number })[];
  items?: (Stat & { item: number })[];
  group?: string;
  itemRates?: Record<string, number>;
};

export type Style = "aggressive" | "safe";
export type PathItem = { item: number; share?: number; winRate?: number; games?: number; adapted?: string };
export type BuildPath = {
  style: Style;
  starter?: RoleBuild["starter"][number];
  boots?: RoleBuild["boots"][number];
  items: PathItem[];
};

/** Lift (in play-rate points) from which an item counts as "for this comp". Same threshold as the data session. */
export const MIN_LIFT = 0.03;
const PATH_LENGTH = 4;

/**
 * Splits what high-elo players build into an aggressive and a safe path.
 * `offense(item)` is 0..1: the share of the item's stats that are damage (from Data Dragon).
 * shortcut: style comes from item stats, not from how games were actually played;
 * upgrade when the data session clusters real build archetypes.
 */
export function twoBuilds(data: RealRole, lifts: Lift[], offense: (item: number) => number): BuildPath[] {
  const pool = data.items?.length ? data.items : (data.core[0]?.items ?? []).map((item) => ({ item, share: data.core[0].share, games: data.core[0].games, winRate: data.core[0].winRate }));
  const firsts = data.firstItem?.length ? data.firstItem : pool.slice(0, 1);
  const bootIds = new Set(data.boots.map((b) => b.item));
  const lifted = new Map(lifts.filter((l) => l.lift >= MIN_LIFT).map((l) => [l.item, l]));
  // Half damage, half defence (Zhonya, Rylai) counts as safe.
  const fits = (style: Style, item: number) => (style === "aggressive" ? offense(item) > 0.5 : offense(item) <= 0.5);
  // Aggressive wants the most damage, safe the least; popularity breaks ties.
  const best = <T extends { share: number }>(opts: T[], style: Style, score: (o: T) => number, minShare: number) => {
    const real = opts.filter((o) => o.share >= minShare);
    const sign = style === "aggressive" ? 1 : -1;
    return [...(real.length ? real : opts)].sort((a, b) => sign * (score(b) - score(a)) || b.share - a.share)[0];
  };
  const mean = (ids: number[]) => ids.reduce((s, i) => s + offense(i), 0) / Math.max(1, ids.length);

  const paths = (["aggressive", "safe"] as Style[]).map((style): BuildPath => {
    const first = best(firsts, style, (o) => offense(o.item), 0.1);
    const chosen: PathItem[] = first ? [{ ...first }] : [];
    const has = (id: number) => chosen.some((c) => c.item === id) || bootIds.has(id);
    // What this comp pushes up, if it suits the style (at most two, strongest first).
    const adapted = [...lifted.values()].filter((l) => !has(l.item) && fits(style, l.item)).slice(0, 2);
    // Then the most played items of that style, then anything popular.
    const rest = pool.filter((o) => !has(o.item) && !lifted.has(o.item));
    const fill = [...rest.filter((o) => fits(style, o.item)), ...rest.filter((o) => !fits(style, o.item))];
    for (const o of fill) if (chosen.length < PATH_LENGTH - adapted.length) chosen.push({ ...o });
    for (const l of adapted) {
      const stat = pool.find((o) => o.item === l.item);
      const pct = (x: number) => `${Math.round(x * 100)}%`;
      const who = l.champions.length ? `: ${l.champions.join(", ")}` : "";
      chosen.push({ item: l.item, ...stat, adapted: `${pct(l.base)} → ${pct(l.p)} of players against this comp${l.because ? ` (${l.because}${who})` : ""}` });
    }
    return {
      style,
      starter: best(data.starter, style, (o) => mean(o.items), 0.1),
      boots: best(data.boots, style, (o) => offense(o.item), 0.05),
      items: chosen,
    };
  });
  const same = (a: BuildPath, b: BuildPath) => a.boots?.item === b.boots?.item && a.items.map((i) => i.item).join() === b.items.map((i) => i.item).join();
  return same(paths[0], paths[1]) ? [paths[0]] : paths;
}

/* ---------- Playstyle for this lane ---------- */

export type Player = { champ: ChampInfo; role?: Role };
export type Playstyle = {
  verdict: "favoured" | "even" | "hard" | "unknown";
  lean: Style;
  /** Lane opponents with their matchup numbers when we have them. */
  matchups: { name: string; games?: number; winRate?: number }[];
  lines: string[];
};

const BOT: Role[] = ["BOTTOM", "UTILITY"];

function threat(c: ChampInfo, p: Profile | undefined, partner?: string): string {
  const tags = p?.tags ?? [];
  const n = c.name;
  if (tags.includes("Assassin")) return `${n} kills in one rotation after level 6: keep your escape for them and don't push without vision.`;
  if (tags.includes("HeavyCC") && (tags.includes("Tank") || c.tags.includes("Support") || c.tags.includes("Tank")))
    return `${n} has hard engage: stay out of range when your Flash is down${partner ? `, and don't stand next to ${partner}` : ""}.`;
  if (tags.includes("Healer")) return `${n} heals back poke: short trades are wasted, commit to all-ins or wait for anti-heal.`;
  if (tags.includes("Tank")) return `${n} wins long fights: trade short and step back before the second rotation.`;
  if (tags.includes("HeavyCC")) return `${n} sets up kills with crowd control: dodge the key spell, then trade while it is down.`;
  if (c.tags.includes("Marksman")) return `${n} out-scales with items: take your trades in the first levels, before the first back.`;
  if (c.tags.includes("Mage")) return `${n} pokes from range: move sideways in the wave and fight when the main spell is down.`;
  return `${n} wants extended trades: fight around your cooldowns, not theirs.`;
}

export function playstyle(me: Player, allies: Player[], enemies: Player[], vs: RoleBuild["vs"], profiles: Profiles): Playstyle {
  const role = me.role;
  const inLane = (p: Player) => !!role && !!p.role && (BOT.includes(role) ? BOT.includes(p.role) : p.role === role);
  const laners = enemies.filter(inLane);
  const partner = role && BOT.includes(role) ? allies.find((a) => a.champ.id !== me.champ.id && inLane(a)) : undefined;
  const jungler = role === "JUNGLE" ? undefined : enemies.find((e) => e.role === "JUNGLE");
  // Without roles (manual comp with few picks) we can still read the matchup numbers.
  const faced = laners.length ? laners : enemies;

  const matchups = faced.map((e) => ({ name: e.champ.name, ...(vs[e.champ.key] && { games: vs[e.champ.key].games, winRate: vs[e.champ.key].winRate }) }));
  const known = matchups.filter((m) => (m.games ?? 0) >= 10);
  const games = known.reduce((s, m) => s + m.games!, 0);
  const wr = games ? known.reduce((s, m) => s + m.winRate! * m.games!, 0) / games : null;
  const verdict = wr === null ? "unknown" : wr > 0.52 ? "favoured" : wr < 0.48 ? "hard" : "even";

  const lines: string[] = [];
  for (const e of laners) lines.push(threat(e.champ, profiles[e.champ.id], partner?.champ.name));
  if (partner) {
    const t = profiles[partner.champ.id]?.tags ?? [];
    const n = partner.champ.name;
    lines.push(
      t.includes("HeavyCC") ? `Play around ${n}'s engage: be in range to follow up the moment it lands.`
      : t.includes("Healer") ? `${n} keeps you healthy: trade often, long lanes are yours.`
      : partner.champ.tags.includes("Marksman") ? `${n} is your win condition: keep them alive first, look for plays second.`
      : `Trade at the same time as ${n}: two spell rotations together win the lane.`,
    );
  }
  if (jungler) {
    const t = profiles[jungler.champ.id]?.tags ?? [];
    if (t.includes("Assassin") || t.includes("HeavyCC"))
      lines.push(`${jungler.champ.name} ganks hard: keep the wave on your side when you don't see them on the map.`);
  }

  const dangers = [...laners, ...(jungler ? [jungler] : [])].filter((e) => (profiles[e.champ.id]?.tags ?? []).some((t) => t === "Assassin" || t === "HeavyCC")).length;
  const lean: Style = verdict === "favoured" ? "aggressive" : verdict === "hard" ? "safe" : dangers >= 2 ? "safe" : "aggressive";
  return { verdict, lean, matchups, lines };
}
