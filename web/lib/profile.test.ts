import { test } from "node:test";
import assert from "node:assert/strict";
import { ago, deserved, deservedOver, kda, lineOf, rate, summarize } from "./profile.ts";

const p = (puuid: string, teamId: number, win: boolean, championId: number, k: number, d: number, a: number, pos = "MIDDLE") =>
  ({ puuid, teamId, win, championId, teamPosition: pos, kills: k, deaths: d, assists: a, totalMinionsKilled: 150, neutralMinionsKilled: 10, gameEndedInEarlySurrender: false }) as never;
const match = (id: string, duration: number, me: unknown) =>
  ({ metadata: { matchId: id }, info: { gameCreation: 0, gameDuration: duration, queueId: 420, participants: [me, p("mate", 100, true, 2, 5, 1, 1, "TOP"), p("foe", 200, false, 3, 1, 1, 1)] } }) as never;

test("a line reads the game from the player's side", () => {
  const l = lineOf(match("A", 1800, p("me", 100, true, 1, 5, 2, 3)), "me")!;
  assert.equal(l.kp, 0.8); // 5 + 3 of the team's 10 kills
  assert.equal(l.cs, 160);
  assert.equal(l.foe?.puuid, "foe");
  assert.equal(l.minutes, 30);
  assert.equal(lineOf(match("A", 1800, p("me", 100, true, 1, 5, 2, 3)), "stranger"), null);
});

test("totals skip remakes and rank champions by games", () => {
  const lines = [
    lineOf(match("A", 1800, p("me", 100, true, 1, 5, 2, 3)), "me")!,
    lineOf(match("B", 1800, p("me", 100, false, 1, 1, 4, 1)), "me")!,
    lineOf(match("C", 200, p("me", 100, false, 9, 0, 0, 0)), "me")!, // remake
  ];
  const s = summarize(lines);
  assert.deepEqual([s.all.games, s.all.wins], [2, 1]);
  assert.equal(s.champs.length, 1);
  assert.equal(kda(s.all), 10 / 6);
  assert.equal(kda({ k: 3, d: 0, a: 2 }), 5); // no death: no division by zero
});

test("the score ranks the players of a game", () => {
  const q = (win: boolean, k: number, d: number, a: number, dmg: number, pos = "MIDDLE") =>
    ({ teamId: win ? 100 : 200, win, teamPosition: pos, kills: k, deaths: d, assists: a, totalDamageDealtToChampions: dmg, goldEarned: dmg / 2, visionScore: 20 }) as never;
  const r = rate([q(true, 15, 0, 5, 40000), q(true, 2, 5, 3, 9000), q(false, 8, 4, 2, 25000), q(false, 0, 9, 1, 5000)]);
  assert.deepEqual(r.map((p) => p.tag), ["MVP", "3rd", "ACE", "4th"]);
  assert.ok(r[0].score > r[2].score && r[2].score > r[3].score);
  assert.ok(r.every((p) => p.score >= 1 && p.score <= 99));
  // identical players: nothing to compare, only the result moves the score
  assert.deepEqual(rate([q(true, 1, 1, 1, 100), q(false, 1, 1, 1, 100)]).map((p) => p.score), [53, 47]);
});

test("ago", () => {
  assert.equal(ago(0, 30 * 60_000), "30 min ago");
  assert.equal(ago(0, 5 * 3600_000), "5 h ago");
  assert.equal(ago(0, 3 * 86400_000), "3 d ago");
});

test("the deserved rank starts from the game's level and follows the score", () => {
  // Gold II is 1400 on the ladder: an average game is worth the game's level, 25 points more one tier up, 25 less one tier down.
  assert.deepEqual([deserved(50, 1400).tier, deserved(50, 1400).division], ["GOLD", "II"]);
  assert.deepEqual([deserved(75, 1400).tier, deserved(75, 1400).division], ["PLATINUM", "II"]);
  assert.equal(deserved(25, 1400).tier, "SILVER");
  assert.equal(deserved(1, 100).tier, "IRON"); // never below the ladder
  assert.deepEqual([deserved(50, 2900).tier, deserved(99, 2900).tier, deserved(99, 3800).tier], ["MASTER", "GRANDMASTER", "CHALLENGER"]);
  assert.equal(deservedOver([]), null);
  assert.equal(deservedOver([1200, 1600, 2000])!.tier, "PLATINUM");
});

test("farm, objectives and lane phase count in the score", () => {
  const q = (win: boolean, cs: number, obj: number, lane: number) =>
    ({ teamId: win ? 100 : 200, win, teamPosition: "MIDDLE", kills: 3, deaths: 3, assists: 3, totalMinionsKilled: cs, neutralMinionsKilled: 0, damageDealtToObjectives: obj, challenges: { laningPhaseGoldExpAdvantage: lane } }) as never;
  const flat = rate([q(true, 200, 5000, 0), q(true, 200, 5000, 0), q(false, 200, 5000, 0), q(false, 200, 5000, 0)]);
  assert.deepEqual(flat.map((p) => p.score), [53, 53, 47, 47]);
  for (const better of [q(true, 320, 5000, 0), q(true, 200, 15000, 0), q(true, 200, 5000, 1)]) {
    const r = rate([better, q(true, 200, 5000, 0), q(false, 200, 5000, 0), q(false, 200, 5000, 0)]);
    assert.ok(r[0].score > 53 && r[0].score > r[1].score, `${r[0].score} / ${r[1].score}`);
  }
});
