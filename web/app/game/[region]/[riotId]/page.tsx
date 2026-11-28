import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Intro, Teams, type Slot } from "@/components/Draft";
import { BuildView, NoBuildData } from "@/components/BuildView";
import { ChampionPicker } from "@/components/ChampionPicker";
import { ButtonLink, StatePanel } from "@/components/StatePanel";
import { Icon } from "@/components/Icon";
import { parseRiotId, regionInfo } from "@/lib/regions";
import { RiotError, getAccount, getActiveGame, getSoloRank, hasSummoner, type Participant } from "@/lib/riot";
import { allChampions, antiHeal, championByKey, compModel, loadBuild, offense, profiles, rolePriors, rune, spell } from "@/lib/dd";
import { bestBuild, compLifts, playstyle, type RealRole } from "@/lib/plan";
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

const APEX: Record<string, string> = { CHALLENGER: "C", GRANDMASTER: "GM", MASTER: "M" };
const DIVISION: Record<string, string> = { I: "1", II: "2", III: "3", IV: "4" };
const TIER_COLOR: Record<string, string> = {
  IRON: "#8a7f7a", BRONZE: "#b5794c", SILVER: "#a9b6c4", GOLD: "#e0ad3f", PLATINUM: "#45c1b2",
  EMERALD: "#35c878", DIAMOND: "#7d97ff", MASTER: "#c06cf5", GRANDMASTER: "#f0555a", CHALLENGER: "#f5dc86",
};

/**
 * Our own rank mark (Riot's emblems are not in Data Dragon): the tier code inside a ring in the tier
 * colour, filled by LP toward the next division. Master and above have no 100 LP cap, so the ring is full.
 */
function RankRing({ tier, code, lp }: { tier: string; code: string; lp: number }) {
  const color = TIER_COLOR[tier] ?? "#8d9ab8";
  const C = 2 * Math.PI * 10;
  const fill = APEX[tier] ? 1 : Math.min(1, Math.max(0, lp / 100));
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-7 shrink-0">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth="2.5" />
      <circle cx="12" cy="12" r="10" fill="none" stroke={color} strokeWidth="2.5" strokeDasharray={`${fill * C} ${C}`} transform="rotate(-90 12 12)" />
      <text x="12" y="12" textAnchor="middle" dominantBaseline="central" fill={color} fontSize={code.length > 1 ? 8.5 : 10} fontWeight="700" style={{ fontFamily: "var(--font-display)" }}>{code}</text>
    </svg>
  );
}

async function RankLine({ platform, puuid }: { platform: string; puuid: string }) {
  try {
    const r = await getSoloRank(platform, puuid);
    if (!r) return <span className="text-mute">Unranked</span>;
    const full = r.tier[0] + r.tier.slice(1).toLowerCase();
    const code = APEX[r.tier] ?? `${r.tier[0]}${DIVISION[r.rank] ?? ""}`;
    const wr = Math.round((100 * r.wins) / Math.max(1, r.wins + r.losses));
    const label = `${full}${APEX[r.tier] ? "" : ` ${r.rank}`}, ${r.leaguePoints} LP, ${wr}% win rate`;
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap" title={label}>
        <span className="sr-only">{label}</span>
        <RankRing tier={r.tier} code={code} lp={r.leaguePoints} />
        <span aria-hidden className="text-left leading-tight">
          <span className="block">{r.leaguePoints} LP</span>
          <span className="block text-mute">{wr}% WR</span>
        </span>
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
  const players = (team: Participant[]) => team.flatMap((p) => { const champ = championByKey(p.championId); return champ ? [{ champ, role: roleMap.get(p) }] : []; });
  const minutes = Math.max(0, Math.floor((Date.now() - game.gameStartTime) / 60000));

  const allySlots = allies.map((p) => slotOf(p, roleMap.get(p), reg.platform, p === me));
  const enemySlots = enemies.map((p) => slotOf(p, roleMap.get(p), reg.platform, false));

  return shell(
    <main className="mx-auto grid max-w-[1600px] gap-x-8 gap-y-4 px-3 pb-12 pt-4 sm:px-6 lg:grid-cols-[340px_minmax(0,1fr)]">
      <h1 className="sr-only">{account.gameName}#{account.tagLine} live game</h1>
      {/* The face-off plays once on arrival, not again when the role is corrected. */}
      {!roleParam && <Intro allies={allySlots} enemies={enemySlots} />}

      <aside className="space-y-4 lg:sticky lg:top-[4.5rem] lg:self-start">
        <p className="text-xs text-mute">
          {reg.label} · {QUEUES[game.gameQueueConfigId] ?? game.gameMode} · {game.gameStartTime > 0 ? `${minutes} min in` : "loading screen"}
          {classic && " · roles are guessed"}
        </p>
        <Teams allies={allySlots} enemies={enemySlots} />
        {game.bannedChampions.some((b) => b.championId > 0) && (
          <div className="flex flex-wrap items-center gap-1 text-xs text-mute">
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
