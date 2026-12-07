import { Icon } from "@/components/Icon";
import { RankCompare } from "@/components/RankCompare";
import { rune } from "@/lib/dd";
import type { Badge } from "@/lib/coach";
import type { Lang } from "@/lib/i18n";
import type { MatchPlayer } from "@/lib/riot";
import EOG from "@/data/perks-eog.json";
import IRON from "@/data/benchmarks/IRON.json";
import BRONZE from "@/data/benchmarks/BRONZE.json";
import SILVER from "@/data/benchmarks/SILVER.json";
import GOLD from "@/data/benchmarks/GOLD.json";
import PLATINUM from "@/data/benchmarks/PLATINUM.json";
import EMERALD from "@/data/benchmarks/EMERALD.json";
import DIAMOND from "@/data/benchmarks/DIAMOND.json";

const WIN = "#86b9e8", LOSS = "#e8877c";
type Stat = { label: string; value: string; pct: number };
type Gauge = { title: string; score: number; stats: Stat[]; art?: string };

/** Where a value stands among the other players of the game, 0 to 100 (higher is better unless `low`). */
function standing(v: number, all: number[], low = false) {
  const others = all.length - 1;
  if (others <= 0) return 50;
  const below = all.filter((x) => (low ? x > v : x < v)).length, same = all.filter((x) => x === v).length - 1;
  return Math.round(((below + same / 2) / others) * 100);
}

/** Per-rank benchmarks (scripts/benchmarks.py): for each position, the 5th to 95th percentiles of each stat. */
type Bench = { rank: string; games: number; steps: number[]; roles: Record<string, Record<string, number[] | number>> };
const BENCH: Record<string, Bench> = { IRON, BRONZE, SILVER, GOLD, PLATINUM, EMERALD, DIAMOND } as Record<string, Bench>;
const BENCH_ROLES = ["TOP", "JUNGLE", "MIDDLE", "BOTTOM", "UTILITY"];
/** Where a value stands among the players of a rank, 0 to 100, from that rank's percentiles (5, 10 … 95). */
function rankStanding(v: number, qs: number[], low = false) {
  let p: number;
  if (v <= qs[0]) p = qs[0] > 0 ? (v / qs[0]) * 5 : 5;
  else if (v >= qs[qs.length - 1]) p = 97;
  else {
    const i = qs.findIndex((q) => q > v);
    const a = qs[i - 1], b = qs[i];
    p = 5 * i + (b > a ? ((v - a) / (b - a)) * 5 : 0);
  }
  p = Math.max(0, Math.min(100, p));
  return Math.round(low ? 100 - p : p);
}
const verdictOf = (s: number, fr: boolean) =>
  s >= 85 ? (fr ? "Exceptionnel" : "Outstanding") : s >= 65 ? (fr ? "Très bon" : "Great") : s >= 45 ? (fr ? "Correct" : "Fair") : (fr ? "À améliorer" : "To improve");
const toneOf = (s: number) => (s >= 85 ? "is-top" : s >= 65 ? "is-good" : s >= 45 ? "is-mid" : "is-low");

/** The score as a 270° arc, filled to the score, with the number in the middle. */
function Arc({ score }: { score: number }) {
  const r = 52, c = 2 * Math.PI * r, len = c * 0.75;
  return (
    <svg viewBox="0 0 128 128" className="gs-arc" aria-hidden>
      <circle cx="64" cy="64" r={r} className="gs-arc-bg" strokeDasharray={`${len} ${c}`} transform="rotate(135 64 64)" />
      <circle cx="64" cy="64" r={r} className="gs-arc-fg" strokeDasharray={`${(len * score) / 100} ${c}`} transform="rotate(135 64 64)" />
    </svg>
  );
}

/**
 * The top of a game's analysis: the result with a large KDA and the game's badges, then three scored cards
 * (combat, vision, economy) measured against the other nine players, and what the rune page brought in.
 * The rank selector compares with the average player of a rank once those averages exist (README, data needs).
 */
