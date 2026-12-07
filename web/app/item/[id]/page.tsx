import type { Metadata } from "next";
import { Coins, GoldIcon } from "@/components/GoldIcon";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { championById, item as ddItem } from "@/lib/dd";
import { COMMON, dict, fmt, type Lang } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { championsWith, itemGuide, itemInfo, itemText, type ItemInfo } from "@/lib/items";

type Props = { params: Promise<{ id: string }> };

const T = dict(
  {
    back: "All items",
    cost: (g: string) => `${g} gold`,
    free: "Free",
    winRate: "Win rate when built", games: "Games with it", builders: "Champions building it",
    noData: "Not enough high-elo games with this item yet.",
    what: "What it does", stats: "Stats", passive: "Passive", active: "Active",
    guide: "Guide", role: "What it is for", strongVs: "Strong against", broken: "When it is broken", avoid: "Skip it when", tips: "Tips",
    data: "What our games say", dataSub: "who players buy it against",
    more: "Bought more often", less: "Bought less often",
    your: "With your team",
    noDrivers: "Players buy it the same way whatever the enemy comp: it is a core item, not a reaction.",
    who: "Who builds it", whoSub: "most games first",
    share: (p: string) => `${p} of their games`,
    left: (g: string) => `${g} more to finish`, recipe: "Recipe", buildsFrom: "Built from", buildsInto: "Builds into",
    sources: "Sources", sourcesNote: "Official stats: Riot Data Dragon, patch",
    ourData: (games: string) => `Measured data: our ${games} high-elo games.`,
    dataNote: "From our comp model: how much each trait of the enemy team changes how often players finish this item, all champions together.",
    tag: {} as Record<string, string>,
    feature: {
      enemyAPShare: ["magic damage", "physical damage"], healers: ["healers", "healers"], tanks: ["tanks", "tanks"],
      assassins: ["assassins", "assassins"], heavyCC: ["heavy crowd control", "heavy crowd control"], ranged: ["ranged champions", "melee champions"],
      allyAPShare: ["a team dealing magic damage", "a team dealing physical damage"], allyTanks: ["a tank on your team", "a tank on your team"],
      allyHeavyCC: ["crowd control on your team", "crowd control on your team"],
    } as Record<string, [string, string]>,
    against: "Against",
  },
  {
    fr: {
      back: "Tous les objets",
      cost: (g: string) => `${g} PO`,
      free: "Gratuit",
      winRate: "Victoires quand acheté", games: "Parties avec l'objet", builders: "Champions qui l'achètent",
      noData: "Pas encore assez de parties high-elo avec cet objet.",
      what: "Ce que fait l'objet", stats: "Statistiques", passive: "Passif", active: "Actif",
      guide: "Guide", role: "À quoi il sert", strongVs: "Fort contre", broken: "Quand il est broken", avoid: "À éviter quand", tips: "Conseils",
      data: "Ce que disent nos parties", dataSub: "contre qui les joueurs l'achètent",
      more: "Acheté plus souvent", less: "Acheté moins souvent",
      your: "Avec ton équipe",
      noDrivers: "Les joueurs l'achètent de la même façon quelle que soit la compo adverse : c'est un objet de base, pas une réaction.",
      who: "Qui l'achète", whoSub: "les plus joués d'abord",
      share: (p: string) => `${p} de leurs parties`,
      left: (g) => `encore ${g}`, recipe: "Recette", buildsFrom: "Se construit avec", buildsInto: "Mène à",
      sources: "Sources", sourcesNote: "Statistiques officielles : Riot Data Dragon, patch",
      ourData: (games: string) => `Données mesurées : nos ${games} parties high-elo.`,
      dataNote: "D'après notre modèle de compo : à quel point chaque trait de l'équipe adverse change la fréquence d'achat de cet objet, tous champions confondus.",
      tag: {
        Damage: "Dégâts", CriticalStrike: "Coup critique", AttackSpeed: "Vitesse d'attaque", OnHit: "Effets à l'impact", ArmorPenetration: "Pénétration d'armure",
        SpellDamage: "Puissance", Mana: "Mana", ManaRegen: "Régén. de mana", MagicPenetration: "Pénétration magique", Health: "PV", HealthRegen: "Régén. de PV",
        Armor: "Armure", SpellBlock: "Résistance magique", LifeSteal: "Vol de vie", SpellVamp: "Omnivampirisme", AbilityHaste: "Accélération de compétence",
        CooldownReduction: "Accélération de compétence", NonbootsMovement: "Vitesse de déplacement", Boots: "Bottes", Active: "Actif", Slow: "Ralentissement",
        Tenacity: "Ténacité", Aura: "Aura", Stealth: "Furtivité", Vision: "Vision", Lane: "Lane", Jungle: "Jungle", GoldPer: "Revenus",
      },
      feature: {
        enemyAPShare: ["dégâts magiques", "dégâts physiques"], healers: ["healers", "healers"], tanks: ["tanks", "tanks"],
        assassins: ["assassins", "assassins"], heavyCC: ["gros contrôles", "gros contrôles"], ranged: ["champions à distance", "champions de mêlée"],
        allyAPShare: ["une équipe à dégâts magiques", "une équipe à dégâts physiques"], allyTanks: ["un tank dans ton équipe", "un tank dans ton équipe"],
        allyHeavyCC: ["du contrôle dans ton équipe", "du contrôle dans ton équipe"],
      },
      against: "Contre les",
    },
  },
);
const TAG_EN: Record<string, string> = {
  Damage: "Damage", CriticalStrike: "Critical strike", AttackSpeed: "Attack speed", OnHit: "On-hit", ArmorPenetration: "Armor penetration",
  SpellDamage: "Ability power", Mana: "Mana", ManaRegen: "Mana regen", MagicPenetration: "Magic penetration", Health: "Health", HealthRegen: "Health regen",
  Armor: "Armor", SpellBlock: "Magic resist", LifeSteal: "Life steal", SpellVamp: "Omnivamp", AbilityHaste: "Ability haste", CooldownReduction: "Ability haste",
  NonbootsMovement: "Move speed", Boots: "Boots", Active: "Active", Slow: "Slow", Tenacity: "Tenacity", Aura: "Aura", Stealth: "Stealth", Vision: "Vision",
  Lane: "Lane", Jungle: "Jungle", GoldPer: "Gold income",
};

