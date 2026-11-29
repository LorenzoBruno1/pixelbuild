import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Intro, Teams, type Slot } from "@/components/Draft";
import { BuildView, NoBuildData } from "@/components/BuildView";
import { ChampionPicker } from "@/components/ChampionPicker";
import { ButtonLink, StatePanel } from "@/components/StatePanel";
import { Icon } from "@/components/Icon";
import { GameClock } from "@/components/GameClock";
import { parseRiotId, regionInfo } from "@/lib/regions";
import { RiotError, getAccount, getActiveGame, getSoloRank, hasSummoner, type Participant } from "@/lib/riot";
import { allChampions, antiHeal, championByKey, compModel, loadBuild, offense, profiles, rolePriors, rune, spell } from "@/lib/dd";
import { bestBuild, compLifts, playstyle, type RealRole } from "@/lib/plan";
import { ROLES, recommend, type Role } from "@/lib/recommend";
import { deduceRoles } from "@/lib/roles";

type Props = { params: Promise<{ region: string; riotId: string }>; searchParams: Promise<{ role?: string }> };

const QUEUES: Record<number, string> = { 420: "Solo/Duo", 440: "Flex", 400: "Normal Draft", 430: "Normal Blind", 490: "Quickplay", 450: "ARAM", 1700: "Arena", 1900: "URF" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { riotId } = await params;
  const id = parseRiotId(decodeURIComponent(riotId));
  return {
    title: id ? `${id.name}#${id.tag} live game` : "Live game",
    robots: { index: false, follow: false },
  };
}

const APEX = new Set(["MASTER", "GRANDMASTER", "CHALLENGER"]);

