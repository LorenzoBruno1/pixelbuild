import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Teams, type Slot } from "@/components/Draft";
import { BuildView, NoBuildData } from "@/components/BuildView";
import { ChampionPicker } from "@/components/ChampionPicker";
import { allChampions, antiHeal, championById, compModel, loadBuild, offense, profiles, rolePriors } from "@/lib/dd";
import { bestBuild, compLifts, playstyle, type RealRole } from "@/lib/plan";
import { deduceRoles } from "@/lib/roles";
import { ROLES, pickRole, recommend, type Role } from "@/lib/recommend";

type Props = { params: Promise<{ champion: string }>; searchParams: Promise<{ vs?: string; role?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { champion } = await params;
  const c = championById(champion);
  if (!c) return {};
  const build = await loadBuild(c.id);
  return {
    title: `${c.name} build against any team comp`,
    description: `${c.name} runes, starting items, boots, core build and situational items, adapted to the enemy team. Win rate, pick share and game count for every option.`,
    alternates: { canonical: `/build/${c.id}` },
    // Thin page until the data session ships this champion.
    robots: build ? undefined : { index: false, follow: true },
  };
}

export default async function BuildPage({ params, searchParams }: Props) {
  const { champion } = await params;
  const { vs, role: roleParam } = await searchParams;
  const me = championById(champion);
  if (!me) notFound();

  const enemies = [...new Set((vs ?? "").split(",").map((s) => championById(s.trim())).filter((c) => c !== null && c.id !== me.id))].slice(0, 5);
  const enemyIds = enemies.map((c) => c!.id);
  const build = await loadBuild(me.id);
  const askedRole = ROLES.find((r) => r === roleParam) ?? null;
  const role = build ? pickRole(build, askedRole) : null;
  const foes = enemies as NonNullable<(typeof enemies)[number]>[];
  const rec = build ? recommend(build, role, foes) : null;
  const data = rec ? (rec.picks.data as RealRole) : null;
  // No spells to read here, so enemy roles come from champion habits only.
  const foeRoles = deduceRoles(foes.map((c) => ({ championId: Number(c.key), spell1Id: 0, spell2Id: 0, tags: c.tags })), rolePriors);

  const href = (ids: string[], r: Role | null = role) => {
    const q = new URLSearchParams();
    if (ids.length) q.set("vs", ids.join(","));
    if (r) q.set("role", r);
    const s = q.toString().replace(/%2C/g, ",").replace("%7Bid%7D", "{id}");
    return `/build/${me.id}${s ? `?${s}` : ""}`;
  };

  const allies: Slot[] = [{ champ: { id: me.id, name: me.name }, role: role ?? undefined, me: true }];
  const enemySlots: Slot[] = Array.from({ length: 5 }, (_, i) => {
    const c = enemies[i];
    return c
      ? { champ: { id: c.id, name: c.name }, href: href(enemyIds.filter((x) => x !== c.id)), hrefLabel: `Remove ${c.name}` }
      : { champ: null, href: "#picker", hrefLabel: "Add enemy" };
  });

  return (
    <>
      <Header />
      <main className="mx-auto grid max-w-[1240px] gap-x-6 gap-y-4 px-3 pb-12 pt-5 sm:px-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="space-y-4 lg:sticky lg:top-[4.5rem] lg:self-start">
          <Teams allies={allies} enemies={enemySlots} allyLabel="You"
            enemyLabel={enemies.length ? `Opponents · ${enemies.length}/5 · click to remove` : "Opponents · 0/5"} />
          {enemies.length < 5 && (
            <div id="picker" className="scroll-mt-20">
              <ChampionPicker champions={allChampions()} hrefTemplate={href([...enemyIds, "{id}"])} label="Add an enemy" disabled={[me.id, ...enemyIds]} />
            </div>
          )}
        </aside>

        <div className="min-w-0 space-y-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{me.name} vs your enemy comp</h1>
            <p className="mt-1 max-w-2xl text-sm text-mute">Add the champions you&apos;re facing: the build updates for that comp.</p>
          </div>
          {rec && build ? (
            <BuildView championId={me.id} championName={me.name} patch={build.patch} role={rec.picks.role} data={data!}
              roles={Object.keys(build.roles) as Role[]} roleHref={(r) => href(enemyIds, r)}
              build={bestBuild(data!, compLifts(compModel, data!, foes, profiles), offense, rec.picks.boots, antiHeal)}
              style={playstyle({ champ: me, role: rec.picks.role }, [], foes.map((champ, i) => ({ champ, role: foeRoles[i] })), data!.vs, profiles)} />
          ) : (
            <NoBuildData championName={me.name} />
          )}
        </div>
      </main>
    </>
  );
}
