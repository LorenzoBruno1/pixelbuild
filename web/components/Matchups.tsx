import { item, sheet } from "@/lib/dd";
import { MIN_MATCHUP_GAMES, type Foe, type Playstyle, type Verdict } from "@/lib/plan";
import { Icon } from "./Icon";
import { ItemIcon } from "./BuildView";

const VERDICT: Record<Verdict, [label: string, text: string, ring: string]> = {
  favoured: ["Favoured", "text-ally", "ring-ally/60"],
  even: ["Even", "text-ink", "ring-line"],
  hard: ["Hard", "text-enemy", "ring-enemy/60"],
  unknown: ["No verdict", "text-mute", "ring-line"],
};
const LANE_VERDICT: Record<Verdict, string> = { favoured: "Favoured lane", even: "Even lane", hard: "Hard lane", unknown: "Too few games for a verdict" };
const WHERE = { lane: "Lane", jungle: "Jungle", other: "" } as const;
const BARS = [["early", "Early pressure"], ["kill", "Kill threat"], ["scaling", "Scaling"]] as const;

/** A 1 to 5 rating: the number is written, the bar only repeats it. */
function Bar({ label, value }: { label: string; value: number }) {
  const tone = value >= 5 ? "bg-enemy" : value >= 4 ? "bg-gold" : "bg-ally";
  return (
    <li className="flex items-center gap-3">
      <span className={`w-28 text-xs font-semibold ${value >= 5 ? "text-enemy" : "text-mute"}`}>{label}</span>
      <span aria-hidden className="flex flex-1 gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= value ? `${tone} shadow-[0_0_10px_-1px_currentColor]` : "bg-white/10"}`} />)}
      </span>
      <span className="w-14 text-right text-xs text-mute"><span className="font-semibold text-ink">{value}</span>/5{value >= 5 && <span className="sr-only"> danger</span>}</span>
    </li>
  );
}

function Card({ foe }: { foe: Foe }) {
  const s = sheet(foe.champ.id);
  const [label, text, ring] = VERDICT[foe.verdict];
  const st = foe.byLaneState;
  // The same item ahead and behind says nothing about the lane: show neither.
  const states = st?.ahead && st.behind && st.ahead.secondItem === st.behind.secondItem ? []
    : (["behind", "ahead"] as const).flatMap((k) => (st?.[k] ? [[k, st[k]!] as const] : []));
  return (
    <div className="card grid gap-4 p-4 sm:grid-cols-[minmax(0,1fr)_10.5rem]">
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <Icon kind="champion" id={foe.champ.id} alt="" size={56} className="rounded-2xl ring-1 ring-white/15" />
          <div>
            <h4 className={`text-xl font-extrabold tracking-tight ${text}`}>{foe.champ.name}</h4>
            {s && <p className="cap mt-0.5 text-[10px] font-bold text-label">{s.kind}</p>}
          </div>
        </div>
        {s ? (
          <div className="mt-3 space-y-2 text-[15px] leading-snug">
            {foe.where === "jungle" && s.jungle && <p className="border-l border-gold/50 pl-3">{s.jungle}</p>}
            {s.notes.map((p) => <p key={p}>{p}</p>)}
          </div>
        ) : (
          <p className="mt-3 text-sm text-mute">No notes for {foe.champ.name} yet.</p>
        )}
        {states.map(([k, st]) => (
          <p key={k} className={`mt-3 flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm ${k === "ahead" ? "tint-ally" : "tint-enemy"}`}>
            <ItemIcon id={st.secondItem} size={28} />
            <span>
              <span className={`text-xs font-bold ${k === "ahead" ? "text-ally" : "text-enemy"}`}>If you are {k}</span>
              <span className="block">{item(st.secondItem)?.name} second <span className="text-mute">· {st.games} of {st.of} games</span></span>
            </span>
          </p>
        ))}
        {s && <ul className="mt-4 max-w-md space-y-2">{BARS.map(([k, l]) => <Bar key={k} label={l} value={s[k]} />)}</ul>}
      </div>
      <div className="grid grid-cols-2 gap-3 self-start sm:grid-cols-1">
        <div className={`rounded-2xl bg-black/30 p-3.5 ring-1 ${ring}`}>
          <p className="cap text-[10px] font-bold text-label">Your win rate</p>
          <p className={`glow-text mt-1 text-4xl font-black tracking-tight ${text}`}>{foe.winRate !== undefined ? `${Math.round(foe.winRate * 100)}%` : "–"}</p>
          <p className="mt-1.5 text-xs text-mute">
            {foe.games ? `${foe.games} games` : "No games yet"} · <span className={text}>{foe.games && foe.games < MIN_MATCHUP_GAMES ? "too few" : label}</span>
          </p>
        </div>
        {s && (
          <div className="tint-enemy rounded-2xl p-3.5">
            <p className="cap text-[10px] font-bold text-enemy">Main danger</p>
            <p className="mt-1 text-base font-bold leading-tight">{s.danger}</p>
            <p className="mt-0.5 text-xs text-mute">{s.when}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/** One tab per enemy, lane opponents first. Tabs are radio inputs: no JavaScript (see .tabs in globals.css). */
export function Matchups({ style }: { style: Playstyle }) {
  const foes = style.foes.slice(0, 5);
  const lane = foes.some((f) => f.where === "lane");
  return (
    <section className="tabs">
      <div className="flex flex-wrap items-center gap-x-3">
        <h3 className="cap text-xs font-bold text-label">Matchups</h3>
        {lane && <p className={`rounded-full bg-white/5 px-3 py-0.5 text-xs font-bold ring-1 ring-white/10 ${VERDICT[style.verdict][1]}`}>{LANE_VERDICT[style.verdict]}</p>}
      </div>
      {foes.length === 0 ? (
        <p className="pt-3 text-sm text-mute">Add the enemy champions to see how each matchup plays.</p>
      ) : (
        <>
          <div role="radiogroup" aria-label="Enemy champion" className="-mx-3 flex gap-2 overflow-x-auto p-3">
            {foes.map((f, i) => (
              <label key={f.champ.id} className="tab min-w-14 max-w-[4.5rem] flex-1 cursor-pointer">
                <input type="radio" name="foe" defaultChecked={i === 0} className="peer sr-only" />
                <span className={`flex flex-col items-center gap-1 rounded-2xl bg-white/5 px-1 pb-2 pt-1.5 text-mute ring-1 ring-white/10 transition peer-checked:bg-white/10 peer-checked:text-ink peer-checked:ring-2 peer-checked:ring-label peer-checked:shadow-[0_0_24px_-6px_var(--color-label)] peer-focus-visible:outline-2 peer-focus-visible:outline-gold-hi`}>
                  <span className="cap h-3 text-[9px] font-bold leading-3 text-label">{WHERE[f.where]}</span>
                  <Icon kind="champion" id={f.champ.id} alt="" size={36} className={`rounded-full ring-2 ${VERDICT[f.verdict][2]}`} />
                  <span className="w-full truncate text-center text-[11px] leading-tight">{f.champ.name}</span>
                </span>
              </label>
            ))}
          </div>
          <div className="panels">{foes.map((f) => <div key={f.champ.id}><Card foe={f} /></div>)}</div>
          {style.partner && <p className="card mt-3 px-4 py-3 text-[15px] leading-snug">{style.partner}</p>}
          <p className="mt-3 text-[11px] text-mute">Win rates are measured in high-elo games. Notes and 1 to 5 ratings are editorial, written from each champion&apos;s abilities.</p>
        </>
      )}
    </section>
  );
}
