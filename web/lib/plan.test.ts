import { test } from "node:test";
import assert from "node:assert/strict";
import { compLifts, laneSwing, playstyle, twoBuilds, type CompModel, type Profiles, type RealRole } from "./plan.ts";
import type { ChampInfo } from "./recommend.ts";
import dd from "../data/ddragon.json" with { type: "json" };
import model from "../data/builds/_comp_model.json" with { type: "json" };
import profiles from "../data/builds/_profiles.json" with { type: "json" };
import kaisa from "../data/builds/Kaisa.json" with { type: "json" };
import seraphine from "../data/builds/Seraphine.json" with { type: "json" };

const byId = Object.fromEntries(Object.entries(dd.champions).map(([key, c]) => [c.id, { key, ...c }])) as Record<string, ChampInfo>;
const team = (...ids: string[]) => ids.map((id) => byId[id]);
const OFF = /Attack Damage|Ability Power|Attack Speed|Critical|Lethality|Penetration/;
const DEF = /Health|Armor|Magic Resist|Heal and Shield|Regen|Tenacity/;
const offense = (id: number) => {
  const st: string[] = (dd.items as any)[id]?.stats ?? [];
  const o = st.filter((s) => OFF.test(s)).length, d = st.filter((s) => !OFF.test(s) && DEF.test(s)).length;
  return o + d ? o / (o + d) : 0.5;
};
const mean = (ids: number[]) => ids.reduce((s, i) => s + offense(i), 0) / ids.length;
const M = model as unknown as CompModel, P = profiles as unknown as Profiles;

test("comp model: lifts are probabilities, sorted, and only for items the champion builds", () => {
  const data = kaisa.roles.BOTTOM as unknown as RealRole;
  const lifts = compLifts(M, data, team("Zed", "Khazix", "Lux", "Jinx", "Malphite"), P);
  assert.ok(lifts.length > 0);
  for (const l of lifts) {
    assert.ok(l.p > 0 && l.p < 1);
    assert.ok(String(l.item) in data.itemRates!);
  }
  assert.deepEqual(lifts.map((l) => l.lift), [...lifts.map((l) => l.lift)].sort((a, b) => b - a));
  assert.deepEqual(compLifts(M, data, [], P), [], "no enemies, no adaptation");
});

test("the comp changes the lifts", () => {
  const data = kaisa.roles.BOTTOM as unknown as RealRole;
  const a = compLifts(M, data, team("Zed", "Khazix", "Talon", "Jinx", "Pyke"), P);
  const b = compLifts(M, data, team("Malphite", "Ornn", "Soraka", "Lux", "Sejuani"), P);
  assert.notDeepEqual(a.map((l) => [l.item, l.p.toFixed(3)]), b.map((l) => [l.item, l.p.toFixed(3)]));
});

test("two builds: aggressive carries more damage than safe, no duplicate items", () => {
  const data = seraphine.roles.UTILITY as unknown as RealRole;
  const paths = twoBuilds(data, [], offense);
  assert.equal(paths.length, 2);
  const [agg, safe] = paths;
  assert.equal(agg.style, "aggressive");
  assert.ok(mean(agg.items.map((i) => i.item)) > mean(safe.items.map((i) => i.item)));
  for (const p of paths) assert.equal(new Set(p.items.map((i) => i.item)).size, p.items.length);
  assert.ok(agg.starter && agg.boots && safe.starter && safe.boots);
});

test("items lifted by the comp land in a path with their reason", () => {
  const data = kaisa.roles.BOTTOM as unknown as RealRole;
  const item = data.items![4].item;
  const paths = twoBuilds(data, [{ item, base: 0.1, p: 0.3, lift: 0.2, because: "assassins", champions: ["Zed"] }], offense);
  const hit = paths.flatMap((p) => p.items).find((i) => i.item === item);
  assert.match(hit!.adapted!, /10% → 30%.*assassins: Zed/);
});

