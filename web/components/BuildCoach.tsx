"use client";
import { useEffect, useState } from "react";
import { moveTo, type LaneState } from "@/lib/adapt";

export type CoachItem = { id: number; name: string; gold: number; parts: { id: number; name: string; gold: number }[] };
/** One "this happens, so do that" line. `so`: the item it brings in (none: the build stays). */
export type CoachNote = { cause: string; so?: number; tail?: string; why: string };
export type CoachFoe = { id: string; name: string; notes: CoachNote[]; items: number[]; boots?: number };
export type CoachLabels = {
  ask: string; states: Record<LaneState, string>; who: string; nobody: string; so: string;
  now: string; nowBuy: string; done: string; then: string; here: string; boots: string; gold: string;
  clock: string; /** "{m}" is replaced by the minute. */ ready: string; first: string; instead: string; already: string; total: string;
};

const STATES: LaneState[] = ["behind", "even", "ahead"];
const icon = (kind: string, id: string | number) => `/dd/${kind}/${id}.webp`;

/**
 * The build that follows the game. The player says, in one click each, how the lane goes and which enemy is taking over;
 * the build reorders itself and says why. The game clock tells which item is being bought now; a click on an item corrects it.
 * Every build and sentence is prepared on the server: this only chooses between them.
 */
export function BuildCoach({ start, pace, items, boots, builds, foes, t }: {
  /** Game start (epoch ms) on a live game. */
  start?: number; pace: number[]; items: Record<number, CoachItem>; boots?: number;
  builds: Record<LaneState, { slots: number[]; notes: CoachNote[] }>; foes: CoachFoe[]; t: CoachLabels;
}) {
  const [state, setState] = useState<LaneState>("even");
  const [foe, setFoe] = useState<string | null>(null);
  const [here, setHere] = useState<number | null>(null);
  // The clock starts after the page is in the browser: the server does not know the reader's time.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (!start) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [start]);

  const secs = start && now ? Math.max(0, Math.floor((now - start) / 1000)) : null;
  const base = builds[state];
  const last = base.slots.length - 1;
  const at = Math.min(last, here ?? (secs === null ? 0 : pace.filter((m) => m * 60 <= secs).length));
  const threat = foes.find((f) => f.id === foe);
  // An answer to a fed enemy is the next purchase; one already bought stays where it is.
  let slots = base.slots;
  const put = Math.max(1, at);
  for (const id of [...(threat?.items ?? [])].reverse()) if (!slots.slice(0, at).includes(id)) slots = moveTo(slots, id, put);
  const fresh = new Map<number, "foe" | "lane">();
  for (const n of base.notes) if (n.so) fresh.set(n.so, "lane");
  for (const id of threat?.items ?? []) if (!base.slots.slice(0, at).includes(id)) fresh.set(id, "foe");
  const feet = threat?.boots ?? boots;
  const cur = items[slots[at]];
  const notes: (CoachNote & { tone: string })[] = [
    ...base.notes.map((n) => ({ ...n, tone: state })),
    ...(threat?.notes ?? []).map((n) => ({ ...n, tone: "foe" })),
  ];

  return (
    <div className="bc" data-state={state}>
      <div className="bc-ask">
        <fieldset className="bc-q">
          <legend>{t.ask}</legend>
          <div className="bc-seg">
            {STATES.map((s) => (
              <button key={s} type="button" className={`bc-opt is-${s}`} aria-pressed={state === s} onClick={() => setState(s)}>{t.states[s]}</button>
            ))}
          </div>
        </fieldset>
        {foes.length > 0 && (
          <fieldset className="bc-q">
            <legend>{t.who}</legend>
            <div className="bc-foes">
              {foes.map((f) => (
                <button key={f.id} type="button" className="bc-foe" aria-pressed={foe === f.id} aria-label={f.name} title={f.name} onClick={() => setFoe(foe === f.id ? null : f.id)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={icon("champion", f.id)} alt="" width={40} height={40} />
                </button>
              ))}
              <span className="bc-foe-name">{threat ? threat.name : t.nobody}</span>
            </div>
          </fieldset>
        )}
        {secs !== null && (
          <p className="bc-clock"><span>{t.clock}</span><time suppressHydrationWarning>{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}</time></p>
        )}
      </div>

      <ol className="bc-row">
        {slots.map((id, i) => {
          const it = items[id], tag = fresh.get(id);
          return (
            <li key={id} className={`bc-item ${i < at ? "is-done" : i === at ? "is-now" : ""} ${tag ? `is-new is-${tag}` : ""}`}>
              <button type="button" onClick={() => setHere(i)} aria-label={`${it.name} · ${t.here}`} title={t.here}>
                <span className="bc-when">{i < at ? t.done : i === at ? t.now : t.ready.replace("{m}", String(Math.round(pace[i] ?? (pace.at(-1) ?? 10) + 6 * (i - pace.length + 1))))}</span>
                <span className="bc-ic">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={icon("item", id)} alt="" width={64} height={64} />
                  <b aria-hidden>{i + 1}</b>
                </span>
                <span className="bc-name">{it.name}</span>
              </button>
            </li>
          );
        })}
        {feet !== undefined && items[feet] && (
          <li className={`bc-item is-boots ${threat?.boots ? "is-new is-foe" : ""}`}>
            <span className="bc-when">{t.boots}</span>
            <span className="bc-ic">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={icon("item", feet)} alt="" width={64} height={64} />
            </span>
            <span className="bc-name">{items[feet].name}</span>
          </li>
        )}
      </ol>

      <div className="bc-foot">
        {/* What to do at the shop right now: the item being built, its parts in buying order. */}
        <div className="bc-buy">
          <p className="bc-cap">{t.nowBuy}</p>
          <p className="bc-buy-name">{cur.name}</p>
          <p className="bc-parts">
            {cur.parts.map((p, k) => (
              <span key={`${p.id}-${k}`} title={p.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={icon("item", p.id)} alt={p.name} width={26} height={26} />
                <em>{p.gold}</em>
              </span>
            ))}
            <span className="bc-total"><b>{cur.gold}</b> {t.gold}{cur.parts.length > 0 && <i> {t.total}</i>}</span>
          </p>
        </div>
        <ul className="bc-notes" aria-live="polite">
          {notes.length === 0 && <li className="bc-note is-idle"><p>{t.first}</p></li>}
          {notes.map((n, i) => {
            const bought = n.so !== undefined && n.tone === "foe" && base.slots.slice(0, at).includes(n.so);
            return (
              <li key={`${n.tone}-${i}`} className={`bc-note is-${n.tone}`}>
                <p>
                  {n.cause}
                  {n.so !== undefined && <>, <span className="bc-so">{t.so}</span> <b>{items[n.so]?.name}</b>{n.tail ? ` ${n.tail}` : ""}{bought ? ` (${t.already})` : ""}</>}
                </p>
                <p className="bc-why">{n.why}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
