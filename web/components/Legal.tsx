import type { ReactNode } from "react";
import { Header } from "./Header";
import { CONTACT, LEGAL_UPDATED } from "@/lib/brand";

/** Shared frame of the privacy policy and the terms: plain text, readable line length. */
export function Legal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
        <h1 className="font-display text-4xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-mute">Last updated: {LEGAL_UPDATED}</p>
        <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-ink/85 [&_a]:text-label [&_a]:underline [&_h2]:mt-9 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
          {children}
          <h2>Contact</h2>
          <p>Questions or requests: <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
        </div>
      </main>
    </>
  );
}
