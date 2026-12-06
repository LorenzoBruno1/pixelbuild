import "server-only";
import data from "@/data/tierlist.json";
import type { Tier, TierRole } from "./tiers";
export * from "./tiers";

export type TierRow = {
  id: string; role: TierRole; g: number; wr: number; pr: number; score: number; rank: number; tier: Tier;
  counters: { key: string; wr: number; g: number }[];
};

/** Built by scripts/tierlist.mjs from our own high-elo builds. */
export type CounterPick = { id: string; role: TierRole; vs: string; wr: number; g: number };
export const tierlist = data as unknown as { patch: string; games: number; minGames: number; rows: TierRow[]; picks: CounterPick[] };
