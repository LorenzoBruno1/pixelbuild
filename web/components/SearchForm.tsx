"use client";
import { ViewTransition, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { REGIONS, parseRiotId, riotIdSlug } from "@/lib/regions";

const KEY = "pb-region";

export function SearchForm({ variant = "hero", defaultValue = "", defaultRegion }: { variant?: "hero" | "compact"; defaultValue?: string; defaultRegion?: string }) {
  const router = useRouter();
  const [region, setRegion] = useState(defaultRegion ?? "euw");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (defaultRegion) return;
    const saved = localStorage.getItem(KEY);
    if (saved && REGIONS.some((r) => r[0] === saved)) setRegion(saved);
  }, [defaultRegion]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = String(new FormData(e.currentTarget).get("riotId") ?? "");
    const id = parseRiotId(raw);
    if (!id) return setError("Use your full Riot ID: name, #, then tag. Example: Faker#KR1");
    setError("");
    setBusy(true);
    localStorage.setItem(KEY, region);
    router.push(`/game/${region}/${riotIdSlug(id.name, id.tag)}`);
  }

  const hero = variant === "hero";
  return (
    <form onSubmit={submit} noValidate className="w-full" role="search">
      <ViewTransition name="riot-id" share="morph" default="none">
      <div className={`flex items-stretch overflow-hidden bg-white/5 ring-1 ring-white/10 backdrop-blur focus-within:ring-2 focus-within:ring-label focus-within:shadow-[0_0_30px_-6px_var(--color-label)] ${hero ? "h-16 rounded-3xl p-2 sm:h-[76px]" : "h-11 rounded-full p-1"}`}>
        <label className="sr-only" htmlFor={`riot-${variant}`}>Riot ID</label>
        <svg aria-hidden viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={`shrink-0 self-center text-mute ${hero ? "ml-2 size-5 max-sm:hidden sm:ml-3" : "ml-3 size-4"}`}><circle cx="9" cy="9" r="6" /><path d="m14 14 4 4" /></svg>
        <input
          id={`riot-${variant}`}
          name="riotId"
          defaultValue={defaultValue}
          autoFocus={hero}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Name#TAG"
          aria-invalid={!!error}
          aria-describedby={error ? `err-${variant}` : undefined}
          className={`min-w-0 flex-1 bg-transparent text-ink placeholder:text-mute/80 focus:outline-none ${hero ? "px-2.5 text-lg sm:px-3 sm:text-xl" : "px-2.5 text-sm"}`}
        />
        <label className="sr-only" htmlFor={`region-${variant}`}>Server</label>
        <select
          id={`region-${variant}`}
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className={`region cursor-pointer appearance-none self-center rounded-full bg-white/[0.08] font-bold text-ink ring-1 ring-white/10 hover:bg-white/[0.14] focus:outline-none ${hero ? "mr-1.5 py-2 pl-3 pr-7 text-sm sm:mr-2 sm:pl-4 sm:pr-8 sm:text-base" : "mr-1 py-1.5 pl-3 pr-7 text-xs"}`}
        >
          {REGIONS.map(([slug, , , label]) => (
            <option key={slug} value={slug} className="bg-night text-ink">{label}</option>
          ))}
        </select>
        <button
          type="submit"
          disabled={busy}
          className={`btn-grad shrink-0 font-bold disabled:opacity-70 ${hero ? "rounded-2xl px-4 text-base sm:px-8 sm:text-xl" : "rounded-full px-4 text-sm sm:px-5"}`}
        >
          {busy ? "Loading" : hero ? "Lock in" : "Go"}
        </button>
      </div>
      </ViewTransition>
      <p id={`err-${variant}`} role="alert" className={`text-sm text-enemy ${error ? "mt-2" : "sr-only"}`}>{error}</p>
    </form>
  );
}
