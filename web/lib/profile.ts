import type { Lang } from "./i18n";
import type { Match, MatchPlayer } from "./riot";

export type Rated = MatchPlayer & { score: number; place: number; tag: string };

/**
 * How much each number counts in the score. Damage, gold, farm, objectives, vision and damage taken are read against what
 * the player's role usually brings (a support is not asked to deal a carry's damage or to farm, a top laner is not asked
 * to ward like a support, a jungler is expected on the dragons).
 */
const WEIGHTS = { kda: 0.2, kp: 0.12, dmg: 0.25, gold: 0.08, cs: 0.07, obj: 0.08, lane: 0.05, vision: 0.05, tank: 0.1 };
const SUPPORT: typeof WEIGHTS = { kda: 0.22, kp: 0.25, dmg: 0.12, gold: 0.04, cs: 0, obj: 0.04, lane: 0.03, vision: 0.25, tank: 0.05 };
/** Each role's usual share of its team's total, for the numbers read against the role (farm and objectives: measured on 59 solo games, December 2026). */
const ROLE_SHARE: Record<"dmg" | "gold" | "cs" | "obj" | "vision" | "tank", Record<string, number>> = {
  dmg: { TOP: 0.22, JUNGLE: 0.17, MIDDLE: 0.27, BOTTOM: 0.25, UTILITY: 0.09 },
  gold: { TOP: 0.21, JUNGLE: 0.2, MIDDLE: 0.22, BOTTOM: 0.23, UTILITY: 0.14 },
  cs: { TOP: 0.24, JUNGLE: 0.23, MIDDLE: 0.24, BOTTOM: 0.245, UTILITY: 0.05 },
  obj: { TOP: 0.19, JUNGLE: 0.39, MIDDLE: 0.17, BOTTOM: 0.2, UTILITY: 0.05 },
  vision: { TOP: 0.13, JUNGLE: 0.2, MIDDLE: 0.13, BOTTOM: 0.14, UTILITY: 0.4 },
  tank: { TOP: 0.27, JUNGLE: 0.26, MIDDLE: 0.17, BOTTOM: 0.14, UTILITY: 0.16 },
};
const SHARED = ["dmg", "gold", "cs", "obj", "vision", "tank"] as const;
type Shared = (typeof SHARED)[number];
/** The player's own amount of each number read as a team share. Farm counts lane and jungle; objectives are the damage dealt to towers and epic monsters. */
const amount = (p: MatchPlayer, k: Shared) =>
  k === "cs" ? (p.totalMinionsKilled ?? 0) + (p.neutralMinionsKilled ?? 0)
  : Number(p[({ dmg: "totalDamageDealtToChampions", gold: "goldEarned", obj: "damageDealtToObjectives", vision: "visionScore", tank: "totalDamageTaken" } as const)[k]] ?? 0);
const teamTotal = (ps: MatchPlayer[], p: MatchPlayer, k: Shared) => Math.max(1, ps.reduce((s, q) => s + (q.teamId === p.teamId ? amount(q, k) : 0), 0));
/** Points per standard deviation, and the fixed bonus or penalty of the result: spread like DPM's scores (about 11 points around the mean, measured again with the nine numbers). */
const SCALE = 17, RESULT = 3;
const ordinal = (n: number) => `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`;

/**
 * Our game score, 1 to 99: each player's KDA, kill participation and lane phase, and their team share of damage, gold,
 * farm, objectives, vision and damage taken against their role's usual share, compared with the nine other players of the same game (how far above
 * or below the average), plus 3 for a win and minus 3 for a loss. 50 is an average game. The best of the winners is
 * tagged MVP, the best of the losers ACE.
 */
