"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { dict } from "@/lib/i18n";
import { useLang } from "./LangProvider";

const T = dict({ signIn: "Sign in", account: "My account" }, { fr: { signIn: "Connexion", account: "Mon compte" } });

/** The header's account entry: "Sign in", or the signed-in Riot name. The session cookie is httpOnly, so it asks /api/auth/me. */
export function AccountLink() {
  const t = T[useLang()];
  const path = usePathname();
  const [me, setMe] = useState<{ signedIn: boolean; riotId?: string } | null>(null);
  useEffect(() => {
    let on = true;
    fetch("/api/auth/me", { cache: "no-store" }).then((r) => r.json()).then((j) => on && setMe(j)).catch(() => {});
    return () => { on = false; };
  }, [path]);
  const name = me?.signedIn ? me.riotId?.split("#")[0] : undefined;
  return (
    <Link href="/account" title={name ? t.account : t.signIn} aria-label={name ? `${t.account}: ${me?.riotId}` : t.signIn}
      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold text-mute ring-1 ring-white/10 transition-colors hover:text-ink hover:ring-white/20">
      <svg aria-hidden viewBox="0 0 20 20" className={`size-4 ${name ? "text-accent" : ""}`} fill="currentColor"><path d="M10 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0H3Z" /></svg>
      <span className="hidden max-w-[8rem] truncate sm:inline">{name ?? t.signIn}</span>
    </Link>
  );
}
