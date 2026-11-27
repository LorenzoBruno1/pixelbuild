import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { AdSlot } from "@/components/AdSlot";
import { ChampionPicker } from "@/components/ChampionPicker";
import { allChampions } from "@/lib/dd";

export const metadata: Metadata = {
  title: "Champion builds against any team comp",
  description: "Pick a League of Legends champion, add the enemy team, and get the build that fits that comp, with win rates for every option.",
  alternates: { canonical: "/build" },
};

export default function BuildIndex() {
  return (
    <>
      <Header />
      <div className="py-3"><AdSlot size="leaderboard" /></div>
      <main className="mx-auto max-w-5xl space-y-5 px-3 pb-12 sm:px-6">
        <h1 className="cap text-3xl font-bold sm:text-4xl">Build against any comp</h1>
        <p className="max-w-2xl text-[15px] text-mute">No live game? Pick your champion, then add the enemies you expect.</p>
        <div className="bg-night p-4 ring-1 ring-line">
          <ChampionPicker champions={allChampions()} hrefTemplate="/build/{id}" label="Your champion" />
        </div>
      </main>
    </>
  );
}
