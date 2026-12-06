import type { Metadata } from "next";
import { Coins } from "@/components/GoldIcon";
import Link from "next/link";
import { Header } from "@/components/Header";
import { item as ddItem } from "@/lib/dd";
import { dict, fmt } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { allItemIds, isFinished, itemGuide, itemInfo, itemText } from "@/lib/items";

const T = dict(
  {
    title: "Items", sub: "Every finished item: what it does, who to buy it against and who builds it. Most bought first.",
    guide: "Guide", games: (n: string) => `${n} games`, filter: "Filter",
    kinds: { all: "All", ad: "Attack damage", ap: "Ability power", tank: "Tank", support: "Support", boots: "Boots" },
  },
  {
    fr: {
      title: "Objets", sub: "Tous les objets complets : ce qu'ils font, contre qui les acheter et qui les construit. Les plus achetés d'abord.",
      guide: "Guide", games: (n: string) => `${n} parties`, filter: "Filtrer",
      kinds: { all: "Tous", ad: "Dégâts physiques", ap: "Puissance", tank: "Tank", support: "Support", boots: "Bottes" },
    },
  },
);
type Kind = keyof (typeof T)["en"]["kinds"];
const KIND_TAGS: Record<Exclude<Kind, "all">, string[]> = {
  ad: ["Damage", "CriticalStrike", "ArmorPenetration"], ap: ["SpellDamage"], tank: ["Health", "Armor", "SpellBlock"],
  support: ["ManaRegen", "GoldPer", "Aura"], boots: ["Boots"],
};

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLang()];
  return { title: t.title, description: t.sub, alternates: { canonical: "/item" } };
}

export default async function ItemsPage({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const lang = await getLang();
  const t = T[lang];
  const f = fmt(lang);
  const kind = ((await searchParams).kind ?? "all") as Kind;
  const tagsOf = (id: number) => itemInfo(id)?.tags ?? [];
  const ids = allItemIds()
    .filter((id) => isFinished(id) || tagsOf(id).includes("Boots"))
    .filter((id) => kind === "all" || !(kind in KIND_TAGS) || KIND_TAGS[kind as Exclude<Kind, "all">].some((x) => tagsOf(id).includes(x)))
    .filter((id) => kind === "boots" || !tagsOf(id).includes("Boots") || kind === "all")
    .sort((a, b) => (itemInfo(b)?.games ?? 0) - (itemInfo(a)?.games ?? 0) || (itemText(a, lang)?.name ?? "").localeCompare(itemText(b, lang)?.name ?? ""));
  const guides = new Set((await Promise.all(ids.map(async (id) => ((await itemGuide(id)) ? id : null)))).filter((x) => x !== null));

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1240px] px-3 pb-20 pt-6 sm:px-6">
        <h1 className="font-cond text-3xl font-bold uppercase tracking-[0.02em] sm:text-4xl">{t.title}</h1>
        <p className="mt-1.5 max-w-2xl text-sm text-mute">{t.sub}</p>

        <nav aria-label={t.filter} className="mt-5 flex flex-wrap gap-1.5">
          {(Object.keys(t.kinds) as Kind[]).map((k) => (
            <Link key={k} href={k === "all" ? "/item" : `/item?kind=${k}`} aria-current={k === kind ? "page" : undefined}
              className={`rounded-md px-3 py-2 font-cond text-sm font-bold uppercase tracking-[0.08em] ring-1 transition-colors ${k === kind ? "bg-white/10 text-ink ring-white/20" : "text-mute ring-line hover:text-ink"}`}>
              {t.kinds[k]}
            </Link>
          ))}
        </nav>

        <ul className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-2">
          {ids.map((id) => {
            const x = itemText(id, lang);
            const info = itemInfo(id);
            return x && (
              <li key={id}>
                <Link href={`/item/${id}`} className="group flex items-center gap-3 rounded-xl bg-night p-2 pr-3 ring-1 ring-line transition hover:ring-white/25">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/items-hd/${id}.webp`} alt="" width={48} height={48} loading="lazy" className="size-12 shrink-0 rounded-lg ring-1 ring-white/10" />
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block truncate text-sm font-semibold">{x.name}</span>
                    <span className="mt-0.5 block text-xs text-mute">
                      <Coins value={f.n(ddItem(id)?.gold ?? 0)} size={11} /> · {info?.games ? t.games(f.n(info.games)) : "—"}
                    </span>
                  </span>
                  {guides.has(id) && <span className="rounded bg-accent/15 px-1.5 py-0.5 font-cond text-[11px] font-bold uppercase tracking-[0.06em] text-accent">{t.guide}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </>
  );
}
