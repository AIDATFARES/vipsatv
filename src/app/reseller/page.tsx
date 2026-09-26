import type { Metadata } from "next";
import ResellerPageContent from "@/components/reseller/ResellerPageContent";

export const metadata: Metadata = {
  title: "IPTV Reseller Panel & Program 2026 | VIPSATV™ Official",
  description:
    "Start your own IPTV business with VIPSATV. Industry-leading Xtream Codes management panel, credits that never expire, sub-reseller creation & 24/7 technical support.",
  alternates: {
    canonical: "/reseller",
  },
  openGraph: {
    title: "IPTV Reseller Panel & Program 2026 | VIPSATV™ Official",
    description:
      "Start your own IPTV business with VIPSATV. Industry-leading Xtream Codes management panel, credits that never expire, sub-reseller creation & 24/7 technical support.",
    url: "https://www.vipsatv.pro/reseller",
    siteName: "VIPSATV",
  },
};

export default function ResellerPage() {
  return (
    <main className="flex-grow pt-4">
      <ResellerPageContent />
    </main>
  );
}
