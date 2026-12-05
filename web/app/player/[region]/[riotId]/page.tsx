import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, cache } from "react";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { ButtonLink, StatePanel } from "@/components/StatePanel";
import { championByKey, ddVersion, item, rune, spell } from "@/lib/dd";
import { ago, kda, lineOf, summarize, type Line, type Rated } from "@/lib/profile";
import { parseRiotId, regionInfo, riotIdSlug } from "@/lib/regions";
import { RiotError, getAccount, getActiveGame, getMatch, getMatchIds, getRanks, getSummoner, type MatchPlayer, type Rank } from "@/lib/riot";

type Props = { params: Promise<{ region: string; riotId: string }>; searchParams: Promise<{ q?: string }> };

const QUEUES: Record<number, string> = { 420: "Solo/Duo", 440: "Flex", 400: "Normal", 430: "Normal", 490: "Quickplay", 450: "ARAM", 1700: "Arena", 1900: "URF", 900: "ARURF" };
const TABS = [["all", "All", undefined], ["solo", "Solo", 420], ["flex", "Flex", 440], ["aram", "ARAM", 450]] as const;
const APEX = new Set(["MASTER", "GRANDMASTER", "CHALLENGER"]);
const pct = (a: number, b: number) => Math.round((100 * a) / Math.max(1, b));
const wrTone = (wr: number) => (wr >= 55 ? "text-ally" : wr < 50 ? "text-enemy" : "text-ink");
const kdaTone = (v: number) => (v >= 4 ? "text-gold" : v >= 3 ? "text-ally" : "text-ink");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = parseRiotId(decodeURIComponent((await params).riotId));
  return { title: id ? `${id.name}#${id.tag} profile` : "Profile", robots: { index: false, follow: false } };
}

/** The last 20 games, as lines. Riot allows 20 calls a second on a development key: two batches of ten. */
const loadLines = cache(async (cluster: string, puuid: string, queue?: number) => {
  const ids = await getMatchIds(cluster, puuid, queue);
  const lines: Line[] = [];
  let failed = 0;
  for (const batch of [ids.slice(0, 10), ids.slice(10)]) {
    for (const r of await Promise.allSettled(batch.map((id) => getMatch(cluster, id)))) {
      const line = r.status === "fulfilled" && r.value ? lineOf(r.value, puuid) : null;
      if (line) lines.push(line); else failed++;
    }
  }
  return { lines, failed };
});

/** Flat panel: this page is a dense data table, so no glow and small corners. */
const PANEL = "rounded-lg bg-[#10121d] ring-1 ring-white/[0.08]";
const HEAD = "cap text-[11px] font-bold tracking-wider text-label";
const TIER: Record<string, string> = {
  IRON: "#8d8a88", BRONZE: "#c08457", SILVER: "#a9bacb", GOLD: "#e6b94f", PLATINUM: "#4fc8bd", EMERALD: "#3ed083",
  DIAMOND: "#86b1ff", MASTER: "#cf8bff", GRANDMASTER: "#ff7a7a", CHALLENGER: "#6ee7ff",
};

function Busy({ what }: { what: string }) {
  return <p className={`${PANEL} p-4 text-sm text-mute`}>Riot&apos;s servers are busy: {what} could not be loaded. Reload the page in a few seconds.</p>;
}

function RankCard({ title, r }: { title: string; r?: Rank }) {
  const wr = r ? pct(r.wins, r.wins + r.losses) : 0;
  return (
    <section className={`${PANEL} p-4`}>
      <h2 className={HEAD}>{title}</h2>
      <div className="mt-3 flex items-center justify-between gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={r ? `/dd/rank/${r.tier.toLowerCase()}.webp` : "/dd/rank/unranked.svg"} alt="" className={r ? "h-16 w-auto drop-shadow-[0_4px_10px_rgb(0_0_0/0.6)]" : "h-9 w-auto opacity-40"} />
        {r ? (
          <div className="text-right">
            <p className="cap text-[17px] font-extrabold leading-tight tracking-normal" style={{ color: TIER[r.tier] }}>{r.tier}{APEX.has(r.tier) ? "" : ` ${r.rank}`} {r.leaguePoints.toLocaleString("en-US")} LP</p>
            <p className="mt-0.5 text-xs tabular-nums text-mute">{r.wins}W - {r.losses}L <span className={wrTone(wr)}>({wr}%)</span></p>
          </div>
        ) : <p className="text-sm font-semibold text-mute">Unranked</p>}
      </div>
    </section>
  );
}