/** Each player's numbers as the score reads them, and the game's average and spread for each: what the score compares. */
function gameStats(ps: MatchPlayer[]) {
  const kills = (p: MatchPlayer) => Math.max(1, ps.reduce((s, q) => s + (q.teamId === p.teamId ? q.kills : 0), 0));
  const raw = ps.map((p) => {
    const role = ROLE_SHARE.dmg[p.teamPosition] ? p.teamPosition : "MIDDLE";
    const r: Record<ScoreKey, number> = {
      kda: Math.min(10, (p.kills + p.assists) / Math.max(1, p.deaths)),
      kp: (p.kills + p.assists) / kills(p),
      // Riot's own flag: 1 when the player came out of the laning phase clearly ahead in gold and experience.
      lane: p.challenges?.laningPhaseGoldExpAdvantage ?? 0,
      dmg: 0, gold: 0, cs: 0, obj: 0, vision: 0, tank: 0,
    };
    // Share of the team's total against the role's usual share (1 = what the role usually brings), capped so one wild number cannot carry a game.
    for (const k of SHARED) r[k] = Math.min(2.5, amount(p, k) / teamTotal(ps, p, k) / ROLE_SHARE[k][role]);
    // A support does not farm: theirs reads as the usual share, so it neither counts for them nor blurs the others' comparison.
    if (role === "UTILITY") r.cs = 1;
    return r;
  });
  const keys = Object.keys(WEIGHTS) as ScoreKey[];
  const stat = Object.fromEntries(keys.map((k) => {
    const mean = raw.reduce((s, r) => s + r[k], 0) / raw.length;
    return [k, { mean, std: Math.sqrt(raw.reduce((s, r) => s + (r[k] - mean) ** 2, 0) / raw.length) }];
  })) as Record<ScoreKey, { mean: number; std: number }>;
  return { raw, keys, stat };
}
export type ScoreKey = keyof typeof WEIGHTS;
/** `share`: the player's share of the team total and `usual` the role's usual share, for the numbers read against the role. */
export type ScorePart = { key: ScoreKey; value: number; mean: number; weight: number; /** Points this number adds to (or takes from) 50. */ points: number; share?: number; usual?: number };
export const RESULT_POINTS = RESULT;

/** How one player's score is made: 50, plus or minus each number's points, plus 3 for a win or minus 3 for a loss, kept within 1 and 99. */
export function scoreParts(ps: MatchPlayer[], puuid: string): { parts: ScorePart[]; result: number; score: number } | null {
  const i = ps.findIndex((p) => p.puuid === puuid);
  if (i < 0) return null;
  const { raw, keys, stat } = gameStats(ps);
  const p = ps[i], w = p.teamPosition === "UTILITY" ? SUPPORT : WEIGHTS;
  const role = ROLE_SHARE.dmg[p.teamPosition] ? p.teamPosition : "MIDDLE";
  const parts = keys.map((k) => {
    const part: ScorePart = { key: k, value: raw[i][k], mean: stat[k].mean, weight: w[k], points: stat[k].std ? (SCALE * w[k] * (raw[i][k] - stat[k].mean)) / stat[k].std : 0 };
    if (k !== "kda" && k !== "kp" && k !== "lane") { part.usual = ROLE_SHARE[k][role]; part.share = amount(p, k) / teamTotal(ps, p, k); }
    return part;
  });
  const result = p.win ? RESULT : -RESULT;
  return { parts, result, score: Math.round(Math.min(99, Math.max(1, 50 + parts.reduce((s, x) => s + x.points, 0) + result))) };
}

