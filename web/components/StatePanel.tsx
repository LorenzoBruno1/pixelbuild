import type { ReactNode } from "react";

/** Full-width message for empty and error states: what happened, then how to recover. */
export function StatePanel({ title, children, tone = "neutral" }: { title: string; children: ReactNode; tone?: "neutral" | "error" }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <div className={`h-[3px] w-16 ${tone === "error" ? "bg-enemy" : "bg-gold"}`} />
      <h1 className="cap mt-4 text-3xl font-bold leading-none sm:text-5xl">{title}</h1>
      <div className="mt-4 space-y-5 text-[17px] text-mute">{children}</div>
    </div>
  );
}

export function ButtonLink({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  return (
    <a href={href} className={`cap inline-flex h-11 items-center px-5 text-base font-bold ${primary ? "bg-gold text-night hover:bg-gold-hi" : "text-ink ring-1 ring-line hover:ring-mute"}`}>
      {children}
    </a>
  );
}
