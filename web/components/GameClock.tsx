"use client";
import { useEffect, useState } from "react";

/** Game time as m:ss, ticking every second from the game's start time (epoch ms). */
export function GameClock({ start }: { start: number }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const s = Math.max(0, Math.floor((now - start) / 1000));
  // The server and the browser render a second or so apart: the text is expected to differ.
  return <time suppressHydrationWarning className="font-display text-base font-bold tabular-nums text-ink">{Math.floor(s / 60)}:{String(s % 60).padStart(2, "0")}</time>;
}
