"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { dict, LANGS, LANG_COOKIE } from "@/lib/i18n";
import { useLang } from "./LangProvider";

const T = dict(
  { signIn: "Sign in", account: "My account", profile: "See my profile", lang: "Language", settings: "Account settings", signOut: "Sign out" },
  { fr: { signIn: "Connexion", account: "Mon compte", profile: "Voir le profil", lang: "Langue", settings: "Paramètres du compte", signOut: "Se déconnecter" } },
);

type Me = { signedIn: boolean; riotId?: string; profile?: string };

/**
 * The header's account entry. Signed out: a "Sign in" link. Signed in: the Riot name with a chevron, opening a menu
 * (name and a link to the profile, language, account settings, sign out). The session cookie is httpOnly, so it asks
 * /api/auth/me.
 */
export function AccountLink() {
  const lang = useLang();
  const t = T[lang];
  const path = usePathname();
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const [open, setOpen] = useState(false);
  const [, start] = useTransition();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let on = true;
    fetch("/api/auth/me", { cache: "no-store" }).then((r) => r.json()).then((j) => on && setMe(j)).catch(() => {});
    setOpen(false);
    return () => { on = false; };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, [open]);

  const [name, tag] = me?.signedIn && me.riotId ? me.riotId.split("#") : [];
  if (!name) {
    return (
      <Link href="/account" title={t.signIn} aria-label={t.signIn}
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold text-mute ring-1 ring-white/10 transition-colors hover:text-ink hover:ring-white/20">
        <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="currentColor"><path d="M10 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0H3Z" /></svg>
        <span className="hidden sm:inline">{t.signIn}</span>
      </Link>
    );
  }

  const other = LANGS.find((l) => l.id !== lang)!;
  const switchLang = () => {
    document.cookie = `${LANG_COOKIE}=${other.id}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = other.id;
    setOpen(false);
    start(() => router.refresh());
  };
  const face = <span aria-hidden className="acc-face">{name.slice(0, 1).toUpperCase()}</span>;

  return (
    <div ref={box} className="relative shrink-0">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="menu" aria-label={`${t.account}: ${me?.riotId}`} className="acc-btn">
        {face}
        <span className="hidden max-w-[8rem] truncate sm:inline">{name}</span>
        <svg aria-hidden viewBox="0 0 12 12" className={`size-3 text-mute transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m3 4.5 3 3 3-3" /></svg>
      </button>
      {open && (
        <div role="menu" className="acc-menu">
          <Link href={me?.profile ?? "/account"} role="menuitem" className="acc-head">
            {face}
            <span className="min-w-0">
              <b className="block truncate">{name} <span className="font-semibold text-mute">#{tag}</span></b>
              <small>{t.profile}</small>
            </span>
          </Link>
          <div className="acc-group">
            <button type="button" role="menuitem" onClick={switchLang} className="acc-item">
              <span>{t.lang}</span><span className="acc-lang">{LANGS.find((l) => l.id === lang)!.short}<i>→ {other.short}</i></span>
            </button>
            <Link href="/account" role="menuitem" className="acc-item">{t.settings}</Link>
          </div>
          <form action="/api/auth/logout" method="post" className="acc-group">
            <button type="submit" role="menuitem" className="acc-item is-out">{t.signOut}</button>
          </form>
        </div>
      )}
    </div>
  );
}
