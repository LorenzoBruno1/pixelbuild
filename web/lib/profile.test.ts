import { test } from "node:test";
import assert from "node:assert/strict";
import { ago, kda, lineOf, rate, summarize } from "./profile.ts";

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
