import Link from "next/link";
import type { ReactNode } from "react";
import type { Role } from "@/lib/recommend";
import { Icon } from "./Icon";

export const ROLE_CODE: Record<Role, string> = { TOP: "Top", JUNGLE: "Jgl", MIDDLE: "Mid", BOTTOM: "Bot", UTILITY: "Sup" };

export type Slot = {
  champ: { id: string; name: string } | null;
  role?: Role;
  riotId?: string;
  spells?: { id: string; name: string }[];
  keystone?: { id: number; name: string };
  rank?: ReactNode;
  me?: boolean;
  /** Makes the whole column a link (manual comp: remove / add). */
  href?: string;
  hrefLabel?: string;
};

function Column({ s, side, i }: { s: Slot; side: "ally" | "enemy"; i: number }) {
  const bar = side === "ally" ? "bg-ally" : "bg-enemy";
  const body = (
    <div
      className={`lock relative flex h-[112px] flex-col overflow-hidden bg-panel sm:h-[220px] lg:h-[300px] ${s.me ? "ring-2 ring-inset ring-gold" : ""}`}
      style={{ "--i": i } as React.CSSProperties}
    >
      <div className={`absolute inset-x-0 top-0 z-10 h-[3px] ${s.me ? "bg-gold" : bar}`} />
      {s.champ ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/dd/loading/${s.champ.id}.webp`}
          alt=""
          width={240}
          height={436}
          className="absolute inset-0 h-full w-full object-cover object-top"
          fetchPriority={s.me ? "high" : "auto"}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-mute">
          <span className="cap text-xs sm:text-sm">{s.hrefLabel ?? "Empty"}</span>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-deep via-deep/80 to-transparent" />
      <div className="relative z-10 flex items-start justify-between p-1.5 sm:p-2">
        {s.role && <span className="cap bg-deep/80 px-1 text-[10px] font-bold text-ink sm:text-xs">{ROLE_CODE[s.role]}</span>}
        {s.me && <span className="cap bg-gold px-1 text-[10px] font-bold text-night sm:text-xs">You</span>}
      </div>
      {s.champ && (
        <div className="relative z-10 mt-auto space-y-0.5 p-1 sm:p-2.5">
          <p className="cap line-clamp-2 text-[10px] font-bold leading-tight tracking-[0.01em] [overflow-wrap:normal] sm:text-sm sm:tracking-[0.08em] lg:text-base xl:text-lg">{s.champ.name}</p>
          {s.riotId !== undefined && <p className="hidden truncate text-xs text-mute sm:block">{s.riotId}</p>}
          {s.riotId !== undefined && <div className="hidden min-h-8 text-xs leading-4 text-ink/90 sm:block">{s.rank}</div>}
          {(s.spells || s.keystone) && (
            <div className="hidden gap-1 pt-1 sm:flex">
              {s.spells?.map((sp) => <Icon key={sp.id} kind="spell" id={sp.id} alt={sp.name} size={18} />)}
              {s.keystone && <Icon kind="rune" id={s.keystone.id} alt={s.keystone.name} size={18} className="rounded-full bg-deep" />}
            </div>
          )}
        </div>
      )}
    </div>
  );
  return s.href ? (
    <Link href={s.href} scroll={false} aria-label={s.hrefLabel} className="block min-w-0 flex-1 hover:brightness-110">
      {body}
    </Link>
  ) : (
    <div className="min-w-0 flex-1">{body}</div>
  );
}

/** Broadcast pick-and-ban layout. Desktop: allies | seam | enemies mirrored so lane faces lane. Phone: two rows, lanes stacked. */
export function Draft({ allies, enemies, allyLabel = "Your team", enemyLabel = "Opponents" }: { allies: Slot[]; enemies: Slot[]; allyLabel?: string; enemyLabel?: string }) {
  return (
    <section aria-label="Teams" className="px-2 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1.5 md:flex-row md:items-stretch md:gap-0">
        <div className="md:flex-1">
          <h2 className="cap mb-1.5 text-xs font-bold text-ally sm:text-sm">{allyLabel}</h2>
          <ul className="flex gap-1">
            {allies.map((s, i) => (
              <li key={i} className="contents"><Column s={s} side="ally" i={2 * (allies.length - 1 - i)} /></li>
            ))}
          </ul>
        </div>
        <div aria-hidden className="flex items-center justify-center md:w-12 md:flex-col md:pt-6">
          <span className="h-px flex-1 bg-gold/40 md:h-auto md:w-px" />
          <span className="cap px-2 py-1 text-sm font-bold text-gold">vs</span>
          <span className="h-px flex-1 bg-gold/40 md:h-auto md:w-px" />
        </div>
        <div className="md:flex-1">
          <h2 className="cap mb-1.5 text-xs font-bold text-enemy sm:text-sm md:text-right">{enemyLabel}</h2>
          <ul className="flex gap-1 md:flex-row-reverse">
            {enemies.map((s, i) => (
              <li key={i} className="contents"><Column s={s} side="enemy" i={2 * (enemies.length - 1 - i) + 1} /></li>
            ))}
          </ul>
        </div>
      </div>
      {/* Phones: columns are too narrow for player details, so list them under the draft. */}
      {[...allies, ...enemies].some((s) => s.riotId !== undefined) && (
        <details className="group mt-3 sm:hidden">
          <summary className="cap flex cursor-pointer list-none items-center justify-between bg-night px-3 py-2 text-xs font-bold text-mute ring-1 ring-line">Players, ranks and spells <span aria-hidden className="transition-transform group-open:rotate-180">▾</span></summary>
          <div className="mt-2 grid gap-3">
          {([[allies, "border-ally"], [enemies, "border-enemy"]] as const).map(([team, c]) => (
            <ul key={c} className={`divide-y divide-line border-t-2 bg-night ${c}`}>
              {team.map((s, i) => (
                <li key={i} className={`flex items-center gap-2 px-2 py-1.5 text-xs ${s.me ? "bg-gold/10" : ""}`}>
                  <span className="cap w-7 shrink-0 font-bold text-mute">{s.role ? ROLE_CODE[s.role] : ""}</span>
                  <span className="min-w-0 flex-1 truncate">
                    <span className={s.me ? "font-semibold text-gold" : "text-ink"}>{s.riotId}</span>
                  </span>
                  <span className="shrink-0 text-ink/90">{s.rank}</span>
                  <span className="flex shrink-0 gap-0.5">
                    {s.spells?.map((sp) => <Icon key={sp.id} kind="spell" id={sp.id} alt={sp.name} size={16} />)}
                    {s.keystone && <Icon kind="rune" id={s.keystone.id} alt={s.keystone.name} size={16} className="rounded-full" />}
                  </span>
                </li>
              ))}
            </ul>
          ))}
          </div>
        </details>
      )}
    </section>
  );
}
