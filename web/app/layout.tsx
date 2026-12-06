import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { GAMES } from "@/lib/brand";
import { COMMON, fmt } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { Mark } from "@/components/Header";
import { LangProvider } from "@/components/LangProvider";
import { LangSwitch } from "@/components/LangSwitch";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

const DESCRIPTION = {
  en: "The perfect build for every situation. Enter your Riot ID: thebuild.gg reads your live League of Legends game and builds for this exact matchup and both teams, item by item, from high-elo games.",
  fr: "Le build parfait pour chaque situation. Entre ton Riot ID : thebuild.gg lit ta partie de League of Legends en cours et construit ton build pour ce matchup et ces deux équipes, objet par objet, à partir de parties high-elo.",
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    metadataBase: new URL("https://thebuild.gg"),
    title: { default: `thebuild.gg · ${COMMON[lang].slogan}`, template: "%s · thebuild.gg" },
    description: DESCRIPTION[lang],
    openGraph: { siteName: "thebuild.gg", type: "website", images: ["/og.png"] },
    twitter: { card: "summary_large_image" },
  };
}
export const viewport: Viewport = { themeColor: "#0e1210" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const lang = await getLang();
  const t = COMMON[lang];
  return (
    <html lang={lang} className={`${inter.variable} ${jakarta.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col">
        <LangProvider lang={lang}>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-white/10 py-8 text-xs leading-relaxed text-mute">
          <div className="mx-auto mb-4 flex max-w-[1240px] flex-wrap items-center gap-x-3 gap-y-1 px-3 sm:px-6">
            <Mark className="size-5" />
            <span className="font-display text-sm font-bold text-ink">thebuild.gg</span>
            <span>{t.slogan}</span>
            <span className="text-mute/70">· {t.proof(fmt(lang).n(GAMES))}</span>
            <span className="flex items-center gap-4 sm:ml-auto">
              <Link href="/privacy" className="hover:text-ink">{t.privacy}</Link>
              <Link href="/terms" className="hover:text-ink">{t.terms}</Link>
              <LangSwitch className="[&_ul]:bottom-full [&_ul]:top-auto [&_ul]:mb-1.5" />
            </span>
          </div>
          <p className="mx-auto max-w-[1240px] px-3 sm:px-6">{t.riot}</p>
        </footer>
        </LangProvider>
      </body>
    </html>
  );
}
