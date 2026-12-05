import type { Match, MatchPlayer } from "./riot";

/** One finished game seen from one player. */
export type Line = {
  id: string; queue: number; end: number; minutes: number; remake: boolean; win: boolean;
  me: MatchPlayer; foe?: MatchPlayer; teams: [MatchPlayer[], MatchPlayer[]];
  cs: number; kp: number;
};

export function lineOf(m: Match, puuid: string): Line | null {
  const ps = m.info.participants;
  const me = ps.find((p) => p.puuid === puuid);
  if (!me) return null;
  const mine = ps.filter((p) => p.teamId === me.teamId), theirs = ps.filter((p) => p.teamId !== me.teamId);
  const teamKills = mine.reduce((n, p) => n + p.kills, 0);
  return {
    id: m.metadata.matchId, queue: m.info.queueId, me, win: me.win,
    end: m.info.gameEndTimestamp ?? m.info.gameCreation + m.info.gameDuration * 1000,
    minutes: m.info.gameDuration / 60,
    remake: me.gameEndedInEarlySurrender || m.info.gameDuration < 300,
    foe: me.teamPosition ? theirs.find((p) => p.teamPosition === me.teamPosition) : undefined,
    teams: [mine, theirs],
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

export function ago(ms: number, now: number) {
  const m = Math.max(1, Math.round((now - ms) / 60_000));
  if (m < 60) return `${m} min ago`;
  if (m < 60 * 24) return `${Math.round(m / 60)} h ago`;
  return `${Math.round(m / 1440)} d ago`;
}
