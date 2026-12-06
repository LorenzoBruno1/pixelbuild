import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Teams, type Slot } from "@/components/Draft";
import { BuildView, NoBuildData } from "@/components/BuildView";
import { ChampionPicker } from "@/components/ChampionPicker";
import { ChampionStats } from "@/components/ChampionStats";
import { TIERS, tierlist } from "@/lib/tierlist";
import { allChampions, antiHeal, championById, compModel, loadBuild, offense, profiles, rolePriors } from "@/lib/dd";
import { bestBuild, compLifts, playstyle, type RealRole } from "@/lib/plan";
import { deduceRoles } from "@/lib/roles";
import { ROLES, pickRole, recommend, type Role } from "@/lib/recommend";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

const T = dict({
  title: (c: string) => `${c} build against any team comp`,
  description: (c: string) => `${c} runes, starting items, boots, core build and situational items, adapted to the enemy team. Win rate, pick share and game count for every option.`,
  remove: (c: string) => `Remove ${c}`,
  addEnemy: "Add enemy",
  you: "You",
  opponents: (n: number) => (n ? `Opponents · ${n}/5 · click to remove` : "Opponents · 0/5"),
  addAnEnemy: "Add an enemy",
  h1: (c: string) => `${c} vs your enemy comp`,
  lead: "Add the champions you're facing: the build updates for that comp.",
}, {
  fr: {
    title: (c) => `Build ${c} contre n'importe quelle compo`,
    description: (c) => `Runes, objets de départ, bottes, build principal et objets situationnels de ${c}, adaptés à l'équipe adverse. Taux de victoire, taux de choix et nombre de parties pour chaque option.`,
    remove: (c) => `Retirer ${c}`,
    addEnemy: "Ajouter un adversaire",
    you: "Toi",
    opponents: (n) => (n ? `Adversaires · ${n}/5 · clique pour retirer` : "Adversaires · 0/5"),
    addAnEnemy: "Ajoute un adversaire",
    h1: (c) => `${c} contre la compo adverse`,
    lead: "Ajoute les champions que tu affrontes : le build s'adapte à cette compo.",
  },
});

type Props = { params: Promise<{ champion: string }>; searchParams: Promise<{ vs?: string; role?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { champion } = await params;
  const c = championById(champion);
  if (!c) return {};
  const build = await loadBuild(c.id);
  const t = T[await getLang()];
  return {
    title: t.title(c.name),
    description: t.description(c.name),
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
  const lang = await getLang();
  const t = T[lang];

  const enemies = [...new Set((vs ?? "").split(",").map((s) => championById(s.trim())).filter((c) => c !== null && c.id !== me.id))].slice(0, 5);
  const enemyIds = enemies.map((c) => c!.id);
  const build = await loadBuild(me.id);
  const askedRole = ROLES.find((r) => r === roleParam) ?? null;
  const role = build ? pickRole(build, askedRole) : null;
  const foes = enemies as NonNullable<(typeof enemies)[number]>[];
  const rec = build ? recommend(build, role, foes, lang) : null;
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
      ? { champ: { id: c.id, name: c.name }, href: href(enemyIds.filter((x) => x !== c.id)), hrefLabel: t.remove(c.name) }
      : { champ: null, href: "#picker", hrefLabel: t.addEnemy };
  });

  // Where this champion stands among the champions of its role (same order as the tier list: tier, then score).
  const peers = rec ? tierlist.rows.filter((r) => r.role === rec.picks.role).sort((a, b) => TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier) || b.score - a.score) : [];
  const at = peers.findIndex((r) => r.id === me.id || r.id === me.key);
  const standing = at >= 0 ? { tier: peers[at].tier, rank: at + 1, of: peers.length, pr: peers[at].pr, prMax: Math.max(...peers.map((r) => r.pr)), gMax: Math.max(...peers.map((r) => r.g)) } : undefined;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1240px] space-y-5 px-3 pb-12 pt-5 sm:px-6">
        <h1 className="sr-only">{t.h1(me.name)}</h1>
        {rec && build ? (
          <BuildView championId={me.id} championName={me.name} patch={build.patch} role={rec.picks.role} data={data!} fullArt standing={standing}
            roles={Object.keys(build.roles) as Role[]} roleHref={(r) => href(enemyIds, r)}
            build={bestBuild(data!, compLifts(compModel, data!, foes, profiles, undefined, lang), offense, rec.picks.boots, antiHeal, lang)}
            style={playstyle({ champ: me, role: rec.picks.role }, [], foes.map((champ, i) => ({ champ, role: foeRoles[i] })), data!.vs, profiles, lang)} />
        ) : (
          <NoBuildData championName={me.name} />
        )}

        {rec && build && data && (
          <ChampionStats championId={me.id} role={rec.picks.role} data={data} lang={lang}
            roles={Object.fromEntries(Object.entries(build.roles).map(([r, v]) => [r, { games: v.games, winRate: v.winRate }]))}
            points={tierlist.rows.filter((r) => r.role === rec.picks.role).flatMap((r) => { const c = championById(r.id); return c ? [{ id: c.id, name: c.name, wr: r.wr, pr: r.pr }] : []; })} />
        )}

        {/* The enemy comp, in its own section under the build (it used to be a column on the left). */}
        <section id="comp" className="card scroll-mt-20 p-4 sm:p-6">
          <h2 className="text-xl font-extrabold tracking-tight">{t.h1(me.name)}</h2>
          <p className="mt-1 max-w-2xl text-sm text-mute">{t.lead}</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
            <Teams allies={allies} enemies={enemySlots} allyLabel={t.you} enemyLabel={t.opponents(enemies.length)} />
            {enemies.length < 5 && (
              <div id="picker" className="scroll-mt-20">
                <ChampionPicker champions={allChampions()} hrefTemplate={href([...enemyIds, "{id}"])} label={t.addAnEnemy} disabled={[me.id, ...enemyIds]} />
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
