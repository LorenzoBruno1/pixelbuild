import "server-only";

// Dev key: 100 req / 2 min per region. Every call goes through here.
const UA = "pixelbuild.gg/0.1 (+https://pixelbuild.gg)";

export class RiotError extends Error {
  constructor(public kind: "rate" | "key" | "down", public retryAfter = 0) {
    super(kind);
  }
}

// shortcut: per-isolate memory cache; a Worker isolate lives minutes, so refreshes and rank lookups hit it.
// Move to the Cloudflare Cache API or KV if quota gets tight with real traffic.
const cache = new Map<string, { until: number; value: Promise<unknown> }>();
function cached<T>(key: string, ttlMs: number, run: () => Promise<T>): Promise<T> {
  const now = Date.now();
  const hit = cache.get(key);
  if (hit && hit.until > now) return hit.value as Promise<T>;
  const value = run();
  cache.set(key, { until: now + ttlMs, value });
  value.catch(() => cache.delete(key)); // never cache failures
  if (cache.size > 5000) for (const [k, v] of cache) if (v.until <= now) cache.delete(k);
  return value;
}

async function riot<T>(url: string): Promise<T | null> {
  const key = process.env.RIOT_API_KEY;
  if (!key) throw new RiotError("key");
  for (let attempt = 0; ; attempt++) {
    const r = await fetch(url, { headers: { "X-Riot-Token": key, "User-Agent": UA }, cache: "no-store" });
    if (r.ok) return (await r.json()) as T;
    if (r.status === 404) return null;
    if (r.status === 429) {
      const wait = Number(r.headers.get("Retry-After") ?? "5");
      if (attempt === 0 && wait <= 2) {
        await new Promise((s) => setTimeout(s, wait * 1000));
        continue;
      }
      throw new RiotError("rate", wait);
    }
    if (r.status === 401 || r.status === 403) throw new RiotError("key");
    if (r.status >= 500 && attempt === 0) continue;
    throw new RiotError("down");
  }
}

export type Account = { puuid: string; gameName: string; tagLine: string };
export const getAccount = (cluster: string, name: string, tag: string) =>
  cached(`acc:${name.toLowerCase()}#${tag.toLowerCase()}`, 10 * 60_000, () =>
    riot<Account>(`https://${cluster}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(name)}/${encodeURIComponent(tag)}`),
  );

export type Participant = {
  championId: number; teamId: 100 | 200; riotId: string; puuid?: string | null;
  spell1Id: number; spell2Id: number; bot: boolean;
  perks: { perkIds: number[]; perkStyle: number; perkSubStyle: number };
};
export type ActiveGame = {
  gameId: number; gameMode: string; gameQueueConfigId: number; gameStartTime: number; gameLength: number;
  bannedChampions: { championId: number; teamId: number; pickTurn: number }[];
  participants: Participant[];
};
export const getActiveGame = (platform: string, puuid: string) =>
  cached(`spec:${platform}:${puuid}`, 30_000, () =>
    riot<ActiveGame>(`https://${platform}.api.riotgames.com/lol/spectator/v5/active-games/by-summoner/${puuid}`),
  );

export type Summoner = { profileIconId: number; summonerLevel: number };
export const getSummoner = (platform: string, puuid: string) =>
  cached(`sum:${platform}:${puuid}`, 10 * 60_000, () =>
    riot<Summoner>(`https://${platform}.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/${puuid}`),
  );
/** Distinguishes "not in game" from "never played on this server". */
export const hasSummoner = async (platform: string, puuid: string) => !!(await getSummoner(platform, puuid));

export type Rank = { queueType: string; tier: string; rank: string; leaguePoints: number; wins: number; losses: number };
export const getRanks = (platform: string, puuid: string) =>
  cached(`rank:${platform}:${puuid}`, 10 * 60_000, async () =>
    (await riot<Rank[]>(`https://${platform}.api.riotgames.com/lol/league/v4/entries/by-puuid/${puuid}`)) ?? [],
  );
export const getSoloRank = async (platform: string, puuid: string) =>
  (await getRanks(platform, puuid)).find((e) => e.queueType === "RANKED_SOLO_5x5") ?? null;

export type MatchPlayer = {
  puuid: string; teamId: number; win: boolean; championId: number; teamPosition: string;
  riotIdGameName?: string; riotIdTagline?: string;
  kills: number; deaths: number; assists: number; totalMinionsKilled: number; neutralMinionsKilled: number;
  visionScore: number; totalDamageDealtToChampions: number; goldEarned: number; champLevel: number; gameEndedInEarlySurrender: boolean;
  item0: number; item1: number; item2: number; item3: number; item4: number; item5: number; item6: number;
  summoner1Id: number; summoner2Id: number;
  perks?: { styles: { style: number; selections: { perk: number }[] }[] };
};
export type Match = {
  metadata: { matchId: string };
  info: {
    gameCreation: number; gameDuration: number; gameEndTimestamp?: number; queueId: number; participants: MatchPlayer[];
    /** Objectives taken by each team: towers, dragons, barons, void grubs (horde), heralds. */
    teams?: { teamId: number; objectives: Record<string, { kills: number }> }[];
  };
};
/** Most recent first. `queue`: a Riot queue id (420 solo, 440 flex, 450 ARAM), or none for every queue. */
export const getMatchIds = (cluster: string, puuid: string, queue?: number, count = 20) =>
  cached(`ids:${puuid}:${queue ?? ""}:${count}`, 60_000, async () =>
    (await riot<string[]>(`https://${cluster}.api.riotgames.com/lol/match/v5/matches/by-puuid/${puuid}/ids?count=${count}${queue ? `&queue=${queue}` : ""}`)) ?? [],
  );
const KEEP = ["puuid", "teamId", "win", "championId", "teamPosition", "riotIdGameName", "riotIdTagline", "kills", "deaths", "assists",
  "totalMinionsKilled", "neutralMinionsKilled", "visionScore", "totalDamageDealtToChampions", "goldEarned", "champLevel", "gameEndedInEarlySurrender",
  "item0", "item1", "item2", "item3", "item4", "item5", "item6", "summoner1Id", "summoner2Id"] as const;
export const OBJECTIVES = ["tower", "dragon", "baron", "horde", "riftHerald"] as const;
/** A finished game never changes: kept for a day, trimmed to the fields we show (a raw match is ~40 KB, the isolate has 128 MB). */
export const getMatch = (cluster: string, id: string) =>
  cached(`match:${id}`, 24 * 60 * 60_000, async () => {
    const m = await riot<Match>(`https://${cluster}.api.riotgames.com/lol/match/v5/matches/${id}`);
    if (!m) return null;
    const { gameCreation, gameDuration, gameEndTimestamp, queueId, participants, teams } = m.info;
    return {
      metadata: { matchId: id },
      info: {
        gameCreation, gameDuration, gameEndTimestamp, queueId,
        teams: teams?.map((t) => ({ teamId: t.teamId, objectives: Object.fromEntries(OBJECTIVES.map((o) => [o, { kills: t.objectives?.[o]?.kills ?? 0 }])) })),
        participants: participants.map((p) => ({
          ...(Object.fromEntries(KEEP.map((k) => [k, p[k]])) as unknown as MatchPlayer),
          perks: p.perks && { styles: p.perks.styles.map((s) => ({ style: s.style, selections: s.selections.slice(0, 1).map((x) => ({ perk: x.perk })) })) },
        })),
      },
    } satisfies Match;
  });
