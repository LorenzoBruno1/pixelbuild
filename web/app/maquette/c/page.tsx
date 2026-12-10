import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { TIERS } from "@/lib/tierlist";
import { homeData, treemap } from "../data";
import { Top, Trend, face } from "../parts";

// Win rate as four steps of the same green, darkest for the strongest.
const heat = (wr: number) => (wr >= 0.52 ? 4 : wr >= 0.505 ? 3 : wr >= 0.49 ? 2 : 1);

/** Mock-up C, "La méta": light, with the meta drawn as a map on the first screen. A tile's area is its pick rate, its colour its win rate. */
export default async function MaquetteC() {
  const d = await homeData();
  const popular = [...d.rows].sort((a, b) => b.pr - a.pr).slice(0, 22);
  const tiles = treemap(popular, (r) => r.pr, 100, 100, 1.25);
  const bands = TIERS.slice(0, 3).map((tier) => ({ tier, rows: d.rows.filter((r, i, all) => r.tier === tier && all.findIndex((x) => x.id === r.id) === i).slice(0, 14) }));
  const buffs = d.patch.filter((c) => c.kind === "buff"), nerfs = d.patch.filter((c) => c.kind !== "buff");
  return (
    <div className="mq mq-c">
      <section className="c-first">
        <Top v="c" />
        <div className="c-grid">
          <div className="c-pitch">
            <h1>Le build parfait pour chaque situation</h1>
            <div className="c-search"><SearchForm variant="hero" morph={false} /></div>
            <p>Entre ton Riot ID pendant la sélection des champions, ou cherche un champion ou un objet.</p>
            <p className="c-proof"><b>{d.games}</b> parties high-elo · patch {d.tierPatch}</p>
          </div>
          <figure className="c-map">
            <div className="c-tiles">
              {tiles.map(({ item: r, x, y, w, h }) => (
                <Link key={r.id + r.role} href={`/build/${r.id}`} className={`c-tile is-h${heat(r.wr)}`} title={`${r.name} · ${r.roleLabel} · ${r.prText} de pick · ${r.wrText} de victoires`}
                  style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}>
                  <span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={face(r.id)} alt="" width={36} height={36} />
                    <b>{r.name}</b>
                    <small>{r.wrText}</small>
                  </span>
                </Link>
              ))}
            </div>
            <figcaption>
              <span>Les {popular.length} champions les plus joués. La surface suit le taux de pick.</span>
              <span className="c-key">Victoires <i className="is-h1" />&lt; 49 % <i className="is-h2" /> <i className="is-h3" /> <i className="is-h4" />&gt; 52 %</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="c-tiers">
        <header><h2>Tier list</h2><span>patch {d.tierPatch}</span><Link href="/tier-list">Les {d.rows.length} champions classés</Link></header>
        {bands.map((b) => (
          <div key={b.tier} className="c-band">
            <h3>{b.tier}</h3>
            <ul>
              {b.rows.map((r) => (
                <li key={r.id + r.role}>
                  <Link href={`/build/${r.id}`} title={`${r.name} · ${r.roleLabel}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={face(r.id)} alt="" width={56} height={56} />
                    <b>{r.name}</b><small>{r.wrText}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="c-patch">
        <header><h2>Ce que change le patch {d.patchNo}</h2><Link href="/patch">Toutes les notes</Link></header>
        <div className="c-cols">
          {([["Buffs", buffs], ["Nerfs et ajustements", nerfs]] as const).map(([title, list]) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {list.map((c) => (
                  <li key={c.id}>
                    <Link href={`/patch#c-${c.id}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={face(c.id)} alt="" width={40} height={40} />
                      <span><b>{c.name} <Trend kind={c.kind} /></b><small>{c.text}</small></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
