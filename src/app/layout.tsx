import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { GclidProvider } from "@/components/gclid-provider";
import { SiteHeader } from "@/components/site-header";
import { AppFooter } from "@/components/app-footer";
import { ComplianceBar } from "@/components/compliance-bar";
import { site } from "@/lib/site";

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — UK casino scoreboard & player briefings`,
    template: `%s | ${site.name}`,
  },
  description:
    "UK Casino Ranks 7 compares UK-licensed online casinos with editorial scoreboards, practical guides and market briefings for British players.",
  keywords: [
    "UK casino rankings",
    "online casino UK",
    "casino reviews",
    "UKGC licensed",
    "gambling guides",
    "ukcasinoranks7",
  ],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    url: site.url,
    title: `${site.name} — UK casino scoreboard`,
    description:
      "Independent scoreboards, guides and briefings about UK-licensed online casinos.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      className={`${dmSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <GclidProvider>
          <ComplianceBar />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <AppFooter />
        </GclidProvider>
      </body>
    </html>
  );
}