async function load(params: Props["params"]) {
  const id = Number((await params).id);
  const lang = await getLang();
  const text = Number.isInteger(id) ? itemText(id, lang) : undefined;
  if (!text) notFound();
  return { id, lang, text, info: itemInfo(id) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, lang, text } = await load(params);
  const desc = lang === "fr" ? `${text.name} : ce que fait l'objet, contre qui l'acheter et qui le construit en high-elo.` : `${text.name}: what the item does, who to buy it against and who builds it in high elo.`;
  return { title: text.name, description: desc, alternates: { canonical: `/item/${id}` } };
}

/** Section header, same as the home page: a dot, a label, a muted context, a hairline. */
function Bar({ label, sub }: { label: string; sub?: string }) {
  return (
    <div className="flex items-center gap-3">
      <h2 className="flex items-baseline gap-2.5 font-cond text-base font-bold uppercase tracking-[0.08em]">
        <span aria-hidden className="size-1.5 -translate-y-0.5 self-center rounded-full bg-accent" />
        <span>{label}</span>
        {sub && <span className="text-sm text-mute">{sub}</span>}
      </h2>
      <span aria-hidden className="h-px flex-1 bg-line" />
    </div>
  );
}

function ItemChip({ id, lang }: { id: number; lang: Lang }) {
  const t = itemText(id, lang);
  const gold = ddItem(id)?.gold ?? 0;
  return (
    <Link href={`/item/${id}`} className="group flex items-center gap-2.5 rounded-lg bg-white/[0.03] p-1.5 pr-3 ring-1 ring-line transition hover:ring-white/25">
      <Icon kind="item" id={id} alt="" size={36} className="rounded-md" />
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-sm font-semibold group-hover:text-ink">{t?.name ?? id}</span>
        <Coins value={fmt(lang).n(gold)} size={11} className="text-xs text-mute" />
      </span>
    </Link>
  );
}

