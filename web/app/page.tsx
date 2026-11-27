import Link from "next/link";
import { Logo } from "@/components/Header";
import { SearchForm } from "@/components/SearchForm";
import { AdSlot } from "@/components/AdSlot";

// One question, one field. On submit the Riot ID travels to the header of the game page.
export default function Home() {
  return (
    <main>
      <section className="flex min-h-[100svh] flex-col bg-deep">
        <div aria-hidden className="flex h-[3px]"><span className="flex-1 bg-enemy" /><span className="flex-1 bg-ally" /></div>
        <header className="flex items-center justify-between px-5 py-4 sm:px-8">
          <Logo />
          <Link href="/build" className="cap text-sm text-mute hover:text-ink">Builds</Link>
        </header>

        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 pb-[16vh] sm:px-8">
          <h1 className="cap text-center text-4xl font-bold leading-none text-balance sm:text-6xl">
            What&apos;s your <span className="text-gold">Riot ID</span>?
          </h1>
          <div className="mt-8"><SearchForm variant="hero" /></div>
          <p className="mt-5 text-center text-[15px] text-mute text-pretty">
            We find your live game and show the build that fits this exact enemy comp, with the reason for every pick.
          </p>
          <p className="mt-2 text-center text-sm text-mute">
            No live game? <Link href="/build" className="text-ink underline decoration-gold/60 hover:decoration-gold">Build against any comp</Link>
          </p>
        </div>
      </section>
      <div className="py-8"><AdSlot size="leaderboard" /></div>
    </main>
  );
}
