import type { ReactNode } from "react";

/** Hover / focus card around an icon. CSS only: works with mouse, keyboard (Tab) and touch. */
export function Tip({ title, aside, children, card }: { title: string; aside?: string; children: ReactNode; card?: ReactNode }) {
  return (
    <span tabIndex={0} className="group/tip relative inline-flex shrink-0 cursor-help">
      {children}
      <span role="tooltip" className="pointer-events-none invisible absolute left-0 top-full z-50 mt-2 block w-72 max-w-[80vw] bg-panel p-3 text-left font-sans text-sm font-normal normal-case leading-snug tracking-normal text-ink opacity-0 shadow-[0_12px_32px_rgb(0_0_0/0.6)] ring-1 ring-gold/50 transition-opacity duration-100 group-hover/tip:visible group-hover/tip:opacity-100 group-focus/tip:visible group-focus/tip:opacity-100">
        <span className="flex items-baseline justify-between gap-3">
          <span className="cap text-base font-bold">{title}</span>
          {aside && <span className="whitespace-nowrap font-semibold text-gold">{aside}</span>}
        </span>
        {card}
      </span>
    </span>
  );
}