test("playstyle: bot lane reads both lane opponents, the partner and the jungler", () => {
  const me = { champ: byId.Seraphine, role: "UTILITY" as const };
  const allies = [me, { champ: byId.Caitlyn, role: "BOTTOM" as const }, { champ: byId.Sett, role: "TOP" as const }];
  const enemies = [
    { champ: byId.Xayah, role: "BOTTOM" as const }, { champ: byId.Rakan, role: "UTILITY" as const },
    { champ: byId.Viego, role: "JUNGLE" as const }, { champ: byId.Garen, role: "TOP" as const },
  ];
  const s = playstyle(me, allies, enemies, seraphine.roles.UTILITY.vs, P);
  assert.deepEqual(s.foes.map((f) => [f.champ.name, f.where]), [["Xayah", "lane"], ["Rakan", "lane"], ["Viego", "jungle"], ["Garen", "other"]]);
  assert.ok(s.partner?.includes("Caitlyn"));
  assert.ok(["aggressive", "safe"].includes(s.lean));
});

test("playstyle: verdict follows the matchup win rate, and a solo lane faces one opponent", () => {
  const me = { champ: byId.Ahri, role: "MIDDLE" as const };
  const zed = { champ: byId.Zed, role: "MIDDLE" as const };
  const hard = playstyle(me, [me], [zed], { [byId.Zed.key]: { games: 50, winRate: 0.4, note: "" } }, P);
  assert.equal(hard.verdict, "hard");
  assert.equal(hard.lean, "safe");
  const good = playstyle(me, [me], [zed], { [byId.Zed.key]: { games: 50, winRate: 0.6, note: "" } }, P);
  assert.equal(good.verdict, "favoured");
  assert.equal(good.lean, "aggressive");
  assert.equal(good.foes[0].verdict, "favoured");
  assert.equal(playstyle(me, [me], [zed], {}, P).verdict, "unknown");
  assert.equal(playstyle(me, [me], [zed], { [byId.Zed.key]: { games: 6, winRate: 0.9, note: "" } }, P).foes[0].verdict, "unknown", "too few games");
});

test("sheets: every champion has matchup notes in the expected shape", async () => {
  const sheets = (await import("../data/sheets.json", { with: { type: "json" } })).default as Record<string, any>;
  for (const c of Object.values(byId)) {
    const s = sheets[c.id];
    assert.ok(s && s.kind && s.danger && s.when && s.notes.length === 2, c.id);
    for (const k of ["early", "kill", "scaling"]) assert.ok(s[k] >= 1 && s[k] <= 5, `${c.id} ${k}`);
  }
});

test("lane swing: real data, one entry per item, favoured side only, enough buys", () => {
  const sh = (item: number, favoredWhen: "ahead" | "behind", share: number, games = 100) =>
    ({ item, slot: "thirdItem" as const, favoredWhen, aheadShare: favoredWhen === "ahead" ? share : 0, behindShare: favoredWhen === "behind" ? share : 0, aheadGames: games, behindGames: games });
  const s = laneSwing([sh(1, "behind", 0.3), sh(1, "ahead", 0.3), sh(2, "ahead", 0.05), sh(3, "ahead", 0.2), sh(4, "behind", 0.2), sh(5, "behind", 0.2)]);
  assert.deepEqual(s.behind.map((x) => x.item), [1, 4]);
  assert.deepEqual(s.ahead.map((x) => x.item), [3]); // item 1 already used, item 2 has 5 buys
  assert.equal(laneSwing(undefined).ahead.length, 0);
  assert.equal(laneSwing([sh(9, "ahead", 0.6, 20)]).ahead.length, 1); // 60% vs 0% over 20 games: real
  assert.equal(laneSwing([{ ...sh(9, "ahead", 0.6, 20), behindShare: 0.45 }]).ahead.length, 0); // 60% vs 45% over 20 games: noise
  const real = laneSwing((kaisa.roles.BOTTOM as unknown as RealRole).gameState?.shifts);
  for (const x of [...real.ahead, ...real.behind]) assert.ok(Math.abs(x.aheadShare - x.behindShare) >= 0.1);
});
