import "server-only";
import dd from "@/data/ddragon.json";
import priors from "@/data/roles.json";
import model from "@/data/builds/_comp_model.json";
import profs from "@/data/builds/_profiles.json";
import gankData from "@/data/builds/_junglers.json";
import sheets from "@/data/sheets.json";
import type { CompModel, Ganks, Profiles } from "./plan";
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
/** True for items that apply Grievous Wounds (anti-heal). */
export const antiHeal = (id: number) => !!item(id)?.effects.some((e) => /Wounds/.test(e.text));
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

export const compModel = model as unknown as CompModel;
export const profiles = profs as unknown as Profiles;

const OFFENSE = /Attack Damage|Ability Power|Attack Speed|Critical|Lethality|Penetration/;
const DEFENSE = /Health|Armor|Magic Resist|Heal and Shield|Regen|Tenacity/;
/** 0..1: share of an item's stat lines that are damage. 0.5 when it has neither (plain boots, wards). */
export function offense(id: number): number {
  const stats = item(id)?.stats ?? [];
  const off = stats.filter((s) => OFFENSE.test(s)).length;
  const def = stats.filter((s) => !OFFENSE.test(s) && DEFENSE.test(s)).length;
  return off + def ? off / (off + def) : 0.5;
}

/** Measured first lane kills of a jungler, overall and per keystone. */
export const gankProfile = (championId: string) => (gankData as unknown as Record<string, Ganks>)[championId];

/** True for champions with an attack range of 350 or more (same list as the comp model). */
const rangedKeys = new Set(compModel.ranged.map(String));
export const isRanged = (championId: string) => rangedKeys.has(championById(championId)?.key ?? "");

/** Editorial "how to play against" notes per champion (data/sheets.json). Ratings are 1 to 5. */
export type Sheet = { kind: string; danger: string; when: string; notes: string[]; jungle?: string; early: number; kill: number; scaling: number };
export const sheet = (championId: string): Sheet | undefined => (sheets as Record<string, Sheet>)[championId];