export function GameSummary({ me, all, minutes, lang, badges, champ, champName, title, queue, when, splash, children }: {
  me: MatchPlayer; all: MatchPlayer[]; minutes: number; lang: Lang; badges: Badge[]; champ?: string; champName?: string; title?: React.ReactNode; queue: string; when: string; splash?: string;
  /** The coach's sentence, under the header. */
  children?: React.ReactNode;
}) {
  const fr = lang === "fr";
  const t = (en: string, f: string) => (fr ? f : en);
  const nf = new Intl.NumberFormat(fr ? "fr-FR" : "en-US");
  const d1 = (x: number) => x.toFixed(1).replace(".", fr ? "," : ".");
  const per = (x: number) => x / Math.max(1, minutes);
  const team = all.filter((p) => p.teamId === me.teamId);
  const teamKills = Math.max(1, team.reduce((n, p) => n + p.kills, 0));
  const kp = (p: MatchPlayer) => (p.kills + p.assists) / Math.max(1, all.filter((q) => q.teamId === p.teamId).reduce((n, q) => n + q.kills, 0));
  const support = me.teamPosition === "UTILITY";
  const cs = (p: MatchPlayer) => p.totalMinionsKilled + p.neutralMinionsKilled;
  const heal = (p: MatchPlayer) => (p.totalHealsOnTeammates ?? 0) + (p.totalDamageShieldedOnTeammates ?? 0);
  // Each stat: its label, its value as shown, how to read it on any player, its key in the rank benchmarks (those
  // are per minute except kill participation) and whether lower is better.
  type Def = { label: string; value: string; f: (p: MatchPlayer) => number; key: string; perMin: boolean; low?: boolean };
  const defs: { title: string; stats: Def[] }[] = [
    { title: t("Combat", "Combat"), stats: [
      { label: t("Damage to champions", "Dégâts aux champions"), value: nf.format(me.totalDamageDealtToChampions), f: (p) => p.totalDamageDealtToChampions, key: "dmg", perMin: true },
      { label: t("Kill participation", "Participation aux kills"), value: `${Math.round(((me.kills + me.assists) / teamKills) * 100)} %`, f: kp, key: "kp", perMin: false },
      { label: t("Deaths", "Morts"), value: String(me.deaths), f: (p) => p.deaths, key: "deaths", perMin: true, low: true },
    ] },
    { title: t("Vision", "Vision"), stats: [
      { label: t("Vision score", "Score de vision"), value: String(me.visionScore), f: (p) => p.visionScore, key: "vision", perMin: true },
      { label: t("Wards placed", "Balises posées"), value: String(me.wardsPlaced ?? 0), f: (p) => p.wardsPlaced ?? 0, key: "wards", perMin: true },
      { label: t("Control wards bought", "Balises de contrôle"), value: String(me.visionWardsBoughtInGame ?? 0), f: (p) => p.visionWardsBoughtInGame ?? 0, key: "control", perMin: true },
    ] },
    support ? { title: t("Utility", "Utilité"), stats: [
      { label: t("Healing and shields on allies", "Soins et boucliers alliés"), value: nf.format(heal(me)), f: heal, key: "heal", perMin: true },
      { label: t("Crowd control", "Contrôles"), value: `${Math.round(me.timeCCingOthers ?? 0)} s`, f: (p) => p.timeCCingOthers ?? 0, key: "cc", perMin: true },
      { label: t("Gold per minute", "Or par minute"), value: String(Math.round(per(me.goldEarned))), f: (p) => p.goldEarned, key: "gold", perMin: true },
    ] } : { title: t("Economy", "Économie"), stats: [
      { label: me.teamPosition === "JUNGLE" ? t("CS per minute (camps and minions)", "CS par minute (monstres et sbires)") : t("CS per minute", "CS par minute"), value: d1(per(cs(me))), f: cs, key: "cs", perMin: true },
      { label: t("Gold per minute", "Or par minute"), value: String(Math.round(per(me.goldEarned))), f: (p) => p.goldEarned, key: "gold", perMin: true },
      { label: t("Damage to buildings", "Dégâts aux bâtiments"), value: nf.format(me.damageDealtToTurrets ?? 0), f: (p) => p.damageDealtToTurrets ?? 0, key: "towers", perMin: true },
    ] },
  ];
  const score = (stats: Stat[]) => Math.round(stats.reduce((n, s) => n + s.pct, 0) / stats.length);
  // The picture behind each card, blurred. Vision: a control ward for a support (their item), otherwise the trinket the
  // player ended the game with (blue Farsight, red Oracle Lens, yellow ward). Farming: a caster minion, Baron Nashor for
  // a jungler (whose farm is the camps). The champion's splash otherwise.
  const ward = support ? "control" : me.item6 === 3363 ? "farsight" : me.item6 === 3364 ? "oracle" : "trinket";
  const ART: (string | undefined)[] = [undefined, `/dd/ui/${ward}.png`, support ? undefined : me.teamPosition === "JUNGLE" ? "/dd/ui/baron.png" : "/dd/ui/caster.png"];
  const build = (pct: (d: Def) => number): Gauge[] => defs.map((g, i) => {
    const stats = g.stats.map((d) => ({ label: d.label, value: d.value, pct: pct(d) }));
    return { title: g.title, stats, score: score(stats), art: ART[i] };
  });
  // Against the other nine players of the game, then against the players of each rank at this position.
  const sets: { id: string; gauges: Gauge[] }[] = [{ id: "game", gauges: build((d) => standing(d.f(me), all.map(d.f), d.low)) }];
  const role = BENCH_ROLES.includes(me.teamPosition) ? me.teamPosition : null;
  if (role) for (const [rank, b] of Object.entries(BENCH)) {
    const qs = b.roles[role];
    if (!qs) continue;
    sets.push({ id: rank, gauges: build((d) => rankStanding(d.perMin ? per(d.f(me)) : d.f(me), qs[d.key as keyof typeof qs] as number[], d.low)) });
  }

  // What the rune page brought in: Riot's end-of-game values, with the client's own wording; damage also as a share of yours.
  const runes = (me.perks?.styles ?? []).flatMap((s) => s.selections).flatMap((sel) => {
    const lines = (EOG as Record<string, { en: string[]; fr: string[] }>)[sel.perk]?.[fr ? "fr" : "en"];
    if (!lines || sel.var1 == null) return [];
    const vars = [sel.var1, sel.var2, sel.var3];
    const rows = lines.map((line, i) => {
      const v = vars[i] ?? 0;
      const label = line.replace(/\s*:?\s*@eogvar\d@\.?\s*$/, "").replace(/\s*@eogvar\d@\s*/g, " ").replace(/[\s ]+$/g, "").replace(/ /g, " ");
      const dmg = /damage|dégâts/i.test(label) && !/block|bloqu|absorb|prevent|évit|reçu|taken|réduit|reduc/i.test(label);
      return { label, value: line.includes("%") ? `${v} %` : nf.format(Math.round(v)), share: dmg && me.totalDamageDealtToChampions ? v / me.totalDamageDealtToChampions : null, v };
    }).filter((r) => r.v > 0);
    return rows.length ? [{ id: sel.perk, name: rune(sel.perk, lang)?.name ?? "", rows }] : [];
  });
  const key = runes[0];
  const keyShare = key?.rows.find((r) => r.share != null)?.share ?? null;
  const ROLES: Record<string, [string, string]> = { TOP: ["Top", "Top"], JUNGLE: ["Jungle", "Jungle"], MIDDLE: ["Mid", "Mid"], BOTTOM: ["ADC", "ADC"], UTILITY: ["Support", "Support"] };
  const roleName = ROLES[me.teamPosition]?.[fr ? 1 : 0] ?? "";
  const ratio = me.deaths ? (me.kills + me.assists) / me.deaths : null;

  return (
    <section data-cmp="game" className={`gs ${me.win ? "is-win" : "is-loss"}`} style={{ "--res": me.win ? WIN : LOSS, ...(splash ? { "--splash": `url(${splash})` } : {}) } as React.CSSProperties}>
      {splash && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={splash} alt="" className="gs-splash" />
      )}
      <div className="gs-top">
        {champ && <span className="gs-portrait"><Icon link kind="champion" id={champ} alt="" size={84} /></span>}
        <div style={{ minWidth: 0 }}>
          <p className="gs-meta"><b className="gs-result">{me.win ? t("Victory", "Victoire") : t("Defeat", "Défaite")}</b> · {queue} · {when}</p>
          {title && <h1 className="gs-title">{title}</h1>}
        </div>
        <div className="gs-kda">
          <p><b>{me.kills}</b><i>/</i><b className="is-d">{me.deaths}</b><i>/</i><b>{me.assists}</b></p>
          <span>{ratio == null ? t("Perfect KDA", "KDA parfait") : `${d1(ratio)} KDA`}</span>
        </div>
        {badges.length > 0 && (
          <ul className="gs-badges">
            {badges.slice(0, 4).map((b) => <li key={b.id} className={`is-${b.tone}`} title={b.help}>{b.label}</li>)}
            {badges.length > 4 && <li className="is-more">+{badges.length - 4}</li>}
          </ul>
        )}
      </div>

      {children && <div className="gs-coach">{children}</div>}

      <div className="gs-vs"><span>vs</span><RankCompare lang={lang} ranks={sets.slice(1).map((x) => x.id)} />{champName && <b>{champName}</b>}</div>

      <div className="gs-cards">
        {sets.map((set) => (
          <div key={set.id} className="gs-set" data-set={set.id}>
            {set.gauges.map((g) => (
              <article key={g.title} className={`gs-card ${toneOf(g.score)}${g.art ? " has-art" : ""}`} style={g.art ? ({ "--art": `url(${g.art})` } as React.CSSProperties) : undefined}>
                <p className="gs-role">{roleName}</p>
                <div className="gs-gauge"><Arc score={g.score} /><b>{g.score}</b></div>
                <h3>{g.title}</h3>
                <p className="gs-verdict">{verdictOf(g.score, fr)}</p>
                <ul>
                  {g.stats.map((st) => (
                    <li key={st.label}>
                      <p><span>{st.label}</span><b>{st.value}</b></p>
                      <span className={`gs-bar${st.pct >= 80 ? " is-hi" : ""}`}><i style={{ width: `${Math.max(4, st.pct)}%` }} /></span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ))}
        <article className={`gs-card gs-runes ${keyShare != null && keyShare >= 0.08 ? "is-paid" : ""}`}>
          <h3>{t("Your runes", "Tes runes")}</h3>
          {keyShare != null && keyShare >= 0.08 && <p className="gs-paid">{t("Keystone paid off", "Rune principale rentabilisée")}</p>}
          {runes.length === 0 ? <p className="gs-verdict">{t("Riot gives no rune values for this game.", "Riot ne donne pas les valeurs des runes pour cette partie.")}</p> : (
            <ul className="gs-rlist">
              {runes.map((r, i) => (
                <li key={r.id} className={i === 0 ? "is-key" : ""}>
                  <p className="gs-rname"><Icon kind="rune" id={r.id} alt="" size={i === 0 ? 30 : 22} className="!rounded-full !bg-transparent" />{r.name}</p>
                  {r.rows.map((row) => (
                    <p key={row.label} className="gs-rrow"><span>{row.label}</span>{row.share != null && <em>{d1(row.share * 100)} % {t("of your damage", "de tes dégâts")}</em>}<b>{row.value}</b></p>
                  ))}
                </li>
              ))}
            </ul>
          )}
        </article>
      </div>
      <p className="gs-note gs-note-game">{t("Each card scores you against the nine other players of this game (100: best of the ten).", "Chaque carte te note par rapport aux neuf autres joueurs de la partie (100 : le meilleur des dix).")}</p>
      <p className="gs-note gs-note-rank">{t(`Each card scores you against the players of that rank at your position, per minute of game (50: the average player; about 11,000 games per rank).`, `Chaque carte te note par rapport aux joueurs de ce rang à ton poste, par minute de jeu (50 : le joueur moyen ; environ 11 000 parties par rang).`)}</p>
    </section>
  );
}
