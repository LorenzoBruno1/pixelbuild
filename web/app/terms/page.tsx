import type { Metadata } from "next";
import Link from "next/link";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Terms of use", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <Legal title="Terms of use">
      <p>By using pixelbuild.gg you agree to these terms. If you do not agree, please do not use the site.</p>

      <h2>The service</h2>
      <p>pixelbuild.gg is a free website that shows League of Legends builds, runes and lane advice, for a live game or for a composition you choose. The builds are statistics from high-elo games and general advice. They are suggestions: what you buy and how you play stays your decision.</p>

      <h2>No guarantee</h2>
      <p>The site is provided as it is. Statistics can be out of date after a patch, based on few games for rare champions, or simply wrong for your game. The live game page depends on the Riot Games API and can be unavailable. We are not liable for lost games, lost rank or any other loss from using the site, to the extent the law allows.</p>

      <h2>Fair use</h2>
      <ul>
        <li>Do not scrape the site, overload it or try to get around its limits.</li>
        <li>Do not use it to harass, stalk or target other players.</li>
        <li>Do not use it to break the Riot Games Terms of Service or any game rule.</li>
      </ul>

      <h2>Riot Games</h2>
      <p>pixelbuild.gg isn&apos;t endorsed by Riot Games and doesn&apos;t reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc. Champion, item and rune names and images belong to Riot Games and are used under its developer policies.</p>

      <h2>Our content</h2>
      <p>The site&apos;s design, text, statistics and code are ours. You may link to any page and quote figures with a link back. Do not republish the site or its data in bulk.</p>

      <h2>Privacy</h2>
      <p>How we handle data is described in the <Link href="/privacy">privacy policy</Link>.</p>

      <h2>Changes</h2>
      <p>We may change the site or these terms. The date at the top shows the last change; continuing to use the site means you accept the current terms.</p>
    </Legal>
  );
}
