import { championByKey } from "@/lib/dd";
import { itemText } from "@/lib/items";
import { buildScore, judgeBuild, rated, type BuildScore } from "@/lib/buildScore";
import type { Line } from "@/lib/profile";
import type { Lang } from "@/lib/i18n";
import { getTimeline, type Match, type MatchPlayer, type Timeline } from "@/lib/riot";

/** One finished item of a player: when it was completed (ms of game time, null if the timeline missed it). */
export type Done = { item: number; t: number | null };
/** One of my items, judged: v as in judgeBuild (1, 0.9, 0.5, 0, -1), why, and what we would have built instead. */
export type ReviewedItem = Done & { v: number; why: string; instead?: { item: number; why?: string } };
/** One point of the review, most important first. tone: good, bad or neutral. */
export type ReviewPoint = { tone: "good" | "bad" | "info"; title: string; text: string; items?: number[]; /** Points taken off the build score. */ minus?: number };
export type BuildReview = {
  /** The final score: the items, minus what the order, the timing and the comp cost. itemsPct: the items alone. */
  pct: number | null; itemsPct: number | null; minutes: number;
  mine: ReviewedItem[]; foe: Done[]; foeChamp?: string; foeName?: string;
  /** Average minute at which this champion finishes its 1st, 2nd... item (from our games). */
  pace: number[];
  recommended: number[];
  points: ReviewPoint[];
  /** Control wards and sweeper bought, for the minute line. */
  wards: { t: number; item: number }[];
};

