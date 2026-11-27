import { test } from "node:test";
import assert from "node:assert/strict";
import { deduceRoles, type RolePriors } from "./roles.ts";
import priors from "../data/roles.json" with { type: "json" };
import dd from "../data/ddragon.json" with { type: "json" };

const key = (id: string) => Number(Object.entries(dd.champions).find(([, c]) => c.id === id)![0]);
const p = (id: string, s1 = 4, s2 = 14) => ({ championId: key(id), spell1Id: s1, spell2Id: s2, tags: (dd.champions as any)[key(id)].tags });

test("classic team lands in the obvious roles, smite = jungle", () => {
  const roles = deduceRoles([p("Jinx", 4, 7), p("LeeSin", 11, 4), p("Thresh", 4, 3), p("Ahri"), p("Ornn", 4, 12)], priors as RolePriors);
  assert.deepEqual(roles, ["BOTTOM", "JUNGLE", "UTILITY", "MIDDLE", "TOP"]);
});

test("smite overrides the champion prior (jungle Ornn)", () => {
  const roles = deduceRoles([p("Ornn", 11, 4), p("Graves", 4, 12), p("Ahri"), p("Kaisa", 4, 7), p("Leona", 4, 14)], priors as RolePriors);
  assert.equal(roles[0], "JUNGLE");
  assert.equal(roles[1], "TOP");
});

test("roles are unique and work with fewer than 5 players", () => {
  const roles = deduceRoles([p("Jinx", 4, 7), p("Kaisa", 4, 7)], priors as RolePriors);
  assert.equal(new Set(roles).size, 2);
  assert.ok(roles.includes("BOTTOM"));
});
