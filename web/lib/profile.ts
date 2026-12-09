import type { Lang } from "./i18n";
import type { Match, MatchPlayer } from "./riot";

export type Rated = MatchPlayer & { score: number; place: number; tag: string };

/**
 * How much each number counts in the score. Damage, gold, vision and damage taken are read against what the player's
 * role usually brings (a support is not asked to deal a carry's damage, a top laner is not asked to ward like a support).
 */
const WEIGHTS = { kda: 0.25, kp: 0.15, dmg: 0.3, gold: 0.1, vision: 0.05, tank: 0.15 };
const SUPPORT: typeof WEIGHTS = { kda: 0.25, kp: 0.25, dmg: 0.15, gold: 0.05, vision: 0.25, tank: 0.05 };
/** Each role's usual share of its team's total, for the numbers read against the role. */
const ROLE_SHARE: Record<"dmg" | "gold" | "vision" | "tank", Record<string, number>> = {
  dmg: { TOP: 0.22, JUNGLE: 0.17, MIDDLE: 0.27, BOTTOM: 0.25, UTILITY: 0.09 },
  gold: { TOP: 0.21, JUNGLE: 0.2, MIDDLE: 0.22, BOTTOM: 0.23, UTILITY: 0.14 },
  vision: { TOP: 0.13, JUNGLE: 0.2, MIDDLE: 0.13, BOTTOM: 0.14, UTILITY: 0.4 },
  tank: { TOP: 0.27, JUNGLE: 0.26, MIDDLE: 0.17, BOTTOM: 0.14, UTILITY: 0.16 },
};
const SHARED = ["dmg", "gold", "vision", "tank"] as const;
const FIELD = { dmg: "totalDamageDealtToChampions", gold: "goldEarned", vision: "visionScore", tank: "totalDamageTaken" } as const;
/** Points per standard deviation, and the fixed bonus or penalty of the result: spread like DPM's scores (about 11 points around the mean). */
const SCALE = 16, RESULT = 3;
const ordinal = (n: number) => `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`;

/**
 * Our game score, 1 to 99: each player's KDA and kill participation, and their team share of damage, gold, vision and
 * damage taken against their role's usual share, compared with the nine other players of the same game (how far above
 * or below the average), plus 3 for a win and minus 3 for a loss. 50 is an average game. The best of the winners is
 * tagged MVP, the best of the losers ACE.
 */
/** Each player's numbers as the score reads them, and the game's average and spread for each: what the score compares. */
function gameStats(ps: MatchPlayer[]) {
  const total = (p: MatchPlayer, f: keyof MatchPlayer) => Math.max(1, ps.reduce((s, q) => s + (q.teamId === p.teamId ? Number(q[f] ?? 0) : 0), 0));
  const raw = ps.map((p) => {
    const role = ROLE_SHARE.dmg[p.teamPosition] ? p.teamPosition : "MIDDLE";
    const r: Record<ScoreKey, number> = {
      kda: Math.min(10, (p.kills + p.assists) / Math.max(1, p.deaths)),
      kp: (p.kills + p.assists) / total(p, "kills"),
      dmg: 0, gold: 0, vision: 0, tank: 0,
    };
    // Share of the team's total against the role's usual share (1 = what the role usually brings), capped so one wild number cannot carry a game.
    for (const k of SHARED) r[k] = Math.min(2.5, Number(p[FIELD[k]] ?? 0) / total(p, FIELD[k]) / ROLE_SHARE[k][role]);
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
    if (k !== "kda" && k !== "kp") { const usual = ROLE_SHARE[k][role]; part.usual = usual; part.share = Number(p[FIELD[k]] ?? 0) / Math.max(1, ps.reduce((t, q) => t + (q.teamId === p.teamId ? Number(q[FIELD[k]] ?? 0) : 0), 0)); }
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
