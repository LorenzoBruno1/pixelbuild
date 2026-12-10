import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { TierBadge } from "@/components/TierBadge";
import { homeData } from "../data";
import { Top, Trend, face } from "../parts";

/** Mock-up A, "Le comptoir": the shop. One shelf line runs across the first screen; the shopkeeper and the patch's strongest picks stand on it. */
export default async function MaquetteA() {
  const d = await homeData();
  const shelf = d.rows.slice(0, 7);
  const table = d.rows.slice(0, 10);
  const buffs = d.patch.filter((c) => c.kind === "buff"), nerfs = d.patch.filter((c) => c.kind !== "buff");
  return (
    <div className="mq mq-a">
      <Top v="a" />
      <section className="a-hero">
        <div className="a-pitch">
          <h1>Le build parfait pour chaque situation</h1>
          <p>Entre ton Riot ID pendant la sélection des champions, ou cherche un champion ou un objet.</p>
          <div className="a-counter"><SearchForm variant="hero" morph={false} /></div>
          <p className="a-proof"><b>{d.games}</b> parties high-elo analysées sur le patch {d.tierPatch}</p>
        </div>
        <Link href="/item" className="a-keeper" title="Boutique">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/shop/yak.webp" alt="La marchande et son yak" width={1315} height={1192} />
        </Link>
        <div className="a-shelf">
          <h2>Les plus forts du patch</h2>
          <ol>
            {shelf.map((r) => (
              <li key={r.id + r.role}>
                <Link href={`/build/${r.id}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={face(r.id)} alt="" width={56} height={56} />
                  <span><b>{r.name}</b><small>{r.roleLabel} · {r.wrText}</small></span>
                </Link>
              </li>
            ))}
          </ol>
          <Link href="/tier-list" className="a-more">Toute la tier list</Link>
        </div>
      </section>

      <section className="a-board">
        <div className="a-tier">
          <h2>Tier list <small>patch {d.tierPatch}</small></h2>
          <table>
            <thead><tr><th scope="col">Champion</th><th scope="col">Tier</th><th scope="col">Victoires</th><th scope="col" className="a-num">Pick</th></tr></thead>
            <tbody>
              {table.map((r) => (
                <tr key={r.id + r.role}>
                  <th scope="row">
                    <Link href={`/build/${r.id}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={face(r.id)} alt="" width={40} height={40} />
                      <span>{r.name}<small>{r.roleLabel}</small></span>
                    </Link>
                  </th>
                  <td><TierBadge tier={r.tier} size={30} /></td>
                  <td><span className="a-wr"><b>{r.wrText}</b><i style={{ "--w": `${Math.max(6, Math.min(100, (r.wr - 0.46) / 0.12 * 100))}%` } as React.CSSProperties} /></span></td>
                  <td className="a-num">{r.prText}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link href="/tier-list" className="a-link">Voir les {d.rows.length} champions classés</Link>
        </div>
        <div className="a-patch">
          <h2>Patch {d.patchNo} <small>{d.patchDate}</small></h2>
          {([["Buffs", buffs], ["Nerfs et ajustements", nerfs]] as const).map(([title, list]) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {list.map((c) => (
                  <li key={c.id}>
                    <Link href={`/patch#c-${c.id}`} title={c.text}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={face(c.id)} alt="" width={32} height={32} />
                      <b>{c.name}</b><span>{c.keys}</span><Trend kind={c.kind} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href="/patch" className="a-link">Toutes les notes du patch</Link>
        </div>
      </section>

      {d.example && (
        <section className="a-case">
          <div>
            <h2>Kayn jungle, trois tanks en face</h2>
            <p>Un exemple calculé avec nos données : la compo adverse change les objets, pas seulement le champion.</p>
          </div>
          <ul className="a-foes">
            {d.enemies.map((c) => (
              <li key={c.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={face(c.id)} alt={c.name} width={48} height={48} />
              </li>
            ))}
          </ul>
          <div className="a-build">
            <ol>
              {d.example.core.map((it) => (
                <li key={it.id}>
                  <Link href={`/item/${it.id}`} title={it.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/dd/item/${it.id}.webp`} alt={it.name} width={56} height={56} />
                  </Link>
                </li>
              ))}
            </ol>
            <p><b>{d.example.wr}</b> de victoires sur {d.example.games} parties</p>
            {d.example.adapt && <p className="a-adapt"><b>{d.example.adapt.name}</b> {d.example.adapt.reason}</p>}
          </div>
        </section>
      )}
    </div>
  );
}
