import { test } from "node:test";
import assert from "node:assert/strict";
import { recommend, profileOf, type ChampInfo, type ChampionBuild } from "./recommend.ts";
import dd from "../data/ddragon.json" with { type: "json" };
import kaisa from "../data/builds/Kaisa.json" with { type: "json" };
import ahri from "../data/builds/Ahri.json" with { type: "json" };

const byId = Object.fromEntries(Object.entries(dd.champions).map(([key, c]) => [c.id, { key, ...c }])) as Record<string, ChampInfo>;
const team = (...ids: string[]) => ids.map((id) => byId[id]);

test("profile tags from Data Dragon", () => {
  assert.equal(profileOf(byId.Zed).enemyAssassins, true);
  assert.equal(profileOf(byId.Lux).enemyAP, true);
  assert.equal(profileOf(byId.Malphite).enemyTanks, true);
  assert.equal(profileOf(byId.Soraka).enemyHealers, true);
  assert.equal(profileOf(byId.Jinx).enemyAD, true);
});

test("assassin comp rushes Zhonya with a reason naming them", () => {
  const r = recommend(kaisa as ChampionBuild, "BOTTOM", team("Zed", "Khazix", "Lux", "Jinx", "Malphite"))!;
  const first = r.picks.active[0];
  assert.equal(first.item, 3157);
  assert.equal(first.rush, true);
  assert.match(first.reason, /2 enemy assassins/);
  assert.deepEqual(first.champions.sort(), ["Kha'Zix", "Zed"]);
  assert.ok(r.reasons[0].text.includes("rush"));
});

test("a different comp changes the picks: healers → anti-heal, no Zhonya", () => {
  const r = recommend(kaisa as ChampionBuild, "BOTTOM", team("Aatrox", "Vladimir", "Soraka", "Jinx", "Warwick"))!;
  const ids = r.picks.active.map((a) => a.item);
  assert.ok(ids.includes(3033));
  assert.ok(!ids.includes(3157));
  assert.ok(r.picks.other.some((o) => o.item === 3157), "untriggered items are still offered");
});

test("matched boots float up, matchup notes surface", () => {
  const r = recommend(kaisa as ChampionBuild, "BOTTOM", team("Darius", "Graves", "Zed", "Draven", "Pyke"))!;
  assert.equal(r.picks.boots[0].item, 3047);
  assert.ok(r.picks.boots[0].matched);
  assert.deepEqual(r.picks.matchups.map((m) => m.championId).sort(), ["119", "238"]);
});

test("falls back to the champion's main role and empty enemies", () => {
  const r = recommend(ahri as ChampionBuild, "TOP", [])!;
  assert.equal(r.picks.role, "MIDDLE");
  assert.equal(r.picks.active.length, 0);
  assert.equal(r.reasons.length, 0);
  assert.equal(recommend({ patch: "x", champion: "x", roles: {} }, null, []), null);
});
