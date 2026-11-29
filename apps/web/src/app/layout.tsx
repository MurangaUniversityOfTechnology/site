import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Nav } from "@/components/Nav";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileNav } from "@/components/MobileNav";
import { AnnouncementCard } from "@/components/AnnouncementCard";
import { HalloweenDecor } from "@/components/HalloweenDecor";
import { SEASON_SCRIPT } from "@/lib/season";
import { ConfirmProvider } from "@/components/ConfirmDialog";
import { MeProvider } from "@/lib/useMe";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  // Without this, every relative image URL in per-page metadata (link
  // previews on courses, events, etc.) silently resolves against
  // localhost:3000 in production instead of the real domain.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mutlabs.tech"),
  title: {
    default: "MUT Tech Community",
    template: "%s · MUT Tech Community",
  },
  description:
    "A community of students at Murang'a University of Technology building real things with technology — in public, together, every week.",
  openGraph: {
    title: "MUT Tech Community",
    description:
      "A community of students at Murang'a University of Technology building real things with technology — in public, together, every week.",
    siteName: "MUT Tech Community",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MUT Tech Community",
    description: "Build. Learn. Ship. — a community of student builders at MUT.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
      // The season script sets data-season before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SEASON_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <MeProvider>
          <ConfirmProvider>
            <Nav />
            {children}
            <SiteFooter />
            <MobileNav />
            <AnnouncementCard />
            <HalloweenDecor />
          </ConfirmProvider>
        </MeProvider>
      </body>
    </html>
  );
}
