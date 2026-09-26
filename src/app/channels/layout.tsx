import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "25,000+ Live Channels & VOD Lineup 2026 | VIPSATV™ Official",
  description:
    "Browse the complete VIPSATV channel lineup: USA, UK, Canada, Europe, Arabic, Latino, live sports in 4K 60FPS, premium cinema packages, news & kids networks.",
  alternates: {
    canonical: "/channels",
  },
  openGraph: {
    title: "25,000+ Live Channels & VOD Lineup 2026 | VIPSATV™ Official",
    description:
      "Browse the complete VIPSATV channel lineup: USA, UK, Canada, Europe, Arabic, Latino, live sports in 4K 60FPS, premium cinema packages, news & kids networks.",
    url: "https://www.vipsatv.pro/channels",
    siteName: "VIPSATV",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
