import type { Metadata } from "next";
import PricingPageContent from "@/components/pricing/PricingPageContent";

export const metadata: Metadata = {
  title: "IPTV Subscription Plans & Pricing 2026 | VIPSATV™ Official",
  description:
    "Compare flexible VIPSATV subscription plans from $11.66/month. Stream 25,000+ live 4K channels, 120,000+ VODs, live sports & PPV with anti-freeze servers & 24/7 VIP support.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "IPTV Subscription Plans & Pricing 2026 | VIPSATV™ Official",
    description:
      "Compare flexible VIPSATV subscription plans from $11.66/month. Stream 25,000+ live 4K channels, 120,000+ VODs, live sports & PPV with anti-freeze servers & 24/7 VIP support.",
    url: "https://www.vipsatv.pro/pricing",
    siteName: "VIPSATV",
  },
};

export default function PricingPage() {
  return (
    <main className="flex-grow pt-4">
      <PricingPageContent />
    </main>
  );
}