/** One card per team trait that moves the purchase: arrow, what, how strongly, and well-known champions with that trait. */
function Drivers({ info, lang }: { info: ItemInfo; lang: Lang }) {
  const t = T[lang];
  const side = (f: string) => f === "enemyAPShare" || f === "ranged" || f === "allyAPShare";
  const label = (f: string, w: number) => {
    const [a, b] = t.feature[f] ?? [f, f];
    return side(f) && w < 0 ? b : a;
  };
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {info.drivers.map((d) => {
        const ally = d.feature.startsWith("ally");
        const up = side(d.feature) || d.w > 0; // for damage type and range the sign picks the side, bought more against it
        const champs = ally || !up ? [] : championsWith(d.feature, side(d.feature) ? d.w > 0 : true, 5);
        return (
          <li key={d.feature} className="flex flex-col rounded-xl bg-night p-4 ring-1 ring-line">
            <span className={`text-xs ${up ? "text-accent" : "text-mute"}`}>{ally ? t.your : up ? t.more : t.less}</span>
            <span className="mt-1 text-[15px] font-semibold leading-snug">{ally ? label(d.feature, d.w).replace(/^./, (c) => c.toUpperCase()) : `${t.against} ${label(d.feature, d.w)}`}</span>
            <span aria-hidden className="mt-3 block h-1 overflow-hidden rounded-full bg-white/[0.06]">
              <span className={`block h-full rounded-full ${up ? "bg-accent/70" : "bg-mute/50"}`} style={{ width: `${Math.max(8, Math.min(100, Math.round(Math.abs(d.w) * 250)))}%` }} />
            </span>
            {champs.length > 0 && (
              <span className="mt-3 flex gap-1.5">
                {champs.map((id) => {
                  const c = championById(id);
                  return c && <Icon link key={id} kind="champion" id={c.id} alt={c.name} size={30} className="rounded-md ring-1 ring-white/10" />;
                })}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default async function ItemPage({ params }: Props) {
  const { id, lang, text, info } = await load(params);
  const t = T[lang];
  const f = fmt(lang);
  const roles = COMMON[lang].roles;
  const gold = ddItem(id)?.gold ?? 0;
  const guide = await itemGuide(id);
  const g = guide?.[lang];
  const tagName = (x: string) => (lang === "fr" ? t.tag[x] : TAG_EN[x]) ?? x;
  const tags = [...new Set((info?.tags ?? []).map(tagName))].slice(0, 5);
  const measured = !!info && info.games > 0;
  const recipe = !!info && (info.from.length > 0 || info.into.length > 0);
  // A component nobody keeps (no games of its own): the page is about what it builds into, shown right in the hero instead of an empty "who builds it".
  const component = !!info && !measured && info.into.length > 0;
  const card = "rounded-xl bg-night p-4 ring-1 ring-line";
  const h3 = "font-cond text-sm font-bold uppercase tracking-[0.08em]";

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1240px] space-y-12 px-3 pb-20 pt-6 sm:px-6">
        <div>
          <Link href="/item" className="font-cond text-sm font-bold uppercase tracking-[0.08em] text-mute transition-colors hover:text-ink">← {t.back}</Link>

          {/* ───────── Hero: name, then what the item does, first thing on the page ───────── */}
          <section className="relative mt-3 overflow-hidden rounded-2xl bg-night ring-1 ring-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img aria-hidden src={`/items-hd/${id}.webp`} alt="" className="pointer-events-none absolute -left-24 -top-32 size-[28rem] opacity-20 blur-3xl" />
            <div className={`relative grid gap-6 p-5 sm:p-7 lg:gap-10 ${component ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]" : "lg:grid-cols-[minmax(0,1fr)_19rem]"}`}>
              <div className="min-w-0">
                <div className="flex items-center gap-4">
                  {/* Riot ships 64px icons: shown at 64px they stay sharp. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/items-hd/${id}.webp`} alt={text.name} width={64} height={64} className="size-16 shrink-0 rounded-xl ring-1 ring-white/20" />
                  <div className="min-w-0">
                    <h1 className="font-cond text-3xl font-bold uppercase leading-none tracking-[0.01em] sm:text-4xl">{text.name}</h1>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span className="flex items-center gap-1.5 rounded-md bg-white/[0.06] px-2 py-0.5 text-sm font-semibold">
                        <GoldIcon size={14} />
                        {gold > 0 ? f.n(gold) : t.free}
                      </span>
                      {tags.map((x) => <span key={x} className="rounded-md px-2 py-0.5 text-xs text-mute ring-1 ring-line">{x}</span>)}
                    </div>
                  </div>
                </div>

                <p className="mt-5 max-w-2xl text-lg leading-snug text-ink">{g?.role ?? text.plaintext}</p>

                <div className="mt-4 space-y-2.5">
                  {text.stats.length > 0 && (
                    <ul className="flex flex-wrap gap-1.5" aria-label={t.stats}>
                      {text.stats.map((s) => <li key={s} className="rounded-md bg-white/[0.05] px-2.5 py-1 text-sm font-semibold ring-1 ring-line">{s}</li>)}
                    </ul>
                  )}
                  {text.effects.map((e, i) => (
                    <p key={i} className="max-w-3xl text-[15px] leading-relaxed text-ink/85">
                      {e.name && (
                        <span className="mr-2 inline-flex items-center gap-1.5 align-[1px]">
                          <span className={`rounded px-1.5 py-0.5 font-cond text-[11px] font-bold uppercase tracking-[0.06em] ${e.kind === "Active" ? "bg-ally/15 text-ally" : "bg-white/[0.07] text-mute"}`}>{e.kind === "Active" ? t.active : t.passive}</span>
                          {e.name !== e.kind && <span className="font-semibold text-ink">{e.name}</span>}
                        </span>
                      )}
                      {e.text}
                    </p>
                  ))}
                </div>
                {component && info.from.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-xs text-mute">{t.buildsFrom}</h3>
                    <div className="mt-2 flex flex-wrap gap-2">{info.from.map((x, i) => <ItemChip key={`${x}-${i}`} id={x} lang={lang} />)}</div>
                  </div>
                )}
              </div>

              {component && (
                <div className="min-w-0">
                  <h3 className={`${h3} text-ink`}>{t.buildsInto}</h3>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {info.into.slice(0, 10).map((x) => {
                      const big = itemInfo(x), cost = ddItem(x)?.gold ?? 0;
                      const top = (big?.champions ?? []).slice(0, 3).map((c) => championById(c.id)).filter((c) => !!c);
                      return (
                        <li key={x}>
                          <Link href={`/item/${x}`} className="group flex h-full items-center gap-3 rounded-xl bg-black/25 p-2 pr-3 ring-1 ring-line transition hover:ring-white/25">
                            <Icon kind="item" id={x} alt="" size={44} className="rounded-lg" />
                            <span className="min-w-0 flex-1 leading-tight">
                              <span className="block truncate text-sm font-semibold">{itemText(x, lang)?.name ?? x}</span>
                              <span className="mt-0.5 flex items-center gap-1.5 text-xs text-mute">
                                <Coins value={f.n(cost)} size={11} />
                                {cost > gold && <span>· {t.left(f.n(cost - gold))}</span>}
                              </span>
                              {big && big.games > 0 && (
                                <span className="mt-1 flex items-center gap-1.5">
                                  <span className={`text-xs font-semibold ${(big.winRate ?? 0) >= 0.5 ? "text-ally" : "text-enemy"}`}>{f.pct(big.winRate ?? 0)}</span>
                                  {top.map((c) => <Icon key={c!.id} kind="champion" id={c!.id} alt={c!.name} size={18} className="rounded ring-1 ring-white/10" />)}
                                </span>
                              )}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {measured && (
                <dl className="grid grid-cols-3 content-start gap-px self-start overflow-hidden rounded-xl bg-line ring-1 ring-line lg:grid-cols-1">
                  {[
                    [t.winRate, f.pct(info.winRate ?? 0), (info.winRate ?? 0) >= 0.5 ? "text-ally" : "text-enemy"],
                    [t.games, f.n(info.games), "text-ink"],
                    [t.builders, f.n(info.champions.length), "text-ink"],
                  ].map(([k, v, c]) => (
                    <div key={k} className="flex flex-col justify-between gap-1 bg-night/95 px-4 py-3 lg:flex-row lg:items-center">
                      <dt className="text-xs text-mute">{k}</dt>
                      <dd className={`font-cond text-2xl font-bold leading-none ${c}`}>{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </section>
        </div>

        {/* ───────── Guide: summary and when it is broken, then three equal cards ───────── */}
        {g && (
          <section>
            <Bar label={t.guide} />
            <div className="mt-4 grid gap-3 lg:grid-cols-3">
              <p className={`${card} text-[15px] leading-relaxed text-ink/90 lg:col-span-2`}>{g.summary}</p>
              <div className="rounded-xl bg-accent/[0.07] p-4 ring-1 ring-accent/25">
                <h3 className={`${h3} text-accent`}>{t.broken}</h3>
                <p className="mt-1.5 text-sm leading-relaxed">{g.broken}</p>
              </div>
              <div className={card}>
                <h3 className={`${h3} text-ink`}>{t.strongVs}</h3>
                <ul className="mt-2 space-y-2 text-sm leading-snug">
                  {g.strongVs.map((x) => <li key={x} className="flex gap-2"><span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent" />{x}</li>)}
                </ul>
              </div>
              <div className={card}>
                <h3 className={`${h3} text-ink`}>{t.tips}</h3>
                <ul className="mt-2 space-y-2 text-sm leading-snug">
                  {g.tips.map((x) => <li key={x} className="flex gap-2"><span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-ally" />{x}</li>)}
                </ul>
              </div>
              <div className="rounded-xl bg-enemy/[0.05] p-4 ring-1 ring-enemy/20">
                <h3 className={`${h3} text-enemy`}>{t.avoid}</h3>
                <p className="mt-1.5 text-sm leading-relaxed">{g.avoid}</p>
              </div>
            </div>
          </section>
        )}

        {/* ───────── Measured: what makes players buy it ───────── */}
        {measured && (
          <section>
            <Bar label={t.data} sub={t.dataSub} />
            <div className="mt-4">{info.drivers.length ? <Drivers info={info} lang={lang} /> : <p className={`${card} text-sm text-mute`}>{t.noDrivers}</p>}</div>
            <p className="mt-2 text-xs text-mute">{t.dataNote}</p>
          </section>
        )}

        {/* ───────── Who builds it: two full rows of cards ───────── */}
        {!component && <section>
          <Bar label={t.who} sub={t.whoSub} />
          {measured ? (
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {info.champions.slice(0, 10).map((c) => {
                const champ = championById(c.id);
                return champ && (
                  <li key={`${c.id}-${c.role}`}>
                    <Link href={`/build/${champ.id}?role=${c.role}`} className="group flex h-full items-center gap-3 rounded-xl bg-night p-3 ring-1 ring-line transition hover:ring-white/25">
                      <Icon kind="champion" id={champ.id} alt="" size={40} className="rounded-lg ring-1 ring-white/10" />
                      <span className="min-w-0 flex-1 leading-tight">
                        <span className="block truncate text-sm font-semibold">{champ.name}</span>
                        <span className="block truncate text-xs text-mute">{roles[c.role] ?? c.role} · {COMMON[lang].games(f.n(c.games))}</span>
                        <span className={`mt-0.5 block text-xs font-semibold ${c.winRate >= 0.5 ? "text-ally" : "text-enemy"}`}>{f.pct(c.winRate)}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className={`mt-4 ${card} text-sm text-mute`}>{t.noData}</p>
          )}
        </section>}

        {/* ───────── Recipe and sources, side by side ───────── */}
        <div className={`grid gap-x-8 gap-y-12 ${recipe && !component ? "lg:grid-cols-2" : ""}`}>
          {recipe && !component && (
            <section>
              <Bar label={t.recipe} />
              <div className="mt-4 space-y-4">
                {info.from.length > 0 && (
                  <div>
                    <h3 className="text-xs text-mute">{t.buildsFrom}</h3>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">{info.from.map((x, i) => <ItemChip key={`${x}-${i}`} id={x} lang={lang} />)}</div>
                  </div>
                )}
                {info.into.length > 0 && (
                  <div>
                    <h3 className="text-xs text-mute">{t.buildsInto}</h3>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">{info.into.slice(0, 6).map((x) => <ItemChip key={x} id={x} lang={lang} />)}</div>
                  </div>
                )}
              </div>
            </section>
          )}
          <section>
            <Bar label={t.sources} />
            <ul className={`mt-4 space-y-2 text-sm text-mute ${card}`}>
              <li>{t.sourcesNote} {(await import("@/data/items.json")).default.version}.</li>
              {measured && <li>{t.ourData(f.n(info.games))}</li>}
              {guide?.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">{s.title}</a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
