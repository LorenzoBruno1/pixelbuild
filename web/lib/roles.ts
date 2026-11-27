// Pure role deduction for one team (spectator-v5 gives no positions). Tested in roles.test.ts.
import type { Role } from "./recommend";

const ROLES: Role[] = ["TOP", "JUNGLE", "MIDDLE", "BOTTOM", "UTILITY"];
const SMITE = 11;

/** counts[championId][role] = games played there (data/roles.json). */
export type RolePriors = Record<string, Partial<Record<Role, number>>>;

const TAG_FALLBACK: Record<string, Role> = {
  Marksman: "BOTTOM", Support: "UTILITY", Mage: "MIDDLE", Assassin: "MIDDLE", Fighter: "TOP", Tank: "TOP",
};

type Player = { championId: number; spell1Id: number; spell2Id: number; tags?: string[] };

function prob(p: Player, role: Role, priors: RolePriors): number {
  const c = priors[p.championId] ?? {};
  const total = ROLES.reduce((s, r) => s + (c[r] ?? 0), 0);
  // Laplace smoothing, plus a tag-based prior so unseen champions still land somewhere sensible.
  const tagBonus = p.tags?.[0] && TAG_FALLBACK[p.tags[0]] === role ? 2 : 0;
  let x = ((c[role] ?? 0) + 0.5 + tagBonus) / (total + 2.5 + 2);
  const smite = p.spell1Id === SMITE || p.spell2Id === SMITE;
  if (smite) x *= role === "JUNGLE" ? 1000 : 0.001;
  else if (role === "JUNGLE") x *= 0.05;
  return x;
}

/** Most likely unique assignment of roles to a team (≤ 5 players): brute force over permutations. */
export function deduceRoles(team: Player[], priors: RolePriors): Role[] {
  let best: Role[] = [];
  let bestScore = -Infinity;
  const used = new Set<Role>();
  const cur: Role[] = [];
  const go = (i: number, score: number) => {
    if (i === team.length) {
      if (score > bestScore) [bestScore, best] = [score, [...cur]];
      return;
    }
    for (const r of ROLES) {
      if (used.has(r)) continue;
      used.add(r); cur.push(r);
      go(i + 1, score + Math.log(prob(team[i], r, priors)));
      used.delete(r); cur.pop();
    }
  };
  go(0, 0);
  return best;
}
