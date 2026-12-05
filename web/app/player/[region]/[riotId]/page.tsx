import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, cache } from "react";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { ButtonLink, StatePanel } from "@/components/StatePanel";
import { championByKey, ddVersion, item, rune, spell } from "@/lib/dd";
import { ago, kda, lineOf, summarize, type Line } from "@/lib/profile";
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

function Busy({ what }: { what: string }) {
  return <p className="card p-5 text-sm text-mute">Riot&apos;s servers are busy: {what} could not be loaded. Reload the page in a few seconds.</p>;
}

function RankCard({ title, r }: { title: string; r?: Rank }) {
  const wr = r ? pct(r.wins, r.wins + r.losses) : 0;
  return (
    <section className="card p-4">
      <h2 className="cap text-[11px] font-bold text-label">{title}</h2>
      <div className="mt-3 flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/dd/rank/${r ? r.tier.toLowerCase() : "unranked"}.svg`} alt="" width={52} height={40} className={`h-10 w-[52px] ${r ? "drop-shadow-[0_0_14px_rgb(255_255_255/0.3)]" : "opacity-50"}`} />
        {r ? (
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-bold leading-tight">{r.tier[0] + r.tier.slice(1).toLowerCase()}{APEX.has(r.tier) ? "" : ` ${r.rank}`} <span className="grad-text">{r.leaguePoints.toLocaleString("en-US")} LP</span></p>
            <p className="text-sm text-mute">{r.wins}W {r.losses}L <span className={`font-semibold ${wrTone(wr)}`}>{wr}%</span></p>
          </div>
        ) : <p className="text-mute">Unranked</p>}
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
    <section className="card p-4">
      <h2 className="cap text-[11px] font-bold text-label">Champions, last {lines.length} games</h2>
      <ul className="mt-2 divide-y divide-white/[0.06]">
        {champs.slice(0, 7).map((c) => {
          const ch = championByKey(c.championId), wr = pct(c.wins, c.games);
          return ch && (
            <li key={c.championId}>
              <Link href={`/build/${ch.id}`} className="flex items-center gap-3 rounded-lg py-2 hover:bg-white/[0.04]">
                <Icon kind="champion" id={ch.id} alt="" size={36} className="rounded-lg" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{ch.name}</span>
                  <span className="block text-xs text-mute">{kda(c).toFixed(1)} KDA · {(c.cs / c.minutes).toFixed(1)} CS/m</span>
                </span>
                <span className="text-right">
                  <span className={`block font-display font-bold ${wrTone(wr)}`}>{wr}%</span>
                  <span className="block text-xs text-mute">{c.wins}W {c.games - c.wins}L</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Items({ me }: { me: MatchPlayer }) {
  const ids = [me.item0, me.item1, me.item2, me.item3, me.item4, me.item5, me.item6];
  return (
    <span className="flex gap-1">
      {ids.map((id, i) => {
        const it = id ? item(id) : undefined;
        return it
          ? <Icon key={i} kind="item" id={id} alt={it.name} size={26} className={i === 6 ? "ml-1 rounded-full" : "rounded-md"} />
          : <span key={i} aria-hidden className={`size-[26px] bg-white/[0.05] ${i === 6 ? "ml-1 rounded-full" : "rounded-md"}`} />;
      })}
    </span>
  );
}

function Team({ players, me, region }: { players: MatchPlayer[]; me: string; region: string }) {
  return (
    <span className="flex gap-0.5">
      {players.map((p, i) => {
        const ch = championByKey(p.championId);
        const who = p.riotIdGameName && p.riotIdTagline ? `${p.riotIdGameName}#${p.riotIdTagline}` : "";
        const img = ch ? <Icon kind="champion" id={ch.id} alt={`${ch.name}${who ? `, ${who}` : ""}`} size={20} className={`rounded ${p.puuid === me ? "ring-2 ring-gold" : ""}`} /> : <span className="size-5" />;
        return who && p.puuid !== me
          ? <Link key={i} href={`/player/${region}/${riotIdSlug(p.riotIdGameName!, p.riotIdTagline!)}`} className="hover:brightness-125">{img}</Link>
          : <span key={i}>{img}</span>;
      })}
    </span>
  );
}

function Row({ l, now, region, puuid }: { l: Line; now: number; region: string; puuid: string }) {
  const { me } = l;
  const ch = championByKey(me.championId), foe = l.foe && championByKey(l.foe.championId);
  const keystone = me.perks?.styles[0]?.selections[0]?.perk, second = me.perks?.styles[1]?.style;
  const ratio = kda({ k: me.kills, d: me.deaths, a: me.assists });
  const tone = l.remake ? "bg-white/[0.04]" : l.win ? "tint-ally" : "tint-enemy";
  return (
    <li className={`lift flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl py-2.5 pl-4 pr-3 ring-1 ring-white/[0.06] transition-[filter] hover:brightness-110 ${tone}`}>
      <div className="w-24 shrink-0 text-xs leading-snug">
        <p className={`font-display text-sm font-bold ${l.remake ? "text-mute" : l.win ? "text-ally" : "text-enemy"}`}>{l.remake ? "Remake" : l.win ? "Victory" : "Defeat"}</p>
        <p className="font-semibold text-ink">{QUEUES[l.queue] ?? "Other"} <span className="font-normal text-mute">{Math.floor(l.minutes)}:{String(Math.floor((l.minutes % 1) * 60)).padStart(2, "0")}</span></p>
        <p className="text-mute">{ago(l.end, now)}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        {ch && <Icon kind="champion" id={ch.id} alt={ch.name} size={48} className="rounded-xl" />}
        <span className="grid grid-cols-2 gap-1">
          {[me.summoner1Id, me.summoner2Id].map((s) => { const sp = spell(s); return sp ? <Icon key={s} kind="spell" id={sp.id} alt={sp.name} size={22} className="rounded-md" /> : <span key={s} className="size-[22px]" />; })}
          {keystone ? <Icon kind="rune" id={keystone} alt={rune(keystone)?.name ?? "Keystone"} size={22} className="rounded-full bg-black/40" /> : <span className="size-[22px]" />}
          {second ? <Icon kind="rune" id={second} alt={rune(second)?.name ?? "Secondary tree"} size={22} className="rounded-full bg-black/40 p-0.5" /> : <span className="size-[22px]" />}
        </span>
        {foe && (
          <span className="ml-1 flex items-center gap-1 text-[10px] font-bold text-mute max-sm:hidden">
            VS<Icon kind="champion" id={foe.id} alt={`against ${foe.name}`} size={26} className="rounded-full" />
          </span>
        )}
      </div>
      <div className="w-24 shrink-0">
        <p className="font-display text-lg font-bold leading-tight">{me.kills}<span className="text-mute"> / </span><span className="text-enemy">{me.deaths}</span><span className="text-mute"> / </span>{me.assists}</p>
        <p className={`text-xs font-semibold ${kdaTone(ratio)}`}>{me.deaths ? `${ratio.toFixed(1)} KDA` : "Perfect KDA"}</p>
      </div>
      <div className="w-20 shrink-0 text-xs leading-snug text-mute">
        <p><span className="font-semibold text-ink">{(l.cs / Math.max(1, l.minutes)).toFixed(1)}</span> CS/m</p>
        <p><span className="font-semibold text-ink">{Math.round(l.kp * 100)}%</span> KP</p>
        <p><span className="font-semibold text-ink">{me.visionScore}</span> vision</p>
      </div>
      <Items me={me} />
      <div className="ml-auto flex flex-col gap-0.5 max-lg:hidden">
        <Team players={l.teams[0]} me={puuid} region={region} />
        <Team players={l.teams[1]} me={puuid} region={region} />
      </div>
    </li>
  );
}

async function History({ cluster, puuid, queue, region }: { cluster: string; puuid: string; queue?: number; region: string }) {
  let lines, failed;
  try { ({ lines, failed } = await loadLines(cluster, puuid, queue)); } catch { return <Busy what="the match history" />; }
  if (!lines.length) return failed ? <Busy what="the match history" /> : <p className="card p-5 text-mute">No recent games in this queue.</p>;
  const now = Date.now();
  const { all, champs } = summarize(lines);
  const wr = pct(all.wins, all.games);
  const days = new Map<string, Line[]>();
  for (const l of lines) {
    const day = new Date(l.end).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
    days.set(day, [...(days.get(day) ?? []), l]);
  }
  return (
    <>
      <section className="card flex flex-wrap items-center gap-x-8 gap-y-4 p-5">
        <h2 className="cap w-full text-[11px] font-bold text-label">Last {lines.length} games</h2>
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 36 36" className="size-20 -rotate-90" role="img" aria-label={`${wr}% win rate`}>
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--color-enemy)" strokeWidth="3.5" opacity=".75" />
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--color-ally)" strokeWidth="3.5" strokeLinecap="round" pathLength="100" strokeDasharray={`${wr} 100`} />
          </svg>
          <div>
            <p className={`font-display text-3xl font-bold leading-none ${wrTone(wr)}`}>{wr}%</p>
            <p className="mt-1 text-sm"><span className="font-semibold text-ally">{all.wins}W</span> <span className="font-semibold text-enemy">{all.games - all.wins}L</span></p>
          </div>
        </div>
        <div>
          <p className={`font-display text-3xl font-bold leading-none ${kdaTone(kda(all))}`}>{kda(all).toFixed(2)} <span className="text-sm text-mute">KDA</span></p>
          <p className="mt-1 text-sm text-mute">{(all.k / all.games).toFixed(1)} / <span className="text-enemy">{(all.d / all.games).toFixed(1)}</span> / {(all.a / all.games).toFixed(1)} · {(all.cs / all.minutes).toFixed(1)} CS/m</p>
        </div>
        <ul className="ml-auto space-y-1.5 max-sm:ml-0">
          {champs.slice(0, 3).map((c) => {
            const ch = championByKey(c.championId), w = pct(c.wins, c.games);
            return ch && (
              <li key={c.championId} className="flex items-center gap-2 text-sm">
                <Icon kind="champion" id={ch.id} alt={ch.name} size={24} className="rounded-md" />
                <span className={`w-10 font-bold ${wrTone(w)}`}>{w}%</span>
                <span className="text-mute">{c.wins}W {c.games - c.wins}L · {kda(c).toFixed(1)} KDA</span>
              </li>
            );
          })}
        </ul>
      </section>
      {[...days].map(([day, ls]) => {
        const played = ls.filter((l) => !l.remake), wins = played.filter((l) => l.win).length;
        return (
          <section key={day}>
            <h2 className="mb-2 mt-1 flex items-baseline gap-3 px-1">
              <span className="font-display text-lg font-bold">{day}</span>
              <span className="text-xs text-mute"><span className="font-semibold text-ally">{wins}W</span> <span className="font-semibold text-enemy">{played.length - wins}L</span></span>
            </h2>
            <ul className="space-y-2">{ls.map((l) => <Row key={l.id} l={l} now={now} region={region} puuid={puuid} />)}</ul>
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
  return shell(
    <main className="mx-auto max-w-[1240px] space-y-4 px-3 pb-12 pt-5 sm:px-6">
      <section className="card rise flex flex-wrap items-center gap-x-5 gap-y-4 p-5">
        <span className="relative shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://ddragon.leagueoflegends.com/cdn/${ddVersion}/img/profileicon/${summoner.profileIconId}.png`} alt="" width={88} height={88} className="size-[88px] rounded-3xl ring-2 ring-white/15" />
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-night px-2 py-0.5 text-xs font-bold ring-1 ring-white/15">{summoner.summonerLevel}</span>
        </span>
        <div className="min-w-[13rem] flex-1">
          <h1 className="truncate font-display text-3xl font-bold tracking-tight sm:text-4xl">{account.gameName} <span className="text-xl font-semibold text-mute sm:text-2xl">#{account.tagLine}</span></h1>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="cap rounded-full bg-white/[0.06] px-2.5 py-1 font-bold ring-1 ring-white/10">{reg.label}</span>
            {live ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-enemy/10 px-2.5 py-1 ring-1 ring-enemy/30">
                <span aria-hidden className="size-2 rounded-full bg-enemy shadow-[0_0_10px_var(--color-enemy)] motion-safe:animate-pulse" />
                <span className="cap font-bold text-enemy">In game</span>
              </span>
            ) : <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-mute ring-1 ring-white/10">Not in a game right now</span>}
          </p>
        </div>
        {live
          ? <ButtonLink href={gameHref} primary>See the live build</ButtonLink>
          : <ButtonLink href={self}>Check again</ButtonLink>}
      </section>

      <div className="grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="space-y-4">
          <RankCard title="Ranked Solo/Duo" r={ranks.find((r) => r.queueType === "RANKED_SOLO_5x5")} />
          <RankCard title="Ranked Flex" r={ranks.find((r) => r.queueType === "RANKED_FLEX_SR")} />
          <Suspense key={tab[0]} fallback={<div className="skel h-64 rounded-[22px]" />}>
            <Champions cluster={reg.cluster} puuid={account.puuid} queue={queue} />
          </Suspense>
        </aside>
        <div className="min-w-0 space-y-4">
          <nav aria-label="Queue" className="flex gap-1.5">
            {TABS.map(([slug, label]) => (
              <Link key={slug} href={slug === "all" ? self : `${self}?q=${slug}`} aria-current={slug === tab[0] ? "page" : undefined}
                className={`inline-flex h-9 items-center rounded-full px-4 text-sm font-semibold ring-1 ring-white/10 ${slug === tab[0] ? "btn-grad" : "bg-white/[0.06] text-mute hover:bg-white/[0.12] hover:text-ink"}`}>{label}</Link>
            ))}
          </nav>
          <Suspense key={tab[0]} fallback={<div className="space-y-2"><div className="skel h-32 rounded-[22px]" />{[0, 1, 2, 3, 4].map((i) => <div key={i} className="skel h-[72px] rounded-2xl" />)}</div>}>
            <History cluster={reg.cluster} puuid={account.puuid} queue={queue} region={region} />
          </Suspense>
        </div>
      </div>
    </main>,
  );
}
