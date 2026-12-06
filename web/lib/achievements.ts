import type { Lang } from "./i18n";
import type { MatchPlayer } from "./riot";

/** The achievements a game can earn, with their art in public/achievements/. */
export type Achievement = { id: string; img: string; name: Record<Lang, string>; desc: Record<Lang, string>; earned: (p: MatchPlayer) => boolean };

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "pentakill", img: "/achievements/pentakill.png?v=2",
    name: { en: "Pentakill", fr: "Pentakill" },
    desc: { en: "Five kills in a row in one fight.", fr: "Cinq éliminations d'affilée dans un même combat." },
    earned: (p) => (p.largestMultiKill ?? 0) >= 5,
  },
  {
    id: "legendary", img: "/achievements/legendary.png?v=2",
    name: { en: "Legendary", fr: "Légendaire" },
    desc: { en: "8 kills or more in a row without dying.", fr: "8 éliminations ou plus d'affilée sans mourir." },
    earned: (p) => (p.largestKillingSpree ?? 0) >= 8,
  },
];

export const earned = (p: MatchPlayer) => ACHIEVEMENTS.filter((a) => a.earned(p));