export function rate(ps: MatchPlayer[]): Rated[] {
  const { raw, keys, stat } = gameStats(ps);
  const scores = ps.map((p, i) => {
    const w = p.teamPosition === "UTILITY" ? SUPPORT : WEIGHTS;
    const z = keys.reduce((s, k) => s + (stat[k].std ? (w[k] * (raw[i][k] - stat[k].mean)) / stat[k].std : 0), 0);
    return Math.round(Math.min(99, Math.max(1, 50 + SCALE * z + (p.win ? RESULT : -RESULT))));
  });
  const order = scores.map((s, i) => [s, i]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
  const best = (win: boolean) => order.find((i) => ps[i].win === win);
  return ps.map((p, i) => {
    const place = order.indexOf(i) + 1;
    return { ...p, score: scores[i], place, tag: i === best(true) ? "MVP" : i === best(false) ? "ACE" : ordinal(place) };
  });
}

/** One finished game seen from one player. `teams`: the player's team, then the other one. */
export type Line = {
  id: string; queue: number; end: number; minutes: number; remake: boolean; win: boolean;
  me: Rated; foe?: Rated; teams: [Rated[], Rated[]]; objectives: [Record<string, number>, Record<string, number>];
  /** Champions each side banned (my team first), in pick order. Empty for modes without bans or games cached before we kept them. */
  bans: [number[], number[]];
  cs: number; kp: number;
};

const LANES = ["TOP", "JUNGLE", "MIDDLE", "BOTTOM", "UTILITY"];
export function lineOf(m: Match, puuid: string): Line | null {
  const ps = rate(m.info.participants).sort((a, b) => LANES.indexOf(a.teamPosition) - LANES.indexOf(b.teamPosition));
  const me = ps.find((p) => p.puuid === puuid);
  if (!me) return null;
  const mine = ps.filter((p) => p.teamId === me.teamId), theirs = ps.filter((p) => p.teamId !== me.teamId);
  const teamKills = mine.reduce((n, p) => n + p.kills, 0);
  const taken = (mineSide: boolean) => {
    const t = m.info.teams?.find((t) => (t.teamId === me.teamId) === mineSide);
    return Object.fromEntries(Object.entries(t?.objectives ?? {}).map(([k, v]) => [k, v.kills]));
  };
  const banned = (mineSide: boolean) =>
    [...(m.info.teams?.find((t) => (t.teamId === me.teamId) === mineSide)?.bans ?? [])].sort((a, b) => a.pickTurn - b.pickTurn).map((b) => b.championId).filter((id) => id > 0);
  return {
    id: m.metadata.matchId, queue: m.info.queueId, me, win: me.win,
    end: m.info.gameEndTimestamp ?? m.info.gameCreation + m.info.gameDuration * 1000,
    minutes: m.info.gameDuration / 60,
    remake: me.gameEndedInEarlySurrender || m.info.gameDuration < 300,
    foe: me.teamPosition ? theirs.find((p) => p.teamPosition === me.teamPosition) : undefined,
    teams: [mine, theirs], objectives: [taken(true), taken(false)], bans: [banned(true), banned(false)],
    cs: me.totalMinionsKilled + me.neutralMinionsKilled,
    kp: teamKills ? (me.kills + me.assists) / teamKills : 0,
  };
}

export type Tally = { games: number; wins: number; k: number; d: number; a: number; cs: number; minutes: number };
const add = (t: Tally, l: Line) => {
  t.games++; t.wins += +l.win; t.k += l.me.kills; t.d += l.me.deaths; t.a += l.me.assists; t.cs += l.cs; t.minutes += l.minutes;
};
const zero = (): Tally => ({ games: 0, wins: 0, k: 0, d: 0, a: 0, cs: 0, minutes: 0 });
export const kda = (t: { k: number; d: number; a: number }) => (t.k + t.a) / Math.max(1, t.d);

/** Totals over the games, and per champion (most played first). Remakes count for nothing. */
export function summarize(lines: Line[]) {
  const all = zero(), champs = new Map<number, Tally>();
  for (const l of lines) {
    if (l.remake) continue;
    add(all, l);
    if (!champs.has(l.me.championId)) champs.set(l.me.championId, zero());
    add(champs.get(l.me.championId)!, l);
  }
  return { all, champs: [...champs].map(([championId, t]) => ({ championId, ...t })).sort((a, b) => b.games - a.games || b.wins - a.wins) };
}

/** "30 min ago", or "il y a 30 min" in French. */
export function ago(ms: number, now: number, lang: Lang = "en") {
  const m = Math.max(1, Math.round((now - ms) / 60_000));
  const span = m < 60 ? `${m} min` : m < 60 * 24 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} ${lang === "fr" ? "j" : "d"}`;
  return lang === "fr" ? `il y a ${span}` : `${span} ago`;
}

const RANK_TIERS = ["IRON", "BRONZE", "SILVER", "GOLD", "PLATINUM", "EMERALD", "DIAMOND"], RANK_DIVS = ["IV", "III", "II", "I"];
/** Ladder points (100 per division, 400 per tier, as in lib/lp) one score point is worth: 25 points above an average game reads one tier up. */
const RANK_STEP = 16;
/** Where Grandmaster and Challenger start on the ladder (Master starts at 2800): about 600 and 1100 LP. */
const GM_AT = 3400, CHALL_AT = 3900;
export type Deserved = { /** On the ladder of lib/lp. */ v: number; tier: string; division: string };
/** A ladder value as a tier and division, apex tiers included. */
export function rankOf(v: number): Deserved {
  const x = Math.max(0, Math.round(v));
  if (x >= 2800) return { v: x, tier: x >= CHALL_AT ? "CHALLENGER" : x >= GM_AT ? "GRANDMASTER" : "MASTER", division: "" };
  return { v: x, tier: RANK_TIERS[Math.floor(x / 400)], division: RANK_DIVS[Math.floor((x % 400) / 100)] };
}
/**
 * The rank a player played like in one game: the game's level (`base`, a ladder value: the other players' average rank,
 * or the player's own rank when that is not known) moved up or down by how far the game score is from 50. The score
 * already compares the player with the nine others, so an average game (50) is worth exactly the game's level.
 */
export const deserved = (score: number, base: number): Deserved => rankOf(Math.min(CHALL_AT + 400, base + (score - 50) * RANK_STEP));
/** The level played over several games: the average of each game's deserved rank. Null without any. */
export const deservedOver = (vs: number[]): Deserved | null => (vs.length ? rankOf(vs.reduce((a, b) => a + b, 0) / vs.length) : null);
