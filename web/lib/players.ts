import "server-only";
import { REGIONS } from "./regions";

// Riot has no "search by name prefix" endpoint: only an exact Name#TAG lookup.
// So suggestions come from every Riot ID this server has already seen (live games, match
// histories, successful lookups). Hidden (streamer-mode) players are never stored.
//
// shortcut: in-memory, per process/isolate. In production on Cloudflare this belongs in D1 or KV,
// with the same remember/suggest interface.

export type Seen = { name: string; tag: string; region?: string; puuid?: string; tier?: string; division?: string; lp?: number; icon?: number; seen: number };

const MAX = 50_000;
const store = ((globalThis as { __tbPlayers?: Map<string, Seen> }).__tbPlayers ??= new Map<string, Seen>());
const byPuuid = ((globalThis as { __tbPuuid?: Map<string, string> }).__tbPuuid ??= new Map<string, string>());

/** Lowercase, accents stripped: "Évà" and "eva" match. */
export const norm = (s: string) => s.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().trim();

const regionOfPlatform = (platform: string) => REGIONS.find((r) => r[1] === platform.toLowerCase())?.[0];

export function remember(p: { name?: string | null; tag?: string | null; platform?: string; puuid?: string | null }) {
  if (!p.name || !p.tag) return; // hidden player or bot
  const key = `${norm(p.name)}#${norm(p.tag)}`;
  const old = store.get(key);
  const region = (p.platform && regionOfPlatform(p.platform)) || old?.region;
  store.delete(key); // re-insert: Map order doubles as recency
  store.set(key, { ...old, name: p.name, tag: p.tag, region, puuid: p.puuid ?? old?.puuid, seen: Date.now() });
  if (p.puuid) byPuuid.set(p.puuid, key);
  if (store.size > MAX) store.delete(store.keys().next().value!);
}

export function rememberRank(puuid: string, tier: string | undefined, division: string | undefined, lp?: number) {
  const e = store.get(byPuuid.get(puuid) ?? "");
  if (e) Object.assign(e, { tier, division, lp });
}

/** The profile icon a player has chosen, shown beside their name in the search suggestions. */
export function rememberIcon(puuid: string, icon: number | undefined) {
  const e = store.get(byPuuid.get(puuid) ?? "");
  if (e && icon != null) e.icon = icon;
}

/**
 * Best matches for what the user typed. "fak" matches names starting with fak first,
 * then names with a word starting with fak, then names containing it.
 * "faker#k" narrows to that name and tags starting with k.
 */
export function suggest(q: string, region: string | undefined, limit = 6): Seen[] {
  const raw = norm(q);
  if (raw.length < 2) return [];
  const hash = raw.indexOf("#");
  const qName = hash >= 0 ? raw.slice(0, hash) : raw;
  const qTag = hash >= 0 ? raw.slice(hash + 1) : "";
  const hits: { e: Seen; score: number }[] = [];
  for (const [key, e] of store) {
    const [n, t] = key.split("#");
    let score: number;
    if (hash >= 0) {
      if (n !== qName && !(qTag === "" && n.startsWith(qName))) continue;
      if (!t.startsWith(qTag)) continue;
      score = n === qName ? 0 : 1;
    } else if (n.startsWith(qName)) score = n === qName ? 0 : 1;
    else if (n.split(/[\s_.-]+/).some((w) => w.startsWith(qName))) score = 2;
    else if (n.includes(qName)) score = 3;
    else continue;
    if (region && e.region && e.region !== region) score += 0.5; // other servers after
    hits.push({ e, score: score - e.seen / 1e15 });
  }
  return hits.sort((a, b) => a.score - b.score).slice(0, limit).map((h) => h.e);
}
