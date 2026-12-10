import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { TierBadge } from "@/components/TierBadge";
import { TIER_ROLES } from "@/lib/tierlist";
import { homeData, type HomeData } from "../data";
import { Top, Trend, face } from "../parts";

/** One side of the draft: five picks as tall portraits, the user's own pick framed. */
function Side({ team, picks, label }: { team: "blue" | "red"; picks: HomeData["allies"]; label: string }) {
  return (
    <ol className={`b-side is-${team}`} aria-label={label}>
      {picks.map((c) => (
        <li key={c.id} className={c.me ? "is-me" : undefined}>
          <Link href={`/build/${c.id}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="b-art" src={`/dd/loading/${c.id}.webp`} alt="" loading="eager" />
            <span className="b-pick">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/dd/position/${c.role}.svg`} alt="" width={16} height={16} />
              <b>{c.name}</b>
              {c.me && <em>Toi</em>}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Mock-up B, "La draft": the first screen is a champion select. Your team left, theirs right, the search and the answer in the middle. */
export default async function MaquetteB() {
  const d = await homeData();
  const byRole = TIER_ROLES.map((r) => ({ ...r, rows: d.rows.filter((x) => x.role === r.id).slice(0, 5) }));
  return (
    <div className="mq mq-b">
      <Top v="b" />
      <section className="b-draft">
        <Side team="blue" picks={d.allies} label="Ton équipe" />
        <div className="b-mid">
          <h1>Le build parfait pour chaque situation</h1>
          <p>Entre ton Riot ID pendant la sélection des champions : on lit les dix picks et on adapte tes objets.</p>
          <div className="b-search"><SearchForm variant="hero" morph={false} /></div>
          {d.example && (
            <div className="b-answer">
              <h2>Kayn jungle contre cette compo</h2>
              <ol>
                {d.example.core.map((it) => (
                  <li key={it.id}>
                    <Link href={`/item/${it.id}`} title={it.name}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/dd/item/${it.id}.webp`} alt={it.name} width={52} height={52} />
                    </Link>
                  </li>
                ))}
                <li className="b-rate"><b>{d.example.wr}</b><span>{d.example.games} parties</span></li>
              </ol>
              {d.example.adapt && (
                <p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/dd/item/${d.example.adapt.id}.webp`} alt="" width={28} height={28} />
                  <span><b>{d.example.adapt.name}</b> {d.example.adapt.reason}</span>
                </p>
              )}
            </div>
          )}
        </div>
        <Side team="red" picks={d.enemies} label="L'équipe adverse" />
      </section>

      <section className="b-roles">
        <header><h2>Les meilleurs picks par rôle</h2><Link href="/tier-list">Tier list complète</Link></header>
        <div className="b-cols">
          {byRole.map((r) => (
            <div key={r.id}>
              <h3>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/dd/position/${r.id}.svg`} alt="" width={20} height={20} />{r.label}
              </h3>
              <ol>
                {r.rows.map((x) => (
                  <li key={x.id}>
                    <Link href={`/build/${x.id}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={face(x.id)} alt="" width={40} height={40} />
                      <span><b>{x.name}</b><small>{x.wrText} de victoires</small></span>
                      <TierBadge tier={x.tier} size={26} />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="b-patch">
        <header><h2>Patch {d.patchNo}</h2><span>{d.patchDate}</span><Link href="/patch">Toutes les notes</Link></header>
        <ul>
          {d.patch.map((c) => (
            <li key={c.id} className={`is-${c.kind}`}>
              <Link href={`/patch#c-${c.id}`} title={c.text}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={face(c.id)} alt="" width={36} height={36} />
                <span><b>{c.name}</b><small>{c.keys}</small></span>
                <Trend kind={c.kind} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
