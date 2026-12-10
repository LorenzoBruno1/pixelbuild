import Link from "next/link";
import { TbMark } from "@/components/LogoMarks";

const NAV = [["/tier-list", "Tier list"], ["/build", "Champions"], ["/item", "Objets"], ["/patch", "Patch"]] as const;

/** The top bar of a mock-up: brand left, the four destinations right. Each mock-up colours it through its own class. */
export function Top({ v }: { v: "a" | "b" | "c" }) {
  return (
    <header className="mq-top">
      <Link href={`/maquette/${v}`} className="mq-brand" aria-label="thebuild.gg">
        <TbMark id={`mq-mark-${v}`} className="mq-mark" />
        <span>thebuild<i>.gg</i></span>
      </Link>
      <nav className="mq-nav" aria-label="Navigation">
        {NAV.map(([href, label]) => <Link key={label} href={href}>{label}</Link>)}
      </nav>
    </header>
  );
}

/** Arrow for a buff, a nerf or an adjustment: drawn, one stroke weight. */
export function Trend({ kind }: { kind: "buff" | "nerf" | "adjust" }) {
  return (
    <svg className={`mq-trend is-${kind}`} viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {kind === "buff" ? <path d="M3 10l5-5 5 5" /> : kind === "nerf" ? <path d="M3 6l5 5 5-5" /> : <path d="M3 8h10" />}
    </svg>
  );
}

export const face = (id: string) => `/dd/champion/${id}.webp`;
