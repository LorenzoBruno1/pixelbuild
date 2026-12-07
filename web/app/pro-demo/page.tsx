import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ProBuilds, ProMatches } from "@/components/home/ProHome";

// Mock page: how the e-sport and pro builds blocks of the home page look once data/esports.json and data/probuilds.json are filled.
// Every team, player and game below is invented. Not linked from the site.
export const metadata: Metadata = { title: "E-sport et pro builds (exemple)", robots: { index: false } };

const H = 3600000, now = Date.now(), at = (h: number) => new Date(now + h * H).toISOString();

export default function ProDemo() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1240px] px-3 py-8 sm:px-6">
        <p className="text-sm text-mute">Exemple pour voir le rendu : équipes, joueurs et parties inventés.</p>
        <div className="mt-6 grid gap-x-8 gap-y-12 lg:grid-cols-2">
          <section>
            <h2 className="hud"><span className="hud-n auto" />E-sport</h2>
            <div className="mt-4"><ProMatches lang="fr" matches={[
              { league: "LEC", date: at(-26), a: "Équipe A", b: "Équipe B", score: [2, 1] },
              { league: "LEC", date: at(-23), a: "Équipe C", b: "Équipe D", score: [0, 2] },
              { league: "LFL", date: at(-20), a: "Équipe E", b: "Équipe F", score: [3, 2] },
              { league: "LCK", date: at(5), a: "Équipe G", b: "Équipe H" },
              { league: "LEC", date: at(22), a: "Équipe A", b: "Équipe D" },
            ]} /></div>
          </section>
          <section>
            <h2 className="hud"><span className="hud-n auto" />Pro builds</h2>
            <div className="mt-4"><ProBuilds lang="fr" games={[
              { player: "Joueur exemple 1", team: "Équipe A", region: "EUW", at: at(-2), champion: "Ahri", vs: "Syndra", win: true, kda: [7, 2, 9], keystone: 8112, items: [6655, 3020, 4645, 3157, 3089, 3135] },
              { player: "Joueur exemple 2", team: "Équipe G", region: "KR", at: at(-3), champion: "LeeSin", vs: "Viego", win: false, kda: [3, 7, 6], keystone: 8010, items: [6692, 3047, 3071, 6333] },
              { player: "Joueur exemple 3", team: "Équipe C", region: "EUW", at: at(-5), champion: "Jinx", vs: "Kaisa", win: true, kda: [11, 3, 8], keystone: 8008, items: [3031, 3006, 3094, 3036, 3072] },
              { player: "Joueur exemple 4", region: "NA", at: at(-30), champion: "Thresh", vs: "Nautilus", win: true, kda: [1, 4, 19], keystone: 8439, items: [3190, 3117, 3109] },
            ]} /></div>
          </section>
        </div>
      </main>
    </>
  );
}
