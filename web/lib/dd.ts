import "server-only";
import dd from "@/data/ddragon.json";
import priors from "@/data/roles.json";
import type { ChampInfo, ChampionBuild } from "./recommend";
import type { RolePriors } from "./roles";

export const ddVersion = dd.version;
export const rolePriors = priors as RolePriors;
type Champ = ChampInfo & { partype: string };
const champs = dd.champions as unknown as Record<string, Omit<Champ, "key">>;

export const championByKey = (key: number | string): Champ | null => {
  const c = champs[String(key)];
  return c ? { key: String(key), ...c } : null;
};
const byId = new Map(Object.entries(champs).map(([key, c]) => [c.id.toLowerCase(), { key, ...c }]));
export const championById = (id: string): Champ | null => byId.get(id.toLowerCase()) ?? null;
export const allChampions = () =>
  [...byId.values()].map((c) => ({ id: c.id, name: c.name })).sort((a, b) => a.name.localeCompare(b.name));

export type Item = { name: string; gold: number; plaintext: string; stats: string[]; effects: { kind: string; name: string; text: string }[] };
export const item = (id: number): Item | undefined => (dd.items as unknown as Record<string, Item>)[id];
export const rune = (id: number): { name: string; desc?: string } | undefined => (dd.runes as Record<string, { name: string; desc: string }>)[id] ?? (dd.styles as Record<string, { name: string }>)[id];
export const spell = (id: number) => (dd.spells as Record<string, { id: string; name: string; desc: string; cd: string }>)[id];
/** Q, W, E, R of a champion (Data Dragon id), in that order. */
export const abilities = (championId: string) => (dd.abilities as Record<string, { name: string; desc: string; cd: string }[]>)[championId] ?? [];

// Stat shards are not in Data Dragon.
const SHARDS: Record<number, string> = {
  5001: "Health scaling", 5005: "Attack speed", 5007: "Ability haste", 5008: "Adaptive force",
  5010: "Move speed", 5011: "Health", 5013: "Tenacity & slow resist",
};
export const shard = (id: number) => SHARDS[id] ?? `Shard ${id}`;

/** Build data for a champion, or null while the data session has not produced it. */
export async function loadBuild(championId: string): Promise<ChampionBuild | null> {
  try {
    return (await import(`@/data/builds/${championId}.json`)).default as ChampionBuild;
  } catch {
    return null;
  }
}
