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

/** Distinguishes "not in game" from "never played on this server". */
export const hasSummoner = (platform: string, puuid: string) =>
  cached(`sum:${platform}:${puuid}`, 60 * 60_000, async () =>
    !!(await riot(`https://${platform}.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/${puuid}`)),
  );

export type Rank = { tier: string; rank: string; leaguePoints: number; wins: number; losses: number };
export const getSoloRank = (platform: string, puuid: string) =>
  cached(`rank:${platform}:${puuid}`, 10 * 60_000, async () => {
    const entries = await riot<(Rank & { queueType: string })[]>(
      `https://${platform}.api.riotgames.com/lol/league/v4/entries/by-puuid/${puuid}`,
    );
    return entries?.find((e) => e.queueType === "RANKED_SOLO_5x5") ?? null;
  });
