import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { AdSlot } from "@/components/AdSlot";
import { Draft, type Slot } from "@/components/Draft";
import { BuildView, NoBuildData } from "@/components/BuildView";
import { ChampionPicker } from "@/components/ChampionPicker";
import { ButtonLink, StatePanel } from "@/components/StatePanel";
import { Icon } from "@/components/Icon";
import { parseRiotId, regionInfo } from "@/lib/regions";
import { RiotError, getAccount, getActiveGame, getSoloRank, hasSummoner, type Participant } from "@/lib/riot";
import { allChampions, championByKey, loadBuild, rolePriors, rune, spell } from "@/lib/dd";
import { ROLES, recommend, type Role } from "@/lib/recommend";
import { deduceRoles } from "@/lib/roles";

type Props = { params: Promise<{ region: string; riotId: string }>; searchParams: Promise<{ role?: string }> };

const QUEUES: Record<number, string> = { 420: "Ranked Solo/Duo", 440: "Ranked Flex", 400: "Normal Draft", 430: "Normal Blind", 490: "Quickplay", 450: "ARAM", 1700: "Arena", 1900: "URF" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { riotId } = await params;
  const id = parseRiotId(decodeURIComponent(riotId));
  return {
    title: id ? `${id.name}#${id.tag} live game` : "Live game",
    robots: { index: false, follow: false },
  };
}

async function RankLine({ platform, puuid }: { platform: string; puuid: string }) {
  try {
    const r = await getSoloRank(platform, puuid);
    if (!r) return <span className="text-mute">Unranked</span>;
    const apex = ["MASTER", "GRANDMASTER", "CHALLENGER"].includes(r.tier);
    const tier = r.tier[0] + r.tier.slice(1).toLowerCase();
    const wr = Math.round((100 * r.wins) / Math.max(1, r.wins + r.losses));
    return <span><span className="whitespace-nowrap">{tier}{apex ? "" : ` ${r.rank}`} · {r.leaguePoints} LP</span> <span className="whitespace-nowrap text-mute">{wr}% WR</span></span>;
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
      <Suspense fallback={<span className="skel inline-block h-3 w-24 align-middle" />}>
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
      <div className="py-3"><AdSlot size="leaderboard" /></div>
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
  const bans = (t: number) => game.bannedChampions.filter((b) => b.teamId === t && b.championId > 0);
  const minutes = Math.max(0, Math.floor((Date.now() - game.gameStartTime) / 60000));

  return shell(
    <main className="space-y-6 pb-12">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-3 sm:px-6 lg:px-8">
        <h1 className="cap text-xl font-bold sm:text-2xl">
          {account.gameName}<span className="text-mute">#{account.tagLine}</span> · live game
        </h1>
        <p className="text-sm text-mute">
          {reg.label} · {QUEUES[game.gameQueueConfigId] ?? game.gameMode} · {game.gameStartTime > 0 ? `${minutes} min in` : "loading screen"}
          {classic && " · roles are guessed"}
        </p>
      </div>

      <Draft
        allies={allies.map((p) => slotOf(p, roleMap.get(p), reg.platform, p === me))}
        enemies={enemies.map((p) => slotOf(p, roleMap.get(p), reg.platform, false))}
      />

      {game.bannedChampions.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-3 text-xs text-mute sm:px-6 lg:px-8">
          {[me.teamId, me.teamId === 100 ? 200 : 100].map((t) => (
            <div key={t} className="flex items-center gap-1.5">
              <span className="cap mr-1">Bans</span>
              {bans(t).map((b) => {
                const c = championByKey(b.championId);
                return c && <Icon key={b.pickTurn} kind="champion" id={c.id} alt={`${c.name} banned`} size={24} className="grayscale" />;
              })}
            </div>
          ))}
        </div>
      )}

      <div className="mx-auto flex max-w-[1400px] gap-6 px-3 sm:px-6 lg:px-8">
        <div className="min-w-0 flex-1">
          {myChamp && rec && build ? (
            <BuildView
              championName={myChamp.name}
              patch={build.patch}
              picks={rec.picks}
              reasons={rec.reasons}
              roles={Object.keys(build.roles) as Role[]}
              roleHref={(r) => `${self}?role=${r}`}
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
        <aside className="sticky top-4 hidden self-start lg:block"><AdSlot size="skyscraper" /></aside>
      </div>
    </main>,
  );
}
