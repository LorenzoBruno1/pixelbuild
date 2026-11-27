import type { Metadata, Viewport } from "next";
import { Barlow, Saira_Condensed } from "next/font/google";
import "./globals.css";

const saira = Saira_Condensed({ variable: "--font-saira", subsets: ["latin"], weight: ["600", "700"] });
const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://pixelbuild.gg"),
  title: { default: "pixelbuild.gg · The build for the game you're about to play", template: "%s · pixelbuild.gg" },
  description:
    "Type your Riot ID during the loading screen: see both teams and the League of Legends build that fits this exact enemy comp, with win rates and a one-line reason for every pick.",
  openGraph: { siteName: "pixelbuild.gg", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#070b16" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${saira.variable} ${barlow.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col">
        <div className="flex-1">{children}</div>
        <footer className="border-t border-line px-5 py-8 text-xs leading-relaxed text-mute sm:px-8">
          <p className="max-w-3xl">
            pixelbuild.gg isn&apos;t endorsed by Riot Games and doesn&apos;t reflect the views or opinions of Riot Games or
            anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated
            properties are trademarks or registered trademarks of Riot Games, Inc.
          </p>
        </footer>
      </body>
    </html>
  );
}
