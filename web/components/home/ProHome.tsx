import Link from "next/link";
import { Icon } from "@/components/Icon";
import { championById, item as ddItem } from "@/lib/dd";
import type { Lang } from "@/lib/i18n";

/** One pro match, played or to come. Filled in data/esports.json (see the README, "Données attendues par l'interface"). */
export type ProMatch = { league: string; date: string; a: string; b: string; score?: [number, number] };
/** One solo queue game of a pro player. Filled in data/probuilds.json. */
export type ProGame = { player: string; team?: string; region: string; at: string; champion: string; vs?: string; role?: string; win: boolean; kda: [number, number, number]; keystone?: number; items: number[] };

const ago = (iso: string, lang: Lang) => {
  const h = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 3600000));
  const d = Math.round(h / 24);
  return lang === "fr" ? (h < 1 ? "à l'instant" : h < 24 ? `il y a ${h} h` : `il y a ${d} j`) : h < 1 ? "just now" : h < 24 ? `${h}h ago` : `${d}d ago`;
};

/** Pro matches: results first, then what is coming. One line per match, the winner in white. */
export function ProMatches({ matches, lang }: { matches: ProMatch[]; lang: Lang }) {
  const day = (iso: string) => new Date(iso).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", { weekday: "short", day: "numeric", month: "short" });
  const hour = (iso: string) => new Date(iso).toLocaleTimeString(lang === "fr" ? "fr-FR" : "en-US", { hour: "2-digit", minute: "2-digit" });
  return (
    <ul className="pro-list">
      {matches.map((m, i) => {
        const won = m.score ? (m.score[0] > m.score[1] ? 0 : 1) : -1;
        return (
          <li key={i} className="pro-match">
            <span className="pro-league">{m.league}</span>
            <span className={`pro-team is-a ${won === 1 ? "is-lost" : ""}`}>{m.a}</span>
            {m.score ? <span className="pro-score"><b className={won === 0 ? "" : "is-lost"}>{m.score[0]}</b><i>–</i><b className={won === 1 ? "" : "is-lost"}>{m.score[1]}</b></span> : <span className="pro-score is-soon">{hour(m.date)}</span>}
            <span className={`pro-team ${won === 0 ? "is-lost" : ""}`}>{m.b}</span>
            <span className="pro-when">{day(m.date)}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Pro builds: who played what, against whom, with which keystone and items. One line per game. */
export function ProBuilds({ games, lang }: { games: ProGame[]; lang: Lang }) {
  return (
    <ul className="pro-list">
      {games.map((g, i) => {
        const c = championById(g.champion), foe = g.vs ? championById(g.vs) : undefined;
        const [k, d, a] = g.kda;
        return (
          <li key={i} className={`pro-game ${g.win ? "is-win" : "is-loss"}`}>
            <span className="pro-face">
              {c && <Icon link kind="champion" id={c.id} alt={c.name} size={38} className="rounded-lg" />}
              {foe && <><i>vs</i><Icon kind="champion" id={foe.id} alt={foe.name} size={24} className="rounded-md opacity-80" /></>}
            </span>
            <span className="pro-who">
              <b>{g.player}</b>
              <span>{[g.team, g.region, ago(g.at, lang)].filter(Boolean).join(" · ")}</span>
            </span>
            <span className="pro-kda"><b>{k} / {d} / {a}</b><span>{g.win ? (lang === "fr" ? "Victoire" : "Win") : lang === "fr" ? "Défaite" : "Loss"}</span></span>
            <span className="pro-items">
              {g.keystone !== undefined && <Icon kind="rune" id={g.keystone} alt="" size={26} className="!rounded-full !bg-transparent" />}
              {g.items.filter((id) => ddItem(id)).slice(0, 6).map((id, n) => <Link key={n} href={`/item/${id}`}><Icon kind="item" id={id} alt="" size={26} className="rounded-md" /></Link>)}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** The champions the followed pros played most in these games: a row of faces, each with its count and wins. */
export function ProChamps({ games, lang, max = 8 }: { games: ProGame[]; lang: Lang; max?: number }) {
  const count = new Map<string, { n: number; w: number }>();
  for (const g of games) { const c = count.get(g.champion) ?? { n: 0, w: 0 }; c.n++; if (g.win) c.w++; count.set(g.champion, c); }
  const top = [...count].sort((a, b) => b[1].n - a[1].n || b[1].w - a[1].w).slice(0, max);
  const most = top[0]?.[1].n ?? 1;
  return (
    <div className="pro-champs">
      <p className="pro-champs-title">{lang === "fr" ? `Les plus joués par les pros · ${games.length} parties` : `Most played by pros · ${games.length} games`}</p>
      <ol>
        {top.map(([id, c]) => {
          const ch = championById(id);
          return ch ? (
            <li key={id} title={`${ch.name} · ${c.n} ${lang === "fr" ? "parties" : "games"}, ${c.w} ${lang === "fr" ? "victoires" : "wins"}`}>
              <Icon link kind="champion" id={ch.id} alt={ch.name} size={44} className="rounded-xl" />
              <span className="pro-champs-bar"><i style={{ height: `${(c.n / most) * 100}%` }} /></span>
              <b>{c.n}</b>
            </li>
          ) : null;
        })}
      </ol>
    </div>
  );
}