/** Rank as the game shows it: the tier crest (public/dd/rank, from CommunityDragon), division and LP, then the win rate. */
async function RankLine({ platform, puuid }: { platform: string; puuid: string }) {
  try {
    const r = await getSoloRank(platform, puuid);
    if (!r) {
      return (
        <span className="grid grid-cols-[1.9em_8.8em] items-center gap-x-1 whitespace-nowrap text-mute">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/dd/rank/unranked.svg" alt="" width={24} height={18} className="h-[18px] w-6 opacity-60" />Unranked
        </span>
      );
    }
    const full = r.tier[0] + r.tier.slice(1).toLowerCase();
    const apex = APEX.has(r.tier);
    const wr = Math.round((100 * r.wins) / Math.max(1, r.wins + r.losses));
    const label = `${full}${apex ? "" : ` ${r.rank}`}, ${r.leaguePoints} LP, ${wr}% win rate`;
    return (
      <span className="grid grid-cols-[1.9em_6.3em_2.5em] items-center gap-x-1 whitespace-nowrap" title={label}>
        <span className="sr-only">{label}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/dd/rank/${r.tier.toLowerCase()}.svg`} alt="" width={24} height={18} className="h-[18px] w-6 drop-shadow-[0_0_8px_rgb(255_255_255/0.25)]" />
        <span aria-hidden className="font-display font-bold text-ink">{apex ? "" : `${r.rank} · `}{r.leaguePoints.toLocaleString("en-US")} LP</span>
        <span aria-hidden className={`text-right font-semibold ${wr >= 55 ? "text-ally" : wr < 50 ? "text-enemy" : "text-mute"}`}>{wr}%</span>
      </span>
    );
  } catch {
    return <span className="text-mute">Rank unavailable</span>;
  }
}

function slotOf(p: Participant, role: Role | undefined, platform: string, me: boolean): Slot {
  const c = championByKey(p.championId);
  const hidden = !p.puuid;
  return {
    champ: c && { id: c.id, name: c.name },
    role,
    me,
    // Hidden (streamer mode) players: never show or look up who they are.
    riotId: p.bot ? "Bot" : hidden ? "Hidden player" : p.riotId,
    spells: [p.spell1Id, p.spell2Id].map((s) => spell(s)).filter(Boolean),
    keystone: p.perks?.perkIds?.[0] ? { id: p.perks.perkIds[0], name: rune(p.perks.perkIds[0])?.name ?? "Keystone" } : undefined,
    rank: hidden || p.bot ? undefined : (
      <Suspense fallback={<span className="skel inline-block h-3 w-20 align-middle" />}>
        <RankLine platform={platform} puuid={p.puuid!} />
      </Suspense>
    ),
  };
}

export default async function GamePage({ params, searchParams }: Props) {
  const { region, riotId } = await params;
  const { role: roleParam } = await searchParams;
  const reg = regionInfo(region);
  if (!reg) notFound();
  const raw = decodeURIComponent(riotId);
  const id = parseRiotId(raw);
  const self = `/game/${region}/${riotId}`;
  const shell = (body: React.ReactNode) => (
    <>
      <Header riotId={id ? `${id.name}#${id.tag}` : raw} region={region} />
      {body}
    </>
  );

  if (!id) {
    return shell(
      <StatePanel title="That's not a Riot ID" tone="error">
        <p>A Riot ID is your name, then #, then your tag, like <span className="text-ink">Faker#KR1</span>. You&apos;ll find it in the League client, at the top of your profile.</p>
      </StatePanel>,
    );
  }

  let account, game;
  try {
    account = await getAccount(reg.cluster, id.name, id.tag);
    if (!account) {
      return shell(
        <StatePanel title="Riot ID not found" tone="error">
          <p>No account is called <span className="text-ink">{id.name}#{id.tag}</span>. Check the spelling and the tag: tags are not always your server name.</p>
        </StatePanel>,
      );
    }
    game = await getActiveGame(reg.platform, account.puuid);
    if (!game) {
      const onServer = await hasSummoner(reg.platform, account.puuid);
      const champions = allChampions();
      return shell(
        onServer ? (
          <StatePanel title="Not in a game right now">
            <p><span className="text-ink">{account.gameName}#{account.tagLine}</span> isn&apos;t in a game on {reg.label}. Live games show up once the loading screen starts.</p>
            <div className="flex flex-wrap gap-3"><ButtonLink href={self} primary>Check again</ButtonLink></div>
            <div className="pt-4"><ChampionPicker champions={champions} hrefTemplate="/build/{id}" label="Or pick your champion and build the enemy comp yourself" /></div>
          </StatePanel>
        ) : (
          <StatePanel title={`Not on ${reg.label}`} tone="error">
            <p><span className="text-ink">{account.gameName}#{account.tagLine}</span> exists but has never played on {reg.label}. Pick the right server in the search bar above.</p>
          </StatePanel>
        ),
      );
    }
  } catch (e) {
    if (e instanceof RiotError && e.kind === "rate") {
      return shell(
        <StatePanel title="Riot's servers are busy" tone="error">
          <p>Too many lookups at once. Try again in a few seconds{e.retryAfter > 2 ? ` (about ${e.retryAfter} s)` : ""}.</p>
          <ButtonLink href={self} primary>Try again</ButtonLink>
        </StatePanel>,
      );
    }
    return shell(
      <StatePanel title="Live games are unavailable" tone="error">
        <p>We can&apos;t reach Riot right now. Your build is still one click away: pick your champion below.</p>
        <ChampionPicker champions={allChampions()} hrefTemplate="/build/{id}" label="Your champion" />
      </StatePanel>,
    );
  }

  const me = game.participants.find((p) => p.puuid === account.puuid);
  if (!me) {
    return shell(
      <StatePanel title="This player is hidden">
        <p>This account is in streamer mode for this game, so we don&apos;t show it. Pick your champion to get the build anyway.</p>
        <ChampionPicker champions={allChampions()} hrefTemplate="/build/{id}" label="Your champion" />
      </StatePanel>,
    );
  }

  const classic = game.gameMode === "CLASSIC";
  const sides = [me.teamId, me.teamId === 100 ? 200 : 100].map((t) => game.participants.filter((p) => p.teamId === t));
  const roleMap = new Map<Participant, Role>();
  if (classic) {
    for (const team of sides) {
      const roles = deduceRoles(team.map((p) => ({ ...p, tags: championByKey(p.championId)?.tags })), rolePriors);
      team.forEach((p, i) => roleMap.set(p, roles[i]));
    }
    // One-click correction of the searched player's role: swap with the teammate who had it.
    const asked = ROLES.find((r) => r === roleParam);
    if (asked && roleMap.get(me) !== asked) {
      const mate = sides[0].find((p) => roleMap.get(p) === asked);
      if (mate) roleMap.set(mate, roleMap.get(me)!);
      roleMap.set(me, asked);
    }
  }
  const order = (team: Participant[]) => (classic ? [...team].sort((a, b) => ROLES.indexOf(roleMap.get(a)!) - ROLES.indexOf(roleMap.get(b)!)) : team);
  const [allies, enemies] = sides.map(order);

  const myChamp = championByKey(me.championId);
  const build = myChamp ? await loadBuild(myChamp.id) : null;
  const enemyChamps = enemies.map((p) => championByKey(p.championId)).filter((c) => c !== null);
  const rec = build ? recommend(build, roleMap.get(me) ?? null, enemyChamps) : null;
  const data = rec ? (rec.picks.data as RealRole) : null;
  const players = (team: Participant[]) => team.flatMap((p) => { const champ = championByKey(p.championId); return champ ? [{ champ, role: roleMap.get(p), keystone: p.perks?.perkIds?.[0] }] : []; });

  const allySlots = allies.map((p) => slotOf(p, roleMap.get(p), reg.platform, p === me));
  const enemySlots = enemies.map((p) => slotOf(p, roleMap.get(p), reg.platform, false));

  return shell(
    <main className="mx-auto grid max-w-[1240px] gap-x-6 gap-y-4 px-3 pb-12 pt-5 sm:px-6 lg:grid-cols-[300px_minmax(0,1fr)]">
      <h1 className="sr-only">{account.gameName}#{account.tagLine} live game</h1>
      {/* The face-off plays once on arrival, not again when the role is corrected. */}
      {!roleParam && <Intro allies={allySlots} enemies={enemySlots} />}

      <aside className="flex flex-col gap-3 lg:sticky lg:top-[5.25rem] lg:h-[calc(100dvh-6.25rem)] lg:self-start">
        <div className="flex shrink-0 flex-wrap items-center gap-1.5 text-[11px]">
          <span className="inline-flex items-center gap-2 rounded-full bg-enemy/10 py-1 pl-2.5 pr-3 ring-1 ring-enemy/30">
            <span aria-hidden className="size-2 rounded-full bg-enemy shadow-[0_0_10px_var(--color-enemy)] motion-safe:animate-pulse" />
            <span className="cap text-[10px] font-bold text-enemy">Live</span>
            {game.gameStartTime > 0 ? <GameClock start={game.gameStartTime} /> : <span className="font-semibold text-ink">Loading screen</span>}
          </span>
          <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-mute ring-1 ring-white/10">{QUEUES[game.gameQueueConfigId] ?? game.gameMode}</span>
          {classic && <span className="ml-auto text-mute underline decoration-dotted underline-offset-2" title="Riot does not send roles for a live game: we deduce them from champions and summoner spells. Use the role tabs if yours is wrong.">Roles guessed</span>}
        </div>
        <Teams allies={allySlots} enemies={enemySlots} />
        {game.bannedChampions.some((b) => b.championId > 0) && (
          <div className="flex shrink-0 flex-wrap items-center gap-1 text-xs text-mute">
            <span className="cap mr-1">Bans</span>
            {game.bannedChampions.map((b) => {
              const c = championByKey(b.championId);
              return c && <Icon key={`${b.teamId}-${b.pickTurn}`} kind="champion" id={c.id} alt={`${c.name} banned`} size={22} className="grayscale" />;
            })}
          </div>
        )}
      </aside>

      <div className="min-w-0">
        {myChamp && rec && build ? (
          <BuildView
            championId={myChamp.id}
            championName={myChamp.name}
            patch={build.patch}
            role={rec.picks.role}
            data={data!}
            roles={Object.keys(build.roles) as Role[]}
            roleHref={(r) => `${self}?role=${r}`}
            build={bestBuild(data!, compLifts(compModel, data!, enemyChamps, profiles, players(allies).map((p) => p.champ).filter((c) => c.id !== myChamp.id)), offense, rec.picks.boots, antiHeal)}
            style={playstyle({ champ: myChamp, role: rec.picks.role }, players(allies), players(enemies), data!.vs, profiles)}
          />
        ) : (
          <NoBuildData championName={myChamp?.name ?? "This champion"}>
            <ChampionPicker
              champions={allChampions()}
              hrefTemplate={`/build/{id}?vs=${enemyChamps.map((c) => c.id).join(",")}`}
              label="See another champion's build against these opponents"
            />
          </NoBuildData>
        )}
      </div>
    </main>,
  );
}
