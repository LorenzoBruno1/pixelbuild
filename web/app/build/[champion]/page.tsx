import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { AdSlot } from "@/components/AdSlot";
import { Draft, type Slot } from "@/components/Draft";
import { BuildView, NoBuildData } from "@/components/BuildView";
import { ChampionPicker } from "@/components/ChampionPicker";
import { allChampions, championById, loadBuild } from "@/lib/dd";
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
  const rec = build ? recommend(build, role, enemies as NonNullable<(typeof enemies)[number]>[]) : null;

  const href = (ids: string[], r: Role | null = role) => {
    const q = new URLSearchParams();
    if (ids.length) q.set("vs", ids.join(","));
    if (r) q.set("role", r);
    const s = q.toString().replace(/%2C/g, ",").replace("%7Bid%7D", "{id}");
    return `/build/${me.id}${s ? `?${s}` : ""}`;
  };

  const allies: Slot[] = [{ champ: { id: me.id, name: me.name }, role: role ?? undefined, me: true }, ...Array.from({ length: 4 }, () => ({ champ: null, hrefLabel: "Ally" }))];
  const enemySlots: Slot[] = Array.from({ length: 5 }, (_, i) => {
    const c = enemies[i];
    return c
      ? { champ: { id: c.id, name: c.name }, href: href(enemyIds.filter((x) => x !== c.id)), hrefLabel: `Remove ${c.name}` }
      : { champ: null, href: "#picker", hrefLabel: "Add enemy" };
  });

  return (
    <>
      <Header />
      <div className="py-3"><AdSlot size="leaderboard" /></div>
      <main className="space-y-6 pb-12">
        <div className="px-3 sm:px-6 lg:px-8">
          <h1 className="cap text-2xl font-bold sm:text-3xl">{me.name} vs your enemy comp</h1>
          <p className="mt-1 max-w-2xl text-[15px] text-mute">
            Add the champions you&apos;re facing. The build below updates for this comp: anti-heal against healers, armor against heavy AD, stasis against assassins.
          </p>
        </div>

        <Draft allies={allies} enemies={enemySlots} allyLabel="You" enemyLabel={enemies.length === 5 ? "Opponents · 5/5 · click one to swap" : `Opponents · ${enemies.length}/5`} />

        <div className="mx-auto flex max-w-[1400px] gap-6 px-3 sm:px-6 lg:px-8">
          <div className="min-w-0 flex-1 space-y-6">
            {enemies.length < 5 && <div id="picker" className="scroll-mt-4 bg-night p-4 ring-1 ring-line">
              <ChampionPicker champions={allChampions()} hrefTemplate={href([...enemyIds, "{id}"])} label="Add an enemy" disabled={[me.id, ...enemyIds]} />
            </div>}
            {rec && build ? (
              <BuildView championName={me.name} patch={build.patch} picks={rec.picks} reasons={rec.reasons}
                roles={Object.keys(build.roles) as Role[]} roleHref={(r) => href(enemyIds, r)} />
            ) : (
              <NoBuildData championName={me.name} />
            )}
          </div>
          <aside className="sticky top-4 hidden self-start lg:block"><AdSlot size="skyscraper" /></aside>
        </div>
      </main>
    </>
  );
}
