import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <Legal title="Privacy policy">
      <p>pixelbuild.gg shows League of Legends builds for a live game or for a team composition you choose, and a player&apos;s rank and recent games. It has no accounts, no ads and no analytics. This page says what data the site handles and why.</p>

      <h2>What you give us</h2>
      <ul>
        <li><strong>A Riot ID and a server</strong>, when you search for a player. We send them to the Riot Games API to find the player and their live game. They appear in the address of the page you land on.</li>
        <li><strong>Champions you pick</strong> on the build pages. They appear in the address of the page.</li>
      </ul>

      <h2>What we get from Riot Games</h2>
      <p>For a live game, the Riot Games API returns the ten players&apos; champions, summoner spells, runes and Riot IDs, and we look up each visible player&apos;s ranked tier, League Points, wins and losses. Players who hide their name for a game are shown as hidden: we do not look them up.</p>
      <p>For a player page, the Riot Games API returns the profile icon, level, ranked tiers and the last 20 finished games (champions, scores, items and the Riot IDs of the ten players).</p>
      <p>This data is public game data. We use it only to draw the page you asked for. We keep it in server memory so that a refresh does not ask Riot again: a few minutes for live games and ranks, up to a day for finished games, then it is gone. We do not store it in a database, and we do not sell or share it.</p>

      <h2>Build statistics</h2>
      <p>The builds come from statistics we compute on ranked games played at Master tier and above, collected through the Riot Games API. Published statistics are aggregated by champion and role and do not identify any player.</p>

      <h2>On your device</h2>
      <p>We set no cookies. Your browser remembers one thing in its local storage: the server you last searched on, so the search bar opens on it next time. It never leaves your device, and clearing your browser data removes it.</p>

      <h2>Hosting and logs</h2>
      <p>The site is served by Cloudflare. Like any host, Cloudflare processes technical request data such as IP address, browser type and the page requested, to deliver the site and protect it from abuse. We do not use these logs to identify visitors.</p>

      <h2>Your rights</h2>
      <p>If you are in the European Union, the United Kingdom or another place with similar law, you can ask us what personal data we hold about you and ask us to delete it. Since we keep no accounts and no stored player data, there is usually nothing to delete, but we will answer. To change or hide what Riot Games publishes about your account, see Riot&apos;s own privacy settings and <a href="https://www.riotgames.com/en/privacy-notice" rel="noopener noreferrer">privacy notice</a>.</p>

      <h2>Children</h2>
      <p>The site is not directed at children under 13 and does not knowingly collect their personal data.</p>

      <h2>Changes</h2>
      <p>If the site starts doing something this page does not describe, such as accounts, ads or analytics, we will update this page first and change the date at the top.</p>
    </Legal>
  );
}
