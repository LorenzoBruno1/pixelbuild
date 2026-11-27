import { AdSlot } from "@/components/AdSlot";

export default function Loading() {
  return (
    <div aria-busy className="space-y-6">
      <div className="h-[65px] border-b border-line bg-night" />
      <AdSlot size="leaderboard" />
      <p className="cap px-4 text-lg font-bold text-mute sm:px-8">Finding the live game…</p>
      <div className="grid grid-cols-5 gap-1 px-2 sm:px-6 md:flex lg:px-8">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className={`skel h-[148px] flex-1 sm:h-[220px] lg:h-[300px] ${i === 4 ? "md:mr-12" : ""}`} />
        ))}
      </div>
    </div>
  );
}