async function Champions({ cluster, puuid, queue }: { cluster: string; puuid: string; queue?: number }) {
  let lines;
  try { ({ lines } = await loadLines(cluster, puuid, queue)); } catch { return null; }
  const { champs } = summarize(lines);
  if (!champs.length) return null;
  return (
    <section className={`${PANEL} p-4`}>
      <h2 className={HEAD}>Champion performance</h2>
      <ul className="mt-2">
        {champs.slice(0, 7).map((c) => {
          const ch = championByKey(c.championId), wr = pct(c.wins, c.games);
          return ch && (
            <li key={c.championId}>
              <Link href={`/build/${ch.id}`} className="-mx-2 flex items-center gap-3 rounded-md px-2 py-1.5 hover:bg-white/[0.05]">
                <Icon kind="champion" id={ch.id} alt="" size={36} className="rounded-md" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{ch.name}</span>
                  <span className="block text-[11px] tabular-nums text-mute">{kda(c).toFixed(1)} KDA · {(c.cs / c.minutes).toFixed(1)} CS/m</span>
                </span>
                <span className="text-right tabular-nums">
                  <span className={`block text-sm font-bold ${wrTone(wr)}`}>{wr}% <span className="text-[10px]">WR</span></span>
                  <span className="block text-[11px] text-mute">{c.wins}W - {c.games - c.wins}L</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const scoreTone = (n: number) => (n >= 75 ? "text-gold" : n >= 55 ? "text-ally" : n >= 40 ? "text-ink" : "text-enemy");
function Tag({ p }: { p: Rated }) {
  const star = p.tag === "MVP" || p.tag === "ACE";
  return <span className={`inline-block min-w-9 rounded px-1 text-center text-[10px] font-extrabold ${p.tag === "MVP" ? "bg-gold/20 text-gold" : p.tag === "ACE" ? "bg-[#8b5cf6]/25 text-[#c4b5fd]" : "bg-white/[0.07] text-mute"} ${star ? "ring-1 ring-current/30" : ""}`}>{p.tag}</span>;
}
function Loadout({ p, size }: { p: MatchPlayer; size: number }) {
  const keystone = p.perks?.styles[0]?.selections[0]?.perk, second = p.perks?.styles[1]?.style;
  const cell = (node: React.ReactNode, key: string | number) => <span key={key} style={{ width: size, height: size }}>{node}</span>;
  return (
    <span className="grid shrink-0 grid-cols-2 gap-0.5">
      {[p.summoner1Id, p.summoner2Id].map((x, i) => { const sp = spell(x); return cell(sp && <Icon kind="spell" id={sp.id} alt={sp.name} size={size} className="rounded" />, i); })}
      {cell(keystone && <Icon kind="rune" id={keystone} alt={rune(keystone)?.name ?? "Keystone"} size={size} className="rounded-full bg-black/50" />, "k")}
      {cell(second && <Icon kind="rune" id={second} alt={rune(second)?.name ?? "Secondary tree"} size={size} className="rounded-full bg-black/50 p-[3px]" />, "s")}
    </span>
  );
}

const OBJ: [string, string][] = [["tower", "Towers"], ["dragon", "Dragons"], ["baron", "Barons"], ["horde", "Grubs"], ["riftHerald", "Heralds"]];
/** The ten players of a game, team by team: what the row above summarises for one of them. */
function Detail({ l, region, puuid }: { l: Line; region: string; puuid: string }) {
  const top = Math.max(1, ...l.teams.flat().map((p) => p.totalDamageDealtToChampions));
  return (
    <div className="space-y-3 overflow-x-auto rounded-b-md bg-[#0c0e17] p-3 ring-1 ring-white/[0.07]">
      {l.teams.map((team, t) => {
        const win = team[0]?.win, kills = team.reduce((n, p) => n + p.kills, 0);
        return (
          <table key={t} className="w-full min-w-[640px] border-separate border-spacing-y-0.5 text-xs tabular-nums">
            <caption className="mb-1 text-left">
              <span className={`mr-2 text-sm font-extrabold ${l.remake ? "text-mute" : win ? "text-ally" : "text-enemy"}`}>{l.remake ? "Remake" : win ? "Victory" : "Defeat"}</span>
              <span className="text-mute">{team[0]?.teamId === 100 ? "Blue side" : "Red side"} · {kills} kills{OBJ.map(([k, label]) => { const n = l.objectives[t][k] ?? 0; return ` · ${n} ${n === 1 ? label.slice(0, -1) : label}`; }).join("")}</span>
            </caption>
            <thead className="sr-only"><tr><th>Rank</th><th>Player</th><th>Loadout</th><th>Items</th><th>Score line</th><th>Kill participation</th><th>CS per minute</th><th>Damage</th><th>Score</th></tr></thead>
            <tbody>
              {team.map((p, i) => {
                const ch = championByKey(p.championId), mine = p.puuid === puuid;
                const who = p.riotIdGameName && p.riotIdTagline;
                const cell = `py-1 ${mine ? "bg-white/[0.08]" : "bg-white/[0.025]"}`;
                return (
                  <tr key={i}>
                    <td className={`${cell} w-12 rounded-l pl-2`}>{!l.remake && <Tag p={p} />}</td>
                    <td className={cell}>
                      <span className="flex items-center gap-2">
                        <span className="relative shrink-0">
                          {ch ? <Icon kind="champion" id={ch.id} alt={ch.name} size={32} className="rounded" /> : <span className="block size-8" />}
                          <span className="absolute -bottom-0.5 -right-1 rounded bg-black/85 px-0.5 text-[9px] font-bold leading-tight">{p.champLevel}</span>
                        </span>
                        {who && !mine
                          ? <Link href={`/player/${region}/${riotIdSlug(p.riotIdGameName!, p.riotIdTagline!)}`} className="max-w-[9rem] truncate font-bold text-ink hover:text-label hover:underline">{p.riotIdGameName}</Link>
                          : <span className={`max-w-[9rem] truncate font-bold ${mine ? "text-gold" : "text-mute"}`}>{p.riotIdGameName || "Hidden player"}</span>}
                      </span>
                    </td>
                    <td className={`${cell} max-sm:hidden`}><Loadout p={p} size={16} /></td>
                    <td className={cell}><Items me={p} size={20} /></td>
                    <td className={`${cell} text-center text-sm font-bold`}>{p.kills}<span className="font-normal text-mute/60"> / </span><span className="text-enemy">{p.deaths}</span><span className="font-normal text-mute/60"> / </span>{p.assists}</td>
                    <td className={`${cell} text-center`}><b className="text-ink">{pct(p.kills + p.assists, kills)}%</b> <span className="text-mute">KP</span></td>
                    <td className={`${cell} text-center`}><b className="text-ink">{((p.totalMinionsKilled + p.neutralMinionsKilled) / Math.max(1, l.minutes)).toFixed(1)}</b> <span className="text-mute">CS/m</span></td>
                    <td className={`${cell} w-28`}>
                      <span className="block h-1.5 overflow-hidden rounded-full bg-white/10"><span className={`block h-full rounded-full ${win ? "bg-ally" : "bg-enemy"}`} style={{ width: `${(100 * p.totalDamageDealtToChampions) / top}%` }} /></span>
                      <span className="mt-0.5 block text-[10px] text-mute">{(p.totalDamageDealtToChampions / 1000).toFixed(1)}K damage</span>
                    </td>
                    <td className={`${cell} w-12 rounded-r pr-2 text-right text-base font-extrabold ${scoreTone(p.score)}`}>{l.remake ? "" : p.score}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        );
      })}
      <p className="text-[11px] text-mute">Score, 1 to 99: KDA, kill participation, damage, gold and vision compared with the other nine players of the game, plus 5 for a win and minus 5 for a loss. 50 is an average game. MVP is the best of the winners, ACE the best of the losers.</p>
    </div>
  );
}

function Items({ me, size = 24 }: { me: MatchPlayer; size?: number }) {
  const box = (id: number, i: number, round = false) => {
    const it = id ? item(id) : undefined;
    return it
      ? <Icon key={i} kind="item" id={id} alt={it.name} size={size} className={round ? "rounded-full" : "rounded"} />
      : <span key={i} aria-hidden style={{ width: size, height: size }} className={`bg-black/30 ring-1 ring-inset ring-white/[0.06] ${round ? "rounded-full" : "rounded"}`} />;
  };
  return (
    <span className="flex shrink-0 items-center gap-1.5">
      <span className="grid grid-cols-3 gap-0.5">{[me.item0, me.item1, me.item2, me.item3, me.item4, me.item5].map((id, i) => box(id, i))}</span>
      {box(me.item6, 6, true)}
    </span>
  );
}

function Team({ players, me, region }: { players: MatchPlayer[]; me: string; region: string }) {
  return (
    <span className="flex gap-0.5">
      {players.map((p, i) => {
        const ch = championByKey(p.championId);
        const who = p.riotIdGameName && p.riotIdTagline ? `${p.riotIdGameName}#${p.riotIdTagline}` : "";
        const img = ch ? <Icon kind="champion" id={ch.id} alt={`${ch.name}${who ? `, ${who}` : ""}`} size={20} className={`rounded-sm ${p.puuid === me ? "ring-2 ring-gold" : "opacity-80"}`} /> : <span className="size-5" />;
        return who && p.puuid !== me
          ? <Link key={i} href={`/player/${region}/${riotIdSlug(p.riotIdGameName!, p.riotIdTagline!)}`} className="hover:brightness-150">{img}</Link>
          : <span key={i}>{img}</span>;
      })}
    </span>
  );
}

function Row({ l, now, region, puuid }: { l: Line; now: number; region: string; puuid: string }) {
  const { me } = l;
  const ch = championByKey(me.championId), foe = l.foe && championByKey(l.foe.championId);
  const ratio = kda({ k: me.kills, d: me.deaths, a: me.assists });
  const tone = l.remake ? "bg-[#161824] shadow-[inset_3px_0_0_#5b6079]" : l.win ? "bg-[#152242] shadow-[inset_3px_0_0_var(--color-ally)]" : "bg-[#2b1826] shadow-[inset_3px_0_0_var(--color-enemy)]";
  return (
    <li>
    <details className="group">
    <summary className={`lift flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-2 rounded-md py-2 pl-4 pr-2 ring-1 ring-white/[0.07] hover:ring-white/25 group-open:rounded-b-none lg:flex-nowrap lg:justify-between [&::-webkit-details-marker]:hidden ${tone}`}>
      <div className="w-[6.5rem] shrink-0 text-xs leading-[1.35]">
        <p className="tabular-nums"><span className="font-bold text-ink">{Math.floor(l.minutes)}:{String(Math.floor((l.minutes % 1) * 60)).padStart(2, "0")}</span> <span className="text-[11px] text-mute">{ago(l.end, now)}</span></p>
        <p className="font-bold text-ink">{QUEUES[l.queue] ?? "Other"}</p>
        <p className={`mt-0.5 inline-block rounded px-1.5 text-[11px] font-bold ${l.remake ? "bg-white/10 text-mute" : l.win ? "bg-ally/20 text-ally" : "bg-enemy/20 text-enemy"}`}>{l.remake ? "Remake" : l.win ? "Victory" : "Defeat"}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {ch && <Icon kind="champion" id={ch.id} alt={ch.name} size={48} className="rounded-md" />}
        <Loadout p={me} size={22} />
      </div>
      <div className="w-[6.5rem] shrink-0 text-center">
        <p className="text-[17px] font-extrabold leading-tight tabular-nums">{me.kills}<span className="font-normal text-mute/60"> / </span><span className="text-enemy">{me.deaths}</span><span className="font-normal text-mute/60"> / </span>{me.assists}</p>
        <p className={`text-[11px] font-bold tabular-nums ${kdaTone(ratio)}`}>{me.deaths ? `${ratio.toFixed(1)} KDA` : "Perfect KDA"}</p>
      </div>
      <div className="w-[4.5rem] shrink-0 text-[11px] leading-[1.4] tabular-nums text-mute">
        <p>{(l.cs / Math.max(1, l.minutes)).toFixed(1)} CS/m</p>
        <p>{Math.round(l.kp * 100)}% KP</p>
        <p>{me.visionScore} vision</p>
      </div>
      <Items me={me} />
      <div className="flex w-14 shrink-0 items-center justify-center gap-1 max-sm:hidden">
        {foe && (<><span className="text-[9px] font-extrabold text-mute">VS</span><Icon kind="champion" id={foe.id} alt={`against ${foe.name}`} size={34} className="rounded-md" /></>)}
      </div>
      <div className="w-11 shrink-0 text-center">
        {!l.remake && (<><p className={`text-lg font-extrabold leading-none tabular-nums ${scoreTone(me.score)}`}>{me.score}</p><p className="mt-1"><Tag p={me} /></p></>)}
      </div>
      <div className="flex shrink-0 flex-col gap-0.5 max-xl:hidden">
        <Team players={l.teams[0]} me={puuid} region={region} />
        <Team players={l.teams[1]} me={puuid} region={region} />
      </div>
      <svg aria-hidden viewBox="0 0 12 12" className="size-3.5 shrink-0 text-mute transition-transform group-open:rotate-180 max-sm:ml-auto" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m3 4.5 3 3 3-3" /></svg>
    </summary>
    <Detail l={l} region={region} puuid={puuid} />
    </details>
    </li>
  );
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="text-center"><p className="cap text-[10px] font-bold text-mute">{label}</p>{children}</div>;
}

async function History({ cluster, puuid, queue, region }: { cluster: string; puuid: string; queue?: number; region: string }) {
  let lines, failed;
  try { ({ lines, failed } = await loadLines(cluster, puuid, queue)); } catch { return <Busy what="the match history" />; }
  if (!lines.length) return failed ? <Busy what="the match history" /> : <p className={`${PANEL} p-4 text-sm text-mute`}>No recent games in this queue.</p>;
  const now = Date.now();
  const { all, champs } = summarize(lines);
  const wr = pct(all.wins, all.games), n = Math.max(1, all.games);
  const played = lines.filter((l) => !l.remake);
  const kp = Math.round((100 * played.reduce((x, l) => x + l.kp, 0)) / Math.max(1, played.length));
  const days = new Map<string, Line[]>();
  for (const l of lines) {
    const day = new Date(l.end).toLocaleDateString("en-US", { month: "short", day: "2-digit", timeZone: "UTC" });
    days.set(day, [...(days.get(day) ?? []), l]);
  }
  return (
    <>
      <section className={`${PANEL} p-4`}>
        <h2 className={HEAD}>Last {lines.length} games</h2>
        <div className="mt-2 grid grid-cols-2 items-center gap-x-4 gap-y-5 sm:grid-cols-[auto_1fr_auto_auto] sm:gap-x-10 sm:px-4">
          <div className="relative w-28 justify-self-center text-center">
            <svg viewBox="0 0 100 54" role="img" aria-label={`${wr}% win rate`}>
              <path d="M8 50 A42 42 0 0 1 92 50" fill="none" stroke="var(--color-enemy)" strokeWidth="7" strokeLinecap="round" />
              {wr > 0 && <path d="M8 50 A42 42 0 0 1 92 50" fill="none" stroke="var(--color-ally)" strokeWidth="7" strokeLinecap="round" pathLength="100" strokeDasharray={`${wr} 100`} />}
            </svg>
            <p className="-mt-7 text-xl font-extrabold leading-none tabular-nums">{wr}%</p>
            <p className="cap mt-0.5 text-[9px] font-bold text-mute">Win rate</p>
            <p className="mt-0.5 text-xs font-bold tabular-nums"><span className="text-ally">{all.wins}W</span> <span className="text-mute">-</span> <span className="text-enemy">{all.games - all.wins}L</span></p>
          </div>
          <ul className="space-y-1.5 justify-self-center">
            {champs.slice(0, 3).map((c) => {
              const ch = championByKey(c.championId), w = pct(c.wins, c.games);
              return ch && (
                <li key={c.championId} className="flex items-center gap-2.5 text-xs tabular-nums">
                  <Icon kind="champion" id={ch.id} alt={ch.name} size={28} className="rounded" />
                  <span>
                    <span className="block"><span className={`font-bold ${wrTone(w)}`}>{w}%</span> <span className="text-mute">{c.wins}W - {c.games - c.wins}L</span></span>
                    <span className={`block font-bold ${kdaTone(kda(c))}`}>{kda(c).toFixed(1)} <span className="font-normal text-mute">KDA</span></span>
                  </span>
                </li>
              );
            })}
          </ul>
          <Stat label="KDA">
            <p className={`text-3xl font-extrabold leading-tight tabular-nums ${kdaTone(kda(all))}`}>{kda(all).toFixed(2)}</p>
            <p className="text-xs tabular-nums text-mute">{(all.k / n).toFixed(1)} / <span className="text-enemy">{(all.d / n).toFixed(1)}</span> / {(all.a / n).toFixed(1)}</p>
          </Stat>
          <Stat label="Kill participation">
            <p className="text-3xl font-extrabold leading-tight tabular-nums">{kp}%</p>
            <p className="text-xs tabular-nums text-mute">{(all.cs / Math.max(1, all.minutes)).toFixed(1)} CS/m</p>
          </Stat>
        </div>
      </section>
      {[...days].map(([day, ls]) => {
        const real = ls.filter((l) => !l.remake), wins = real.filter((l) => l.win).length, losses = real.length - wins;
        const chip = "rounded px-2 py-0.5 text-[11px] font-bold tabular-nums ring-1";
        return (
          <section key={day}>
            <h2 className="mb-1.5 flex items-center gap-2 px-0.5">
              <span className="mr-auto text-base font-extrabold">{day}</span>
              {wins > 0 && <span className={`${chip} bg-ally/15 text-ally ring-ally/25`}>{wins} win{wins > 1 ? "s" : ""}</span>}
              {losses > 0 && <span className={`${chip} bg-enemy/15 text-enemy ring-enemy/25`}>{losses} loss{losses > 1 ? "es" : ""}</span>}
            </h2>
            <ul className="space-y-1.5">{ls.map((l) => <Row key={l.id} l={l} now={now} region={region} puuid={puuid} />)}</ul>
          </section>
        );
      })}
      {failed > 0 && <p className="text-sm text-mute">{failed} game{failed > 1 ? "s" : ""} could not be loaded (Riot&apos;s servers are busy). Reload to see them.</p>}
    </>
  );
}

export default async function PlayerPage({ params, searchParams }: Props) {
  const { region, riotId } = await params;
  const { q } = await searchParams;
  const reg = regionInfo(region);
  if (!reg) notFound();
  const raw = decodeURIComponent(riotId);
  const id = parseRiotId(raw);
  const self = `/player/${region}/${riotId}`;
  const shell = (body: React.ReactNode) => (<><Header riotId={id ? `${id.name}#${id.tag}` : raw} region={region} />{body}</>);
  if (!id) {
    return shell(<StatePanel title="That's not a Riot ID" tone="error"><p>A Riot ID is your name, then #, then your tag, like <span className="text-ink">Faker#KR1</span>.</p></StatePanel>);
  }

  let account, summoner, ranks, live;
  try {
    account = await getAccount(reg.cluster, id.name, id.tag);
    if (!account) {
      return shell(<StatePanel title="Riot ID not found" tone="error"><p>No account is called <span className="text-ink">{id.name}#{id.tag}</span>. Check the spelling and the tag: tags are not always your server name.</p></StatePanel>);
    }
    [summoner, ranks, live] = await Promise.all([
      getSummoner(reg.platform, account.puuid),
      getRanks(reg.platform, account.puuid),
      getActiveGame(reg.platform, account.puuid).then(Boolean),
    ]);
  } catch (e) {
    const rate = e instanceof RiotError && e.kind === "rate";
    return shell(
      <StatePanel title={rate ? "Riot's servers are busy" : "Profiles are unavailable"} tone="error">
        <p>{rate ? "Too many lookups at once. Try again in a few seconds." : "We can't reach Riot right now. Try again in a moment."}</p>
        <ButtonLink href={self} primary>Try again</ButtonLink>
      </StatePanel>,
    );
  }
  if (!summoner) {
    return shell(<StatePanel title={`Not on ${reg.label}`} tone="error"><p><span className="text-ink">{account.gameName}#{account.tagLine}</span> exists but has never played on {reg.label}. Pick the right server in the search bar above.</p></StatePanel>);
  }

  const tab = TABS.find((t) => t[0] === q) ?? TABS[0];
  const queue = tab[2];
  const gameHref = `/game/${region}/${riotId}`;
  const tabCls = (on: boolean) => `-mb-px inline-flex h-11 items-center border-b-2 px-3 text-sm font-semibold ${on ? "border-label text-ink" : "border-transparent text-mute hover:text-ink"}`;
  return shell(
    <main className="mx-auto max-w-[1240px] space-y-3 px-3 pb-12 pt-5 sm:px-6">
      <section className={`${PANEL} rise`}>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-4 p-5">
          <span className="relative shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://ddragon.leagueoflegends.com/cdn/${ddVersion}/img/profileicon/${summoner.profileIconId}.png`} alt="" width={80} height={80} className="size-20 rounded-lg ring-1 ring-white/15" />
            <span className="absolute bottom-0 right-0 rounded-tl-md rounded-br-lg bg-black/80 px-1.5 text-[11px] font-bold tabular-nums">{summoner.summonerLevel}</span>
          </span>
          <div className="min-w-[13rem] flex-1">
            <h1 className="flex flex-wrap items-baseline gap-x-2 text-[26px] font-extrabold leading-tight tracking-tight">
              <span className="truncate">{account.gameName}</span>
              <span className="text-base font-semibold text-mute">#{account.tagLine}</span>
              <span className="cap self-center rounded bg-white/[0.08] px-1.5 py-0.5 text-[10px] font-bold tracking-wider ring-1 ring-white/10">{reg.label}</span>
            </h1>
            <p className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
              <a href={self} className="inline-flex h-7 items-center gap-2 rounded bg-white/[0.07] px-2.5 font-bold ring-1 ring-white/10 hover:bg-white/[0.13]">
                <span aria-hidden className="size-1.5 rounded-full bg-gold" />Update
              </a>
              {live ? (
                <a href={gameHref} className="btn-grad inline-flex h-7 items-center gap-2 rounded px-2.5 font-bold">
                  <span aria-hidden className="size-1.5 rounded-full bg-white motion-safe:animate-pulse" />In game: see the live build
                </a>
              ) : <span className="text-mute">Not in a game right now</span>}
            </p>
          </div>
        </div>
        <nav aria-label="Profile" className="flex gap-1 border-t border-white/[0.08] px-4">
          <span aria-current="page" className={tabCls(true)}>Overview</span>
          <Link href={gameHref} className={tabCls(false)}>Live</Link>
          <Link href="/build" className={tabCls(false)}>Champion builds</Link>
        </nav>
      </section>

      <div className="grid gap-3 lg:grid-cols-[296px_minmax(0,1fr)]">
        <aside className="space-y-3">
          <RankCard title="Ranked Solo" r={ranks.find((r) => r.queueType === "RANKED_SOLO_5x5")} />
          <RankCard title="Ranked Flex" r={ranks.find((r) => r.queueType === "RANKED_FLEX_SR")} />
          <nav aria-label="Queue" className={`${PANEL} grid grid-cols-4 gap-1 p-1`}>
            {TABS.map(([slug, label]) => (
              <Link key={slug} href={slug === "all" ? self : `${self}?q=${slug}`} aria-current={slug === tab[0] ? "page" : undefined}
                className={`inline-flex h-8 items-center justify-center rounded text-sm font-semibold ${slug === tab[0] ? "bg-white/[0.12] text-ink ring-1 ring-white/15" : "text-mute hover:bg-white/[0.06] hover:text-ink"}`}>{label}</Link>
            ))}
          </nav>
          <Suspense key={tab[0]} fallback={<div className="skel h-64 rounded-lg" />}>
            <Champions cluster={reg.cluster} puuid={account.puuid} queue={queue} />
          </Suspense>
        </aside>
        <div className="min-w-0 space-y-3">
          <Suspense key={tab[0]} fallback={<div className="space-y-1.5"><div className="skel h-36 rounded-lg" />{[0, 1, 2, 3, 4].map((i) => <div key={i} className="skel h-16 rounded-md" />)}</div>}>
            <History cluster={reg.cluster} puuid={account.puuid} queue={queue} region={region} />
          </Suspense>
        </div>
      </div>
    </main>,
  );
}
