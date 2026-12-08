import type { Metadata } from "next";
import { ItemBrowser, type BrowserItem, type CatGroup } from "@/components/ItemBrowser";
import { Header } from "@/components/Header";
import { item as ddItem } from "@/lib/dd";
import { dict, fmt } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { allItemIds, isFinished, itemGuide, itemInfo, itemText } from "@/lib/items";

const T = dict(
  {
    title: "Items", sub: "Every item, wards and potions included: what it does, who to buy it against and who builds it. Most bought first.",
    guide: "Guide", games: (n: string) => `${n} games`, filter: "Sort by effect", all: "All", search: "Search an item",
    none: "No item matches.", one: "item", many: "items",
    groups: { dmg: "Damage", surv: "Survival", util: "Utility", shop: "Shop" },
    cats: {
      ad: "Attack damage", ap: "Ability power", crit: "Critical strike", as: "Attack speed", pen: "Penetration",
      hp: "Health", armor: "Armor", mr: "Magic resist", heal: "Healing and lifesteal", shield: "Shields",
      haste: "Ability haste", mana: "Mana", ms: "Movement", antiheal: "Anti-heal", support: "Support", boots: "Boots", wards: "Wards and trinkets", potions: "Potions and elixirs",
    },
  },
  {
    fr: {
      title: "Objets", sub: "Tous les objets, balises et potions comprises : ce qu'ils font, contre qui les acheter et qui les construit. Les plus achetés d'abord.",
      guide: "Guide", games: (n: string) => `${n} parties`, filter: "Trier par effet", all: "Tous", search: "Rechercher un objet",
      none: "Aucun objet ne correspond.", one: "objet", many: "objets",
      groups: { dmg: "Dégâts", surv: "Survie", util: "Utilité", shop: "Boutique" },
      cats: {
        ad: "Dégâts physiques", ap: "Puissance", crit: "Coups critiques", as: "Vitesse d'attaque", pen: "Pénétration",
        hp: "PV", armor: "Armure", mr: "Résistance magique", heal: "Soins et vol de vie", shield: "Boucliers",
        haste: "Hâte", mana: "Mana", ms: "Déplacement", antiheal: "Anti-soins", support: "Support", boots: "Bottes", wards: "Balises", potions: "Potions et élixirs",
      },
    },
  },
);
type Cat = keyof (typeof T)["en"]["cats"];
const GROUPS: { key: keyof (typeof T)["en"]["groups"]; cats: Cat[] }[] = [
  { key: "dmg", cats: ["ad", "ap", "crit", "as", "pen"] },
  { key: "surv", cats: ["hp", "armor", "mr", "heal", "shield"] },
  { key: "util", cats: ["haste", "mana", "ms", "antiheal", "support"] },
  { key: "shop", cats: ["boots", "wards", "potions"] },
];
/** Wards, trinkets and potions: cheap and never "finished", listed anyway. */
const isShop = (tags: string[]) => tags.includes("Trinket") || tags.includes("Consumable");

/** What an item does, read from its Data Dragon stats, tags and effect texts (English). */
function catsOf(id: number): Cat[] {
  const d = ddItem(id), tags = itemInfo(id)?.tags ?? [];
  if (!d) return [];
  const stat = (re: RegExp) => d.stats.some((x) => re.test(x));
  const fx = d.effects.map((e) => e.text).join(" ");
  if (tags.includes("Boots")) return ["boots"];
  if (tags.includes("Trinket") || (tags.includes("Consumable") && tags.includes("Vision"))) return ["wards"];
  if (tags.includes("Consumable")) return ["potions"];
  const out: [Cat, boolean][] = [
    ["ad", stat(/Attack Damage/)], ["ap", stat(/Ability Power/)], ["crit", stat(/Critical Strike/)], ["as", stat(/Attack Speed/)],
    ["pen", stat(/Lethality|Penetration/)],
    ["hp", stat(/^[\d.%+ ]+Health$/)], ["armor", stat(/^[\d.%+ ]+Armor$/)], ["mr", stat(/Magic Resist/)],
    ["heal", stat(/Life Steal|Omnivamp|Heal and Shield Power/) || /\bheal(s|ing)?\b|restore[s]? .*Health/i.test(fx)],
    ["shield", /shield/i.test(fx)],
    ["haste", stat(/Ability Haste/)], ["mana", stat(/Mana/)], ["ms", stat(/Move Speed/) || tags.includes("NonbootsMovement")],
    ["antiheal", /\bWounds\b/.test(fx)], ["support", tags.includes("GoldPer") || stat(/Heal and Shield Power/)],
  ];
  return out.filter(([, on]) => on).map(([c]) => c);
}

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.title, description: t.sub, alternates: { canonical: "/item" } };
}

export default async function ItemsPage({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const lang = await getLang();
  const t = T[lang];
  const f = fmt(lang);
  const start = (await searchParams).kind ?? "all";
  const tagsOf = (id: number) => itemInfo(id)?.tags ?? [];
  const ids = allItemIds()
    .filter((id) => isFinished(id) || tagsOf(id).includes("Boots") || isShop(tagsOf(id)))
    .sort((a, b) => (itemInfo(b)?.games ?? 0) - (itemInfo(a)?.games ?? 0) || (itemText(a, lang)?.name ?? "").localeCompare(itemText(b, lang)?.name ?? ""));
  const guides = new Set((await Promise.all(ids.map(async (id) => ((await itemGuide(id)) ? id : null)))).filter((x) => x !== null));
  const items: BrowserItem[] = ids.flatMap((id) => {
    const x = itemText(id, lang), info = itemInfo(id);
    return x ? [{ id, name: x.name, gold: f.n(ddItem(id)?.gold ?? 0), games: info?.games ? t.games(f.n(info.games)) : "—", guide: guides.has(id), cats: catsOf(id) }] : [];
  });
  // Each effect shows its three most bought items and how many items it holds.
  const top = (c: Cat | "all") => { const l = items.filter((i) => c === "all" || i.cats.includes(c)); return { icons: l.slice(0, 3).map((i) => i.id), count: l.length }; };
  const groups: CatGroup[] = GROUPS.map((g) => ({ label: t.groups[g.key], cats: g.cats.map((c) => ({ key: c, label: t.cats[c], ...top(c) })) }));

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1240px] px-3 pb-20 pt-6 sm:px-6">
        <h1 className="font-cond text-3xl font-bold uppercase tracking-[0.02em] sm:text-4xl">{t.title}</h1>
        <p className="mt-1.5 max-w-2xl text-sm text-mute">{t.sub}</p>
        <ItemBrowser items={items} groups={groups} all={top("all")} start={start} t={{ all: t.all, search: t.search, guide: t.guide, none: t.none, one: t.one, many: t.many, filter: t.filter }} />
      </main>
    </>
  );
}
