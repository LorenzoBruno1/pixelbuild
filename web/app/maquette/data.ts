import patchNotes from "@/data/patch-notes.json";
import { championById, loadBuild } from "@/lib/dd";
import { itemText } from "@/lib/items";
import { recommend } from "@/lib/recommend";
import { TIER_ROLES, TIERS, tierlist, type Tier, type TierRole } from "@/lib/tierlist";
import { fmt } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export type Row = { id: string; name: string; role: TierRole; roleLabel: string; tier: Tier; wr: number; pr: number; g: number; wrText: string; prText: string };
type Kind = "buff" | "nerf" | "adjust";
const NOTES = patchNotes as unknown as { patch: string; date: string; champions: { id: string; kind: Kind; en: string; fr: string; changes: { k: string }[] }[] };

/** The comp the example runs on: Kayn jungle into three tanks (same as the live home page). */
export const EX = { me: "Kayn", role: "JUNGLE", lane: "Sejuani", allies: ["Darius", "Kayn", "Syndra", "Kaisa", "Thresh"], enemies: ["Ornn", "Sejuani", "Ahri", "Jinx", "Leona"] } as const;
const SIDE_ROLES: TierRole[] = ["TOP", "JUNGLE", "MIDDLE", "BOTTOM", "UTILITY"];

/** Everything the three home page mock-ups show, from the site's real data. */
export async function homeData() {
  const lang = await getLang();
  const f = fmt(lang);
  const roleLabel = (r: TierRole) => TIER_ROLES.find((x) => x.id === r)?.label ?? r;
  const rows: Row[] = [...tierlist.rows]
    .sort((a, b) => TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier) || b.score - a.score)
    .flatMap((r) => {
      const c = championById(r.id);
      return c ? [{ id: c.id, name: c.name, role: r.role, roleLabel: roleLabel(r.role), tier: r.tier, wr: r.wr, pr: r.pr, g: r.g, wrText: f.pct(r.wr), prText: f.pct(r.pr) }] : [];
    });
  const patch = NOTES.champions.flatMap((c) => {
    const champ = championById(c.id);
    return champ ? [{ id: champ.id, name: champ.name, kind: c.kind, keys: c.changes.map((ch) => ch.k || "AA").join(" · "), text: c[lang] }] : [];
  });
  const side = (ids: readonly string[]) => ids.flatMap((id, i) => {
    const c = championById(id);
    return c ? [{ id: c.id, name: c.name, role: SIDE_ROLES[i], roleLabel: roleLabel(SIDE_ROLES[i]), me: id === EX.me }] : [];
  });
  const build = await loadBuild(EX.me);
  const foes = EX.enemies.map(championById).filter((c) => c !== null);
  const rec = build ? recommend(build, EX.role, foes, lang) : null;
  const core = rec?.picks.data.core[0];
  const adapt = rec?.picks.active[0];
  const item = (id: number) => ({ id, name: itemText(id, lang)?.name ?? "" });
  return {
    lang, rows, patch,
    patchNo: NOTES.patch,
    // The tier list runs on the previous patch until enough games are in: Riot's numbering is ours plus ten.
    tierPatch: tierlist.patch.replace(/^(\d+)\./, (_, m) => `${Number(m) + 10}.`),
    patchDate: new Date(NOTES.date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", { day: "numeric", month: "long" }),
    games: f.n(tierlist.games),
    allies: side(EX.allies), enemies: side(EX.enemies),
    example: core ? {
      core: core.items.map(item), wr: f.pct(core.winRate), games: f.n(core.games),
      adapt: adapt ? { ...item(adapt.item), reason: adapt.reason, rush: !!adapt.rush } : null,
    } : null,
  };
}
export type HomeData = Awaited<ReturnType<typeof homeData>>;

/** A treemap by repeated halving: each split cuts the longer side in proportion to the two groups' weight. Positions in %. */
export function treemap<T>(items: T[], weight: (t: T) => number, w = 100, h = 100, ratio = 1) {
  const out: { item: T; x: number; y: number; w: number; h: number }[] = [];
  const cut = (list: T[], x: number, y: number, bw: number, bh: number) => {
    if (list.length === 1) { out.push({ item: list[0], x, y, w: bw, h: bh }); return; }
    const total = list.reduce((s, t) => s + weight(t), 0);
    let acc = 0, i = 0;
    while (i < list.length - 1 && acc + weight(list[i]) <= total / 2) acc += weight(list[i++]);
    if (i === 0) acc = weight(list[i++]);
    const share = acc / total, a = list.slice(0, i), b = list.slice(i);
    if (bw * ratio >= bh) { cut(a, x, y, bw * share, bh); cut(b, x + bw * share, y, bw * (1 - share), bh); }
    else { cut(a, x, y, bw, bh * share); cut(b, x, y + bh * share, bw, bh * (1 - share)); }
  };
  cut([...items].sort((p, q) => weight(q) - weight(p)), 0, 0, w, h);
  return out;
}
