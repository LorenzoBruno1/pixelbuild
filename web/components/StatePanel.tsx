import type { ReactNode } from "react";

/** Full-width message for empty and error states: what happened, then how to recover. */
export function StatePanel({ title, children, tone = "neutral" }: { title: string; children: ReactNode; tone?: "neutral" | "error" }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <div className={`h-1 w-16 rounded-full ${tone === "error" ? "bg-enemy" : "bg-gold"}`} />
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      <div className="mt-4 space-y-5 text-[17px] text-mute">{children}</div>
    </div>
  );
}

export function ButtonLink({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  return (
    <a href={href} className={`inline-flex h-11 items-center rounded-lg px-5 text-base font-bold ${primary ? "bg-gold text-night hover:bg-gold-hi" : "text-ink ring-1 ring-line hover:ring-mute"}`}>
      {children}
    </a>
  );
}
