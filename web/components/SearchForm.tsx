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
      <div className={`flex items-stretch overflow-hidden rounded-xl bg-night ring-1 ring-line focus-within:ring-label ${hero ? "h-16 sm:h-[72px]" : "h-11 p-1"}`}>
        <label className="sr-only" htmlFor={`riot-${variant}`}>Riot ID</label>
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
          className={`min-w-0 flex-1 bg-transparent px-4 text-ink placeholder:text-mute/80 focus:outline-none ${hero ? "text-lg sm:text-xl" : "text-sm"}`}
        />
        <label className="sr-only" htmlFor={`region-${variant}`}>Server</label>
        <select
          id={`region-${variant}`}
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className={`cursor-pointer border-l border-line bg-transparent font-semibold text-mute hover:text-ink focus:outline-none ${hero ? "px-3 text-base sm:px-4" : "px-2 text-xs"}`}
        >
          {REGIONS.map(([slug, , , label]) => (
            <option key={slug} value={slug} className="bg-night text-ink">{label}</option>
          ))}
        </select>
        <button
          type="submit"
          disabled={busy}
          className={`shrink-0 bg-gold font-bold text-night transition-colors hover:bg-gold-hi disabled:opacity-70 ${hero ? "px-5 text-lg sm:px-8 sm:text-xl" : "rounded-lg px-4 text-sm"}`}
        >
          {busy ? "Loading" : hero ? "Lock in" : "Go"}
        </button>
      </div>
      </ViewTransition>
      <p id={`err-${variant}`} role="alert" className={`text-sm text-enemy ${error ? "mt-2" : "sr-only"}`}>{error}</p>
    </form>
  );
}
