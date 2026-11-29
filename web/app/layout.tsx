import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { PROOF, SLOGAN } from "@/lib/brand";
import { Mark } from "@/components/Header";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://pixelbuild.gg"),
  title: { default: `pixelbuild.gg · ${SLOGAN}`, template: "%s · pixelbuild.gg" },
  description:
    "The perfect build for every situation. Enter your Riot ID: pixelbuild.gg reads your live League of Legends game and builds for this exact matchup and both teams, item by item, from high-elo games.",
  openGraph: { siteName: "pixelbuild.gg", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#111219" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col">
        <div className="flex-1">{children}</div>
        <footer className="border-t border-white/10 py-8 text-xs leading-relaxed text-mute">
          <p className="mx-auto mb-4 flex max-w-[1240px] flex-wrap items-center gap-x-3 gap-y-1 px-3 sm:px-6">
            <Mark className="size-5" />
            <span className="font-display text-sm font-bold text-ink">pixelbuild.gg</span>
            <span>{SLOGAN}</span>
            <span className="text-mute/70">· {PROOF}</span>
            <span className="flex gap-4 sm:ml-auto">
              <Link href="/privacy" className="hover:text-ink">Privacy</Link>
              <Link href="/terms" className="hover:text-ink">Terms</Link>
            </span>
          </p>
          <p className="mx-auto max-w-[1240px] px-3 sm:px-6">
            pixelbuild.gg isn&apos;t endorsed by Riot Games and doesn&apos;t reflect the views or opinions of Riot Games or
            anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated
            properties are trademarks or registered trademarks of Riot Games, Inc.
          </p>
        </footer>
      </body>
    </html>
  );
}