const mmss = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, "0")}`;

/**
 * The full build review of one game: each finished item judged against the build this site recommends for the
 * game's comp, with the reason and the better pick; the order and the pace of the items against our games; and
 * the lane opponent's build and gold over the same minutes, to show who scaled and when.
 */
export async function buildReview(m: Match, tl: Timeline, puuid: string, lang: Lang): Promise<BuildReview | null> {
  const fr = lang === "fr";
  const t = (en: string, f: string) => (fr ? f : en);
  const ps = m.info.participants;
  const meIdx = ps.findIndex((p) => p.puuid === puuid);
  if (meIdx < 0) return null;
  const me = ps[meIdx];
  const j = await judgeBuild(me, ps, lang);
  if (!j) return null;
  const { champ, data, rec, best, worth, unseen } = j;
  const name = (id: number) => itemText(id, lang)?.name ?? String(id);
  const pctS = (x: number) => `${Math.round(x * 100)} %`;

  const foeIdx = me.teamPosition ? ps.findIndex((p) => p.teamId !== me.teamId && p.teamPosition === me.teamPosition) : -1;
  const foe: MatchPlayer | undefined = foeIdx >= 0 ? ps[foeIdx] : undefined;
  const foeChamp = foe ? championByKey(foe.championId) : null;

  // Finished items still in the inventory at the end, each with the minute it was first bought (participant ids are 1 to 10, in order).
  const finished = (p: MatchPlayer, idx: number): Done[] => {
    const inv = [p.item0, p.item1, p.item2, p.item3, p.item4, p.item5].filter((id) => id && rated(id));
    const at = (id: number) => tl.items.find((e) => e.by === idx + 1 && e.item === id)?.t ?? null;
    return inv.map((item) => ({ item, t: at(item) })).sort((a, b) => (a.t ?? Infinity) - (b.t ?? Infinity));
  };
  const mineDone = finished(me, meIdx);
  const foeDone = foe ? finished(foe, foeIdx) : [];
  const isBoots = (id: number) => best.boots?.item === id || data.boots.some((b) => b.item === id) || (itemText(id, "en")?.name ?? "").includes("Boots") || (itemText(id, "en")?.name ?? "").includes("Greaves") || (itemText(id, "en")?.name ?? "").includes("Treads");

  // What we would have built: the recommended slots, in order, plus the items this comp triggers.
  const slots = best.slots;
  const recommended = [...slots.map((s) => s.item), ...(best.boots ? [best.boots.item] : [])];
  const have = new Set(mineDone.map((d) => d.item));
  const missing = slots.filter((s) => !have.has(s.item) && !s.swaps.some((w) => have.has(w.item)));
  const share = (id: number) => (data.items ?? []).find((o) => o.item === id)?.share ?? 0;
  const activeOf = (id: number) => rec.picks.active.find((a) => a.item === id);

  let spare = 0;
  const mine: ReviewedItem[] = mineDone.map((d) => {
    const v = worth(d.item);
    const slot = slots.find((s) => s.item === d.item), swapOf = slots.find((s) => s.swaps.some((w) => w.item === d.item));
    const act = activeOf(d.item);
    let why: string;
    if (v < 0) why = t("Too new for our games: not rated.", "Trop récent pour nos parties : pas noté.");
    else if (v >= 1) why = act ? act.reason : slot?.adapted ? slot.adapted : isBoots(d.item) ? t("The boots we recommend here.", "Les bottes conseillées ici.") : t(`In the build we recommend for ${champ.name} in this game.`, `Dans le build conseillé pour ${champ.name} dans cette partie.`);
    else if (v >= 0.9 && swapOf) why = t(`A good alternative to ${name(swapOf.item)}.`, `Une bonne alternative à ${name(swapOf.item)}.`) + (swapOf.swaps.find((w) => w.item === d.item)?.text ? ` ${swapOf.swaps.find((w) => w.item === d.item)!.text}` : "");
    else if (v >= 0.5) why = t(`A common pick on ${champ.name} (${pctS(share(d.item) || 0.1)} of games), but not the best against this comp.`, `Un choix courant sur ${champ.name} (${pctS(share(d.item) || 0.1)} des parties), mais pas le meilleur contre cette compo.`);
    else why = share(d.item) > 0 ? t(`Rare on ${champ.name}: ${pctS(share(d.item))} of our games.`, `Rare sur ${champ.name} : ${pctS(share(d.item))} de nos parties.`) : t(`Almost never built on ${champ.name} in our games.`, `Presque jamais fait sur ${champ.name} dans nos parties.`);
    // The better pick: the next recommended item the player did not build.
    let instead: ReviewedItem["instead"];
    if (v >= 0 && v < 0.9 && !isBoots(d.item) && missing[spare]) {
      const s = missing[spare++];
      const a = activeOf(s.item);
      instead = { item: s.item, why: a?.reason ?? s.adapted ?? (share(s.item) ? t(`built in ${pctS(share(s.item))} of ${champ.name} games`, `fait dans ${pctS(share(s.item))} des parties de ${champ.name}`) : undefined) };
    }
    return { ...d, v, why, instead };
  });
  const judged = mine.filter((x) => x.v >= 0);
  const itemsPct = judged.length ? Math.round((100 * judged.reduce((n, x) => n + x.v, 0)) / judged.length) : null;

  const points: ReviewPoint[] = [];
  // Items the comp called for and the player skipped (anti-heal, armour against an all-AD team...).
  let missed = 0;
  for (const a of rec.picks.active) {
    if (have.has(a.item)) points.push({ tone: "good", title: t(`${name(a.item)}: well spotted`, `${name(a.item)} : bien vu`), text: a.reason, items: [a.item] });
    else points.push({ tone: "bad", title: t(`No ${name(a.item)} against this comp`, `Pas de ${name(a.item)} contre cette compo`), text: a.reason, items: [a.item], minus: missed++ < 2 ? 15 : 0 });
  }
  for (const x of mine) if (x.instead && x.v < 0.5) points.push({ tone: "bad", title: t(`${name(x.item)} instead of ${name(x.instead.item)}`, `${name(x.item)} au lieu de ${name(x.instead.item)}`), text: `${x.why}${x.instead.why ? ` ${t("Better here:", "Mieux ici :")} ${name(x.instead.item)}, ${x.instead.why}.` : ""}`, items: [x.item, x.instead.item] });

  // First item: the one that gives the first power spike. Compared with how it does in our games.
  const core = mine.filter((x) => !isBoots(x.item) && x.t != null);
  const first = core[0];
  // When the player's first item does at least as well in our games as the usual one, the order is not held against them.
  let firstOk = false;
  if (first && data.firstItem?.length) {
    const mineFirst = data.firstItem.find((o) => o.item === first.item), top = data.firstItem[0];
    firstOk = top.item === first.item || (!!mineFirst && mineFirst.games >= 50 && mineFirst.winRate >= top.winRate);
    if (top.item !== first.item && top.games >= 50) {
      points.push({
        tone: mineFirst && mineFirst.winRate >= top.winRate ? "good" : mineFirst && mineFirst.winRate >= top.winRate - 0.01 ? "info" : "bad",
        title: t(`First item: ${name(first.item)} rather than ${name(top.item)}`, `Premier objet : ${name(first.item)} plutôt que ${name(top.item)}`),
        text: mineFirst
          ? t(`On ${champ.name}, ${name(top.item)} first wins ${pctS(top.winRate)} of ${top.games} games; ${name(first.item)} first, ${pctS(mineFirst.winRate)} of ${mineFirst.games}.`, `Sur ${champ.name}, ${name(top.item)} en premier gagne ${pctS(top.winRate)} de ${top.games} parties ; ${name(first.item)} en premier, ${pctS(mineFirst.winRate)} de ${mineFirst.games}.`)
          : t(`${name(top.item)} is the first item in ${pctS(top.share)} of ${champ.name} games; ${name(first.item)} first almost never.`, `${name(top.item)} est le premier objet dans ${pctS(top.share)} des parties de ${champ.name} ; ${name(first.item)} en premier, presque jamais.`),
        items: [first.item, top.item],
        minus: mineFirst && mineFirst.winRate >= top.winRate - 0.01 ? 0 : 10,
      });
    }
  }
  // Order: two recommended items finished the other way round.
  const order = core.map((x) => ({ ...x, k: slots.findIndex((s) => s.item === x.item || s.swaps.some((w) => w.item === x.item)) })).filter((x) => x.k >= 0);
  for (let i = 1; i < order.length; i++) {
    const prev = order[i - 1], cur = order[i];
    if (cur.k < prev.k && !(firstOk && i === 1)) {
      points.push({ tone: "info", title: t(`${name(prev.item)} before ${name(cur.item)}`, `${name(prev.item)} avant ${name(cur.item)}`), text: t(`The recommended order puts ${name(cur.item)} first: it is the bigger spike for ${champ.name}. Finished at ${mmss(cur.t!)}, it came ${mmss(cur.t! - prev.t!)} later than it could have.`, `L'ordre conseillé met ${name(cur.item)} d'abord : c'est le plus gros pic de puissance de ${champ.name}. Fini à ${mmss(cur.t!)}, il est arrivé ${mmss(cur.t! - prev.t!)} plus tard qu'il aurait pu.`), items: [cur.item, prev.item], minus: 5 });
      break;
    }
  }
  // Pace: each item against the average minute of our games for the same item count.
  const pace = data.pace ?? [];
  const late = core.map((x, i) => ({ x, i, d: pace[i] != null ? x.t! / 60000 - pace[i] : 0 })).filter((y) => pace[y.i] != null);
  const worst = late.sort((a, b) => b.d - a.d)[0];
  const deathsBefore = (ms: number) => tl.kills.filter((k) => k.victim === meIdx + 1 && k.t < ms).length;
  const goldAt = (idx: number, ms: number) => tl.frames[Math.min(tl.frames.length - 1, Math.round(ms / 60000))]?.gold[idx] ?? 0;
  if (worst && worst.d >= 2) {
    const n = worst.i + 1, d = deathsBefore(worst.x.t!);
    points.push({
      tone: "bad",
      title: t(`Item ${n} came ${Math.round(worst.d)} min late`, `${n}${n === 1 ? "er" : "e"} objet avec ${Math.round(worst.d)} min de retard`),
      text: t(`${name(worst.x.item)} at ${mmss(worst.x.t!)}, against ${Math.round(pace[worst.i])} min on average for ${champ.name}. Before it: ${d} death${d > 1 ? "s" : ""}${me.teamPosition !== "UTILITY" ? ` and ${goldAt(meIdx, worst.x.t!)} gold earned` : ""}.`, `${name(worst.x.item)} à ${mmss(worst.x.t!)}, contre ${Math.round(pace[worst.i])} min en moyenne sur ${champ.name}. Avant lui : ${d} mort${d > 1 ? "s" : ""}${me.teamPosition !== "UTILITY" ? ` et ${goldAt(meIdx, worst.x.t!)} or gagnés` : ""}.`),
      items: [worst.x.item],
      minus: Math.min(20, Math.round(worst.d - 1) * 4),
    });
  } else if (late.length >= 2 && late.every((y) => y.d <= 0)) {
    points.push({ tone: "good", title: t("Items on time", "Objets dans les temps"), text: t(`Every item came before the average minute of our ${champ.name} games.`, `Chaque objet est arrivé avant la minute moyenne de nos parties de ${champ.name}.`) });
  }
  // Supports: the control ward and the sweeper (Oracle Lens) are part of the build. The first control ward goes with the first back, around 7 min.
  const pinks = tl.items.filter((e) => e.by === meIdx + 1 && e.item === 2055);
  const lens = tl.items.find((e) => e.by === meIdx + 1 && e.item === 3364);
  if (me.teamPosition === "UTILITY") {
    const mins = m.info.gameDuration / 60;
    const first = pinks[0]?.t;
    if (first == null && mins >= 12) points.push({ tone: "bad", title: t("No control ward", "Aucune balise de contrôle"), text: t(`Not one in ${Math.round(mins)} minutes. A support buys one on the first back, around 7 min, and one on every back after.`, `Pas une seule en ${Math.round(mins)} minutes. Un support en achète une au premier retour, vers 7 min, puis une à chaque retour.`), items: [2055], minus: 25 });
    else if (first != null && first > 9 * 60_000) {
      const m2 = first / 60_000;
      points.push({ tone: "bad", title: t(`First control ward at ${mmss(first)}`, `Première balise de contrôle à ${mmss(first)}`), text: t(`Far too late: it goes with the first back, around 7 min. Until then the enemy jungle and bush vision were free. ${pinks.length} bought in the game.`, `Beaucoup trop tard : elle se prend au premier retour, vers 7 min. Jusque-là, la jungle et les buissons adverses étaient libres de vision. ${pinks.length} achetée${pinks.length > 1 ? "s" : ""} dans la partie.`), items: [2055], minus: m2 > 15 ? 20 : m2 > 12 ? 15 : 10 });
    } else if (first != null && mins >= 20 && pinks.length < Math.floor(mins / 7)) points.push({ tone: "bad", title: t("Too few control wards", "Trop peu de balises de contrôle"), text: t(`${pinks.length} in ${Math.round(mins)} minutes: one on every back.`, `${pinks.length} en ${Math.round(mins)} minutes : une à chaque retour.`), items: [2055], minus: 5 });
    else if (first != null) points.push({ tone: "good", title: t("Control wards on time", "Balises de contrôle dans les temps"), text: t(`First at ${mmss(first)}, ${pinks.length} in the game.`, `La première à ${mmss(first)}, ${pinks.length} dans la partie.`), items: [2055] });
    if (mins >= 15 && (!lens || lens.t > 12.5 * 60_000)) points.push({ tone: "bad", title: lens ? t(`Sweeper at ${mmss(lens.t)}`, `Lentille à ${mmss(lens.t)}`) : t("Never took the sweeper", "Jamais pris la lentille"), text: t("Swap the yellow trinket for the Oracle Lens once the first items are done, around 8 to 10 min: with the control ward, it clears the enemy vision.", "Change la balise jaune pour la lentille d'oracle dès les premiers objets, vers 8 à 10 min : avec la balise de contrôle, elle nettoie la vision adverse."), items: [3364], minus: 5 });
  }
  // The lane opponent: who reached two items first, and their biggest gold lead.
  if (foe && foeChamp) {
    const foeCore = foeDone.filter((x) => x.t != null && !isBoots(x.item));
    const two = (l: { t: number | null }[]) => l[1]?.t ?? null;
    const a = two(core), b = two(foeCore);
    if (a != null && b != null && Math.abs(a - b) >= 90_000) {
      const ahead = b < a;
      points.push({
        tone: ahead ? "bad" : "good",
        title: ahead ? t(`${foeChamp.name} reached two items first`, `${foeChamp.name} a eu deux objets avant toi`) : t(`Two items before ${foeChamp.name}`, `Deux objets avant ${foeChamp.name}`),
        text: ahead
          ? t(`Their second item at ${mmss(b)}, yours at ${mmss(a)}: for ${mmss(a - b)} they had one item more.`, `Son 2e objet à ${mmss(b)}, le tien à ${mmss(a)} : pendant ${mmss(a - b)}, il avait un objet de plus.`)
          : t(`Yours at ${mmss(a)}, theirs at ${mmss(b)}: ${mmss(b - a)} with one item more.`, `Le tien à ${mmss(a)}, le sien à ${mmss(b)} : ${mmss(b - a)} avec un objet de plus.`),
        items: [core[1].item, foeCore[1].item],
      });
    }
    const diff = tl.frames.map((f) => f.gold[meIdx] - f.gold[foeIdx]);
    const low = Math.min(...diff), at = diff.indexOf(low);
    if (low <= -1500) points.push({ tone: "bad", title: t(`${foeChamp.name} pulled ahead in gold`, `${foeChamp.name} a pris de l'avance en or`), text: t(`Their biggest lead: ${Math.round(-low)} gold at ${at} min. Gold buys items: that is where their build outscaled yours.`, `Sa plus grosse avance : ${Math.round(-low)} or à ${at} min. L'or achète les objets : c'est là que son build a pris le dessus sur le tien.`) });
  }
  // The richest enemy: the one the build had to answer.
  const enemies = ps.map((p, i) => ({ p, i })).filter(({ p }) => p.teamId !== me.teamId).sort((x, y) => y.p.goldEarned - x.p.goldEarned);
  const fed = enemies[0];
  if (fed && fed.p.goldEarned >= me.goldEarned * 1.35 && fed.p.puuid !== foe?.puuid) {
    const c = championByKey(fed.p.championId);
    if (c) points.push({ tone: "info", title: t(`The enemy to answer: ${c.name}`, `L'ennemi à contrer : ${c.name}`), text: t(`${c.name} ended with ${Math.round(fed.p.goldEarned / 100) / 10}k gold, the most on their team (${fed.p.kills}/${fed.p.deaths}/${fed.p.assists}).`, `${c.name} finit avec ${Math.round(fed.p.goldEarned / 100) / 10}k d'or, le plus riche en face (${fed.p.kills}/${fed.p.deaths}/${fed.p.assists}).`) });
  }
  const rank = { bad: 0, info: 1, good: 2 } as const;
  points.sort((x, y) => rank[x.tone] - rank[y.tone]);
  void unseen;
  const minus = points.reduce((n, p) => n + (p.minus ?? 0), 0);
  const pct = itemsPct == null ? null : Math.max(0, itemsPct - minus);
  return { wards: [...pinks, ...(lens ? [lens] : [])].map((e) => ({ t: e.t, item: e.item })), pct, itemsPct, minutes: m.info.gameDuration / 60, mine, foe: foeDone, foeChamp: foeChamp?.id, foeName: foeChamp?.name, pace, recommended, points };
}

/**
 * The profile's build score with the same rules as the game review: the items, minus late items, a weak order,
 * a comp item skipped and, for supports, control wards bought late. Falls back to the items alone when Riot
 * gives no minute-by-minute data for the game.
 */
export async function fullBuildScore(l: Line, cluster: string, lang: Lang = "en"): Promise<BuildScore | null> {
  const items = await buildScore(l);
  if (!items) return null;
  // Without the timeline only the items would be judged (wards, order and timing unseen): that score is nearly always
  // 100 %, so none is shown rather than a flattering one.
  const base = null;
  const all = l.teams.flat();
  if (all.length !== 10 || all.some((p) => !p.participantId)) return base;
  const tl = await getTimeline(cluster, l.id).catch(() => null);
  if (!tl || tl.frames.length < 4) return base;
  const ordered = [...all].sort((a, b) => a.participantId! - b.participantId!);
  const m: Match = { metadata: { matchId: l.id }, info: { gameCreation: 0, gameDuration: Math.round(l.minutes * 60), queueId: l.queue, participants: ordered } };
  const r = await buildReview(m, tl, l.me.puuid, lang).catch(() => null);
  if (!r || r.pct == null) return base;
  return { ...items, pct: r.pct, perfect: r.pct === 100 };
}
