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

const TAG: Record<string, string> = { healers: "Healer", tanks: "Tank", assassins: "Assassin", heavyCC: "HeavyCC", allyTanks: "Tank", allyHeavyCC: "HeavyCC" };
/** feature -> [reason when above average, reason when below]. Same wording as comp_model.py. */
const LABELS: Record<string, [string, string]> = {
  enemyAPShare: ["magic damage", "physical damage"], healers: ["healers", "few healers"], tanks: ["tanks", "few tanks"],
  assassins: ["assassins", "few assassins"], heavyCC: ["heavy crowd control", "little crowd control"],
  ranged: ["ranged champions", "few ranged champions"],
  allyAPShare: ["your team deals mostly magic damage", "your team deals mostly physical damage"],
  allyTanks: ["your team has tanks", "your team has no tank"],
  allyHeavyCC: ["your team has heavy crowd control", "your team has little crowd control"],
};

const logit = (p: number) => Math.log(Math.min(Math.max(p, 0.01), 0.99) / (1 - Math.min(Math.max(p, 0.01), 0.99)));

/**
 * How much this game's teams raise each item's play rate for this champion-role, best lift first.
 * `allies`: your 4 teammates. Left out (team unknown), the ally traits stay at their average and move nothing.
 */
export function compLifts(model: CompModel, data: Pick<RealRole, "group" | "itemRates">, enemies: ChampInfo[], profiles: Profiles, allies?: ChampInfo[]): Lift[] {
  const weights = model.groups[data.group ?? ""]?.items;
  if (!weights || !data.itemRates || !(enemies.length || allies?.length)) return [];
  const ranged = new Set(model.ranged);
  const mates = allies ?? [];
  const ap = (team: ChampInfo[]) => (team.length ? team.reduce((s, c) => s + (profiles[c.id]?.apShare ?? 0.5), 0) / team.length : 0.5);
  const tagged = (team: ChampInfo[], f: string) => team.filter((c) => profiles[c.id]?.tags.includes(TAG[f]));
  const byName: Record<string, number> = {
    enemyAPShare: ap(enemies), healers: tagged(enemies, "healers").length, tanks: tagged(enemies, "tanks").length,
    assassins: tagged(enemies, "assassins").length, heavyCC: tagged(enemies, "heavyCC").length,
    ranged: enemies.filter((e) => ranged.has(Number(e.key))).length,
    allyAPShare: ap(mates), allyTanks: tagged(mates, "allyTanks").length, allyHeavyCC: tagged(mates, "allyHeavyCC").length,
  };
  // A side we know nothing about sits at the average: it moves no item.
  const known = (f: string) => (f.startsWith("ally") ? !!allies?.length : enemies.length > 0);
  const z = model.features.map((f, i) => (known(f) ? ((byName[f] ?? model.mean[i]) - model.mean[i]) / model.std[i] : 0));
  const out: Lift[] = [];
  for (const [id, w] of Object.entries(weights)) {
    const base = data.itemRates[id];
    if (!base) continue; // never recommend an item this champion does not build
    const contrib = w.map((x, i) => x * z[i]);
    const p = 1 / (1 + Math.exp(-(logit(base) + contrib.reduce((a, b) => a + b, 0))));
    const top = contrib.reduce((best, c, i) => (Math.abs(c) > Math.abs(contrib[best]) ? i : best), 0);
    const f = model.features[top];
    const more = z[top] > 0;
    const because = contrib[top] ? (LABELS[f]?.[more ? 0 : 1] ?? null) : null;
    const side = f.startsWith("ally") ? mates : enemies;
    const champions = more && TAG[f] ? tagged(side, f).map((c) => c.name) : [];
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
  /** Median minute the 1st, 2nd... item is finished. */
  pace?: number[];
  /** Median minute the boots are finished. */
  bootsAt?: number | null;
  /** Finished item -> [component, minutes before the item is finished], for the components most players buy on the way. */
  parts?: Record<string, [number, number][]>;
  vs: Record<string, RoleBuild["vs"][string] & { byLaneState?: Foe["byLaneState"]; firstBack?: FirstBack }>;
  firstBack?: FirstBack;
  gameState?: { lead: number; shifts: Shift[] } & Partial<Record<"ahead" | "even" | "behind", Record<"secondItem" | "thirdItem", { games: number; picks: { item: number; games: number; share: number }[] }>>>;
};

/* ---------- First back ---------- */

export type BackState = "even" | "kill" | "death";
/** What players buy on their first back, by kill state (data: analyze.py first_back). */
export type FirstBack = Partial<Record<BackState, { games: number; minute: number; picks: { items: number[]; games: number; share: number }[] }>>;
export type BackPlan = { state: BackState; items: number[]; share: number; games: number; minute: number; /** Set when the pick is measured against this lane opponent. */ vs?: string };

/** One purchase per state: the lane matchup's own pick when it has enough games, else the champion's usual one. */
export function firstBackPlan(role: FirstBack | undefined, foe?: { name: string; firstBack?: FirstBack }): BackPlan[] {
  return (["even", "kill", "death"] as const).flatMap((state) => {
    // A matchup replaces the usual pick only when it is clear: the same purchase 5+ times and in 30%+ of its first backs.
    const m = foe?.firstBack?.[state];
    const own = m && m.picks[0].games >= 5 && m.picks[0].share >= 0.3 ? m : undefined;
    const src = own ?? role?.[state];
    const pick = src?.picks[0];
    return pick ? [{ state, items: pick.items, share: pick.share, games: src.games, minute: src.minute, ...(own && { vs: foe!.name }) }] : [];
  });
}

/* ---------- Lane going well / badly ---------- */

/** An item whose share as 2nd or 3rd buy differs by 10+ points between ahead and behind (data: analyze.py game_state). */
export type Shift = {
  item: number; slot: "secondItem" | "thirdItem"; aheadShare: number; behindShare: number;
  favoredWhen: "ahead" | "behind"; aheadGames: number; behindGames: number;
};
/** Below this many purchases on the favoured side, a shift is noise. */
export const MIN_SHIFT_BUYS = 10;

/** The strongest switches when ahead and when behind, at most `n` each, one entry per item. */
export function laneSwing(shifts: Shift[] | undefined, n = 2): Record<"ahead" | "behind", Shift[]> {
  const out = { ahead: [] as Shift[], behind: [] as Shift[] };
  const seen = new Set<number>();
  for (const s of shifts ?? []) {
    const buys = s.favoredWhen === "ahead" ? s.aheadShare * s.aheadGames : s.behindShare * s.behindGames;
    // two-proportion z-test: the gap must be 2+ standard errors, as for the comp model's slopes
    const pool = (s.aheadShare * s.aheadGames + s.behindShare * s.behindGames) / (s.aheadGames + s.behindGames);
    const se = Math.sqrt(pool * (1 - pool) * (1 / s.aheadGames + 1 / s.behindGames));
    const z = se ? Math.abs(s.aheadShare - s.behindShare) / se : 0;
    if (buys < MIN_SHIFT_BUYS || z < 2 || seen.has(s.item) || out[s.favoredWhen].length >= n) continue;
    seen.add(s.item);
    out[s.favoredWhen].push(s);
  }
  return out;
}

export type Style = "aggressive" | "safe";

/** A reason to buy another item in this slot. */
export type Swap = { item: number; kind: "ahead" | "behind" | "comp" | "ally" | "damage" | "safe" | "option"; text: string };
export type BuildSlot = { item: number; share?: number; /** Why this comp pushes the item up. */ adapted?: string; swaps: Swap[]; boots?: boolean };
export type Build = { starter?: RoleBuild["starter"][number]; boots?: BuildSlot; slots: BuildSlot[] };

/** Lift (in play-rate points) from which an item counts as "for this comp". Same threshold as the data session. */
export const MIN_LIFT = 0.03;
const SLOTS = 5;
/** A second choice is shown from this play rate. */
const MIN_ALT = 0.2;
const pct = (x: number) => `${Math.round(x * 100)}%`;

/**
 * The one build we recommend: what high-elo players buy, in buying order, adjusted to the enemy comp.
 * Slots 2 and 3 come from real purchase order (gameState); a slot gets a swap only when the data shows a real change.
 * `offense(item)` is 0..1, the share of the item's stats that are damage: it names an alternative "more damage" or "safer".
 * `boots`: pass recommend()'s list (comp-matched boots first) to adapt the boots too.
 * `antiHeal(item)`: true for Grievous Wounds items. The effect does not stack, so such a slot gets an "ally has it" swap.
 */
export function bestBuild(data: RealRole, lifts: Lift[], offense: (item: number) => number, boots: (RoleBuild["boots"][number] & { matched?: string })[] = data.boots, antiHeal: (item: number) => boolean = () => false): Build {
  const pool = data.items?.length ? data.items : (data.core[0]?.items ?? []).map((item) => ({ item, share: data.core[0].share }));
  const firsts = data.firstItem?.length ? data.firstItem : pool.slice(0, 1);
  const bootIds = new Set(data.boots.map((b) => b.item));
  const lifted = new Map(lifts.filter((l) => l.lift >= MIN_LIFT && !bootIds.has(l.item)).map((l) => [l.item, l]));
  const slots: BuildSlot[] = [];
  const has = (id: number) => slots.some((c) => c.item === id) || bootIds.has(id);
  const alt = (main: number, other: { item: number; share: number } | undefined, verb: string): Swap[] => {
    if (!other || other.share < MIN_ALT) return [];
    const d = offense(other.item) - offense(main);
    return [{ item: other.item, kind: d > 0 ? "damage" : d < 0 ? "safe" : "option", text: `${pct(other.share)} of players ${verb} instead` }];
  };

  if (firsts[0]) slots.push({ item: firsts[0].item, share: firsts[0].share, swaps: alt(firsts[0].item, firsts[1], "open with it") });
  // 2nd and 3rd: the item bought most often in that position, all lane states together.
  for (const pos of ["secondItem", "thirdItem"] as const) {
    const count = new Map<number, number>();
    let total = 0;
    for (const st of ["ahead", "even", "behind"] as const) {
      const g = data.gameState?.[st]?.[pos];
      total += g?.games ?? 0;
      for (const o of g?.picks ?? []) count.set(o.item, (count.get(o.item) ?? 0) + o.games);
    }
    const best = [...count].filter(([id]) => !has(id)).sort((x, y) => y[1] - x[1])[0];
    if (!best || slots.length !== (pos === "secondItem" ? 1 : 2)) break;
    slots.push({ item: best[0], share: best[1] / total, swaps: [] });
  }
  // Then what this comp pushes up (at most two), after the most played items left.
  const adapted = [...lifted.values()].filter((l) => !has(l.item)).slice(0, 2);
  for (const o of pool) if (slots.length < SLOTS - adapted.length && !has(o.item) && !lifted.has(o.item)) slots.push({ item: o.item, share: o.share, swaps: [] });
  for (const l of adapted) if (slots.length < SLOTS) slots.push({ item: l.item, share: pool.find((o) => o.item === l.item)?.share, swaps: [] });
  for (const c of slots) {
    const l = lifted.get(c.item);
    const who = l?.champions.length ? `: ${l.champions.join(", ")}` : "";
    if (l) c.adapted = `${pct(l.base)} → ${pct(l.p)} of players against this comp${l.because ? ` (${l.because}${who})` : ""}`;
  }
  // Lane state: an item clearly favoured when ahead or behind becomes a swap on its slot.
  const swing = laneSwing(data.gameState?.shifts, 9);
  const lead = (data.gameState?.lead ?? 1000).toLocaleString("en-US");
  for (const k of ["ahead", "behind"] as const) {
    for (const x of swing[k]) {
      const slot = slots[x.slot === "secondItem" ? 1 : 2];
      if (!slot || slot.item === x.item || bootIds.has(x.item) || slot.swaps.some((w) => w.kind === k)) continue;
      const [mine, other] = k === "ahead" ? [x.aheadShare, x.behindShare] : [x.behindShare, x.aheadShare];
      slot.swaps.push({ item: x.item, kind: k, text: `${pct(mine)} of players buy it here when ${lead}+ gold ${k}, ${pct(other)} when ${k === "ahead" ? "behind" : "ahead"}` });
    }
  }

  // An alternative that is already bought later in the build is not an alternative.
  for (const c of slots) c.swaps = c.swaps.filter((w) => w.kind === "ahead" || w.kind === "behind" || !slots.some((o) => o.item === w.item));
  for (const c of slots) {
    const other = antiHeal(c.item) && pool.find((o) => !has(o.item) && !antiHeal(o.item));
    if (other) c.swaps.push({ item: other.item, kind: "ally", text: "Anti-heal does not stack: if a teammate already has it, buy this instead" });
  }
  // Boots: the most played pair stays the pick; a pair that fits this comp is a swap, not the default.
  const b = [...boots].sort((x, y) => y.share - x.share)[0];
  const fit = boots.find((o) => o.matched && o.item !== b?.item);
  const pair: BuildSlot | undefined = b && { item: b.item, share: b.share, adapted: b.matched, boots: true,
    swaps: fit ? [{ item: fit.item, kind: "comp", text: fit.matched! }] : alt(b.item, boots.find((o) => !o.when && o.item !== b.item), "take these") };
  return { starter: data.starter[0], boots: pair, slots };
}

/** One purchase. `into`: the finished item this component goes into. `slot`: set on the purchase that finishes an item. */
export type Step = { item: number; gold: number; /** Median minute players make this purchase. */ at: number; into?: number; slot?: BuildSlot };

/**
 * Every purchase of the build in the order players really make them, items mixed: a component of item 1,
 * the boots, then the end of item 1... Each finished item is placed at the minute players finish their Nth item,
 * each component as long before it as players buy it. `gold(item)` is the item's full price.
 */
export function buildSteps(build: Build, data: Pick<RealRole, "pace" | "bootsAt" | "parts">, gold: (item: number) => number): Step[] {
  const pace = data.pace ?? [];
  const timed: { t: number; step: Step }[] = [];
  const add = (s: BuildSlot, t: number) => {
    const parts = data.parts?.[s.item] ?? [];
    for (const [id, lead] of parts) timed.push({ t: t - lead, step: { item: id, gold: gold(id), at: t - lead, into: s.item } });
    timed.push({ t, step: { item: s.item, gold: Math.max(0, gold(s.item) - parts.reduce((sum, [id]) => sum + gold(id), 0)), at: t, slot: s } });
  };
  // Past the measured pace (long games are rare): about one item every 6 minutes.
  build.slots.forEach((s, k) => add(s, pace[k] ?? (pace.at(-1) ?? 10) + 6 * (k - pace.length + 1)));
  if (build.boots) add(build.boots, data.bootsAt ?? (pace[0] ?? 10) + 1);
  return timed.sort((a, b) => a.t - b.t).map((x) => x.step);
}

/* ---------- Lane plan ---------- */

/** Editorial sheet of a champion (data/sheets.json). Ratings are 1 to 5. */
export type Kit = { kind: string; danger: string; when: string; notes: string[]; jungle?: string; early: number; kill: number; scaling: number };
export type Tip = { kind: "wave" | "danger" | "team" | "jungle" | "win"; title: string; text: string };
type Who = { id: string; name: string };

/**
 * How to play the lane, from who is in it on both sides: what to do with the wave, the main threat, your partner,
 * their jungler, and who wins late. Rules are lane fundamentals applied to each champion's kit (sheets) and
 * measured profile; they are advice, not statistics.
 * shortcut: one wave rule per lane from champion archetypes, no per-pair exceptions; upgrade with measured
 * lane states (gold at 10 by matchup) when the data session ships them.
 */
/** When and where a jungler gets a first lane kill (data: analyze.py gank_profile). Minutes are decimal. */
export type Ganks = { games: number; firstKill: number | null; before4: number; lanes: Record<"TOP" | "MIDDLE" | "BOTTOM", number>; byKeystone?: Record<string, Ganks> };
const clock = (min: number) => `${Math.floor(min)}:${String(Math.round((min % 1) * 60)).padStart(2, "0")}`;
const LANE_OF: Partial<Record<Role, "TOP" | "MIDDLE" | "BOTTOM">> = { TOP: "TOP", MIDDLE: "MIDDLE", BOTTOM: "BOTTOM", UTILITY: "BOTTOM" };
/** Kayn's keystone gives away his form: burst runes for Shadow Assassin (orbs from ranged champions), Conqueror for Rhaast (melee). */
const KAYN_BLUE = [8128, 8369, 8112, 9923], KAYN_RED = 8010;

export type LaneCtx = {
  me: Who; role: Role; mate?: Who; laners: Who[];
  /** `keystone`: the rune id read from the live game, when there is one. */
  jungler?: Who & { keystone?: number };
  kit: (id: string) => Kit | undefined; profiles: Profiles; ranged: (id: string) => boolean;
  partnerLine?: string; ganks?: (id: string) => Ganks | undefined; runeName?: (id: number) => string | undefined;
};

export function lanePlan({ me, role, mate, laners, jungler, kit, profiles, ranged, partnerLine, ganks, runeName }: LaneCtx): Tip[] {
  const tips: Tip[] = [];
  const tags = (c: Who) => profiles[c.id]?.tags ?? [];
  const kind = (c: Who) => kit(c.id)?.kind ?? "";
  const engage = (c: Who) => !ranged(c.id) && (/engage|hook|div/i.test(kind(c)) || (tags(c).includes("HeavyCC") && tags(c).includes("Tank")));
  const poke = (c: Who) => ranged(c.id) && /poke|artillery|bully|control|zone|burst.*mage|pick mage/i.test(kind(c));
  const avg = (team: Who[], k: "early" | "scaling") => team.reduce((sum, c) => sum + (kit(c.id)?.[k] ?? 3), 0) / Math.max(1, team.length);
  const ours = [me, ...(mate ? [mate] : [])];
  const bot = role === "BOTTOM" || role === "UTILITY";
  const level2 = bot ? "the first wave and three melee minions of the second" : "the first wave and one melee minion of the second";

  if (role !== "JUNGLE" && laners.length) {
    const ourPoke = ours.find(poke), ourEngage = ours.find(engage);
    const theirPoke = laners.find(poke), theirEngage = laners.find(engage);
    const early = avg(ours, "early") - avg(laners, "early");
    if (ourPoke && theirEngage && !(ourEngage && theirPoke)) {
      tips.push({ kind: "wave", title: "Push the wave", text: `Keep the wave on their side so ${ourPoke.name} can hit ${theirEngage.name} under tower. ${theirEngage.name} cannot engage through a big wave: the minions and your range do the work. Ward the river first, a pushed lane is open to ganks.` });
    } else if (ourEngage && theirPoke) {
      tips.push({ kind: "wave", title: "Fight for the push", text: `Do not let ${theirPoke.name} shove you under tower: from there they hit you for free and take plates. Push hard from the first wave, reach level 2 first (${level2}), and ${ourEngage.name} gets an engage window before they can poke.` });
    } else if (theirEngage) {
      tips.push({ kind: "wave", title: "Hold the wave near your tower", text: `${theirEngage.name} needs you far from your tower to engage. Let the wave come to you, last-hit, and only step up when their engage is on cooldown.` });
    } else if (early <= -1) {
      tips.push({ kind: "wave", title: "Give up the push", text: `Their lane is stronger early. Let them push, farm near your tower, and do not trade until you have your key levels or items.` });
    } else if (early >= 1) {
      tips.push({ kind: "wave", title: "Push for level 2", text: `Your lane is stronger early. Push the first waves, reach level 2 first (${level2}) and trade the moment you get it.` });
    } else {
      tips.push({ kind: "wave", title: "Match their push", text: `The lane is even early. Keep the wave in the middle: push when they push so you are never stuck under tower, and trade when their main spell is on cooldown.` });
    }
    const threat = [...laners].sort((x, y) => (kit(y.id)?.kill ?? 0) - (kit(x.id)?.kill ?? 0))[0];
    const k = kit(threat.id);
    if (k) tips.push({ kind: "danger", title: `${threat.name}: ${k.danger}`, text: `Dangerous ${k.when}. ${(k.notes[1] ?? "").split(/(?<=\.)\s/)[0]}` });
    if (partnerLine) tips.push({ kind: "team", title: `With ${mate?.name ?? "your partner"}`, text: partnerLine });
    const late = avg(ours, "scaling") - avg(laners, "scaling");
    if (late >= 1) tips.push({ kind: "win", title: "You outscale", text: "A quiet lane is a win for you. Do not force fights early: farm, stay alive, and the game comes to you." });
    else if (late <= -1) tips.push({ kind: "win", title: "They outscale", text: "You need a lead before the mid game. Look for kills, plates and dragons early: an even lane favours them." });
  }
  if (jungler) {
    const all = ganks?.(jungler.id);
    // The rune's own numbers when it has 30+ games, else the champion's.
    const g = (jungler.keystone !== undefined && all?.byKeystone?.[jungler.keystone]) || all;
    const rune = jungler.keystone !== undefined ? runeName?.(jungler.keystone) : undefined;
    const lines: string[] = [];
    if (jungler.id === "Kayn" && jungler.keystone !== undefined && role !== "JUNGLE") {
      const list = (cs: Who[]) => cs.map((c) => c.name).join(" and ");
      const far = ours.filter((c) => ranged(c.id)), close = ours.filter((c) => !ranged(c.id));
      if (KAYN_BLUE.includes(jungler.keystone)) lines.push(`${rune ?? "This rune"} means Shadow Assassin: he fills his form by hitting ranged champions${far.length ? `, and ${list(far)} ${far.length > 1 ? "are" : "is"} ranged. Expect him in your lane early` : ", so your melee lane is not his first target"}.`);
      if (jungler.keystone === KAYN_RED) lines.push(`${rune ?? "Conqueror"} means Rhaast: he fills his form by hitting melee champions${close.length ? `, and ${list(close)} ${close.length > 1 ? "are" : "is"} melee. Expect him in your lane early` : ", so your ranged lane is not his first target"}.`);
    }
    if (g?.firstKill) {
      lines.push(`In ${g.games.toLocaleString("en-US")} high-elo games${g !== all && rune ? ` with ${rune}` : ""}, his first kill in a lane comes around ${clock(g.firstKill)}, and before 4:00 in ${pct(g.before4)} of games.`);
      const lane = LANE_OF[role];
      if (lane) {
        // Bot lane holds two of the four laners: half of all early kills there is the norm, a quarter for a solo lane.
        const share = g.lanes[lane], norm = lane === "BOTTOM" ? 0.5 : 0.25;
        lines.push(`${pct(share)} of his early kills are in your lane${share >= norm * 1.12 ? ", more than the usual share: you are a favourite target" : share <= norm * 0.88 ? ", less than the usual share: he looks elsewhere first" : ", the usual share"}.`);
      }
      if (lane) lines.push(`Have a ward in the river by ${clock(Math.max(1.5, g.firstKill - 1))}${g.before4 >= 0.25 ? "; his earliest gank can come from 2:45, once he is level 3" : ""}.`);
    }
    const sheet = kit(jungler.id)?.jungle;
    if (sheet) lines.push(sheet);
    if (lines.length) tips.push({ kind: "jungle", title: `Their jungler: ${jungler.name}${rune ? ` · ${rune}` : ""}`, text: lines.join(" ") });
  }
  return tips;
}

/* ---------- Matchups ---------- */

export type Player = { champ: ChampInfo; role?: Role; /** Rune id from the live game. */ keystone?: number };
export type Verdict = "favoured" | "even" | "hard" | "unknown";
type LaneItem = { secondItem: number; games: number; of: number };
/** One enemy, with what we measured against them. Lane opponents first, then the jungler, then the rest. */
export type Foe = {
  champ: ChampInfo;
  role?: Role;
  keystone?: number;
  where: "lane" | "jungle" | "other";
  verdict: Verdict;
  games?: number;
  winRate?: number;
  /** Second item bought most often when ahead / behind in this matchup. */
  byLaneState?: { ahead?: LaneItem; behind?: LaneItem };
  firstBack?: FirstBack;
};
export type Playstyle = {
  /** Over the lane opponents together. */
  verdict: Verdict;
  lean: Style;
  foes: Foe[];
  /** How to play with your lane partner (bot lane only). */
  partner?: string;
  /** Your lane partner (bot lane only). */
  mate?: ChampInfo;
};

const BOT: Role[] = ["BOTTOM", "UTILITY"];
/** Below this many games a matchup win rate is noise: no verdict. */
export const MIN_MATCHUP_GAMES = 10;
const verdictOf = (games: number, winRate: number | null): Verdict =>
  winRate === null || games < MIN_MATCHUP_GAMES ? "unknown" : winRate > 0.52 ? "favoured" : winRate < 0.48 ? "hard" : "even";

export function playstyle(me: Player, allies: Player[], enemies: Player[], vs: RealRole["vs"], profiles: Profiles): Playstyle {
  const role = me.role;
  const inLane = (p: Player) => !!role && !!p.role && (BOT.includes(role) ? BOT.includes(p.role) : p.role === role);
  const laners = enemies.filter(inLane);
  const partner = role && BOT.includes(role) ? allies.find((a) => a.champ.id !== me.champ.id && inLane(a)) : undefined;
  const jungler = role === "JUNGLE" ? undefined : enemies.find((e) => e.role === "JUNGLE");

  const foe = (e: Player, where: Foe["where"]): Foe => {
    const m = vs[e.champ.key];
    return { champ: e.champ, role: e.role, keystone: e.keystone, where, verdict: verdictOf(m?.games ?? 0, m?.winRate ?? null), ...(m && { games: m.games, winRate: m.winRate, byLaneState: m.byLaneState, firstBack: m.firstBack }) };
  };
  const foes = [
    ...laners.map((e) => foe(e, "lane")),
    ...(jungler ? [foe(jungler, "jungle")] : []),
    ...enemies.filter((e) => !laners.includes(e) && e !== jungler).map((e) => foe(e, "other")),
  ];

  // Without roles (manual comp with few picks) every enemy counts toward the verdict.
  const known = (laners.length ? foes.filter((f) => f.where === "lane") : foes).filter((f) => (f.games ?? 0) >= MIN_MATCHUP_GAMES);
  const games = known.reduce((s, f) => s + f.games!, 0);
  const verdict = verdictOf(games, games ? known.reduce((s, f) => s + f.winRate! * f.games!, 0) / games : null);

  let line: string | undefined;
  if (partner) {
    const t = profiles[partner.champ.id]?.tags ?? [];
    const n = partner.champ.name;
    line = t.includes("HeavyCC") ? `Play around ${n}'s engage: be in range to follow up the moment it lands.`
      : t.includes("Healer") ? `${n} keeps you healthy: trade often, long lanes are yours.`
      : partner.champ.tags.includes("Marksman") ? `${n} is your win condition: keep them alive first, look for plays second.`
      : `Trade at the same time as ${n}: two spell rotations together win the lane.`;
  }

  const dangers = [...laners, ...(jungler ? [jungler] : [])].filter((e) => (profiles[e.champ.id]?.tags ?? []).some((t) => t === "Assassin" || t === "HeavyCC")).length;
  const lean: Style = verdict === "favoured" ? "aggressive" : verdict === "hard" ? "safe" : dangers >= 2 ? "safe" : "aggressive";
  return { verdict, lean, foes, ...(line && { partner: line }), ...(partner && { mate: partner.champ }) };
}
