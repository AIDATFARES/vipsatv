import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import Navbar from "@/components/layout/Navbar";
import BrandLogo from "@/components/ui/BrandLogo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vipsatv.pro"),
  title: {
    default: "VIPSATV™ | Premium IPTV Subscription Provider · 4K Live TV & Sports",
    template: "%s | VIPSATV™",
  },
  description:
    "Stream 25,000+ live 4K channels, PPV sports events & 120,000+ movies with VIPSATV. Anti-freeze server technology, 99.9% uptime, instant setup & 24h VIP trial.",
  keywords: [
    "VIPSATV",
    "IPTV subscription",
    "best IPTV provider 2026",
    "premium IPTV",
    "4K IPTV streams",
    "live sports IPTV",
    "anti-freeze IPTV",
    "buy IPTV",
    "Firestick IPTV",
    "Indian IPTV",
    "Hindi IPTV channels",
  ],
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  alternates: {
    canonical: "https://www.vipsatv.pro/iptv-subscription",
  },
  openGraph: {
    title: "VIPSATV™ | Premium IPTV Subscription Provider · 4K Live TV & Sports",
    description:
      "Stream 25,000+ live 4K channels, PPV sports events & 120,000+ movies with VIPSATV. Anti-freeze server technology, 99.9% uptime, instant setup & 24h VIP trial.",
    url: "https://www.vipsatv.pro/iptv-subscription",
    siteName: "VIPSATV",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "VIPSATV™ | Premium IPTV Subscription Provider · 4K Live TV & Sports",
    description:
      "Stream 25,000+ live 4K channels, PPV sports events & 120,000+ movies with VIPSATV. Anti-freeze server technology, 99.9% uptime, instant setup & 24h VIP trial.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="bg-[#07080D] text-[#F8FAFC] font-sans min-h-screen flex flex-col antialiased bg-grid-pattern selection:bg-[#FFB800] selection:text-[#07080D]">
        {/* Sticky Fixed Header */}
        <Navbar />

        {/* Page Content */}
        <div className="flex-grow flex flex-col">{children}</div>

        {/* Modern VIPSATV Footer */}
        <footer className="w-full mt-auto border-t border-white/[0.08] bg-[#0A0D18] relative overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[250px] glow-gold blur-[140px] pointer-events-none opacity-20" />
          <div className="absolute top-0 right-1/4 w-[400px] h-[200px] glow-purple blur-[140px] pointer-events-none opacity-15" />

          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
              
              {/* Brand Column */}
              <div className="lg:col-span-2 space-y-4">
                <Link href="/iptv-subscription" className="inline-block">
                  <BrandLogo />
                </Link>
                <p className="text-sm text-[#94A3B8] leading-relaxed max-w-sm">
                  VIPSATV delivers next-generation high-definition IPTV streaming with ultra-fast anti-freeze server technology, broad multi-device support, and instant 24/7 activation.
                </p>
                <div className="flex items-center gap-2 pt-2 text-xs font-semibold text-[#FFB800]">
                  <span className="w-2 h-2 rounded-full bg-[#FFB800] animate-pulse shadow-[0_0_8px_#FFB800]" />
                  <span>Network Systems Online · 99.9% Uptime Monitored</span>
                </div>
              </div>

              {/* Quick Links Column */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-[0.18em] text-white mb-4 border-b border-white/[0.08] pb-2 inline-block">
                  Quick Links
                </h4>
                <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                  <li><Link href="/iptv-subscription" className="hover:text-[#FFB800] transition-colors">Home</Link></li>
                  <li><Link href="/pricing" className="hover:text-[#FFB800] transition-colors">IPTV Subscription</Link></li>
                  <li><Link href="/iptv-subscription#pricing" className="hover:text-[#FFB800] transition-colors">Pricing</Link></li>
                  <li><Link href="/channels" className="hover:text-[#FFB800] transition-colors">Channel List</Link></li>
                  <li><Link href="/installation" className="hover:text-[#FFB800] transition-colors">Tutorials</Link></li>
                  <li><Link href="/contact" className="hover:text-[#FFB800] transition-colors">Contact</Link></li>
                </ul>
              </div>

              {/* Support Column */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-[0.18em] text-white mb-4 border-b border-white/[0.08] pb-2 inline-block">
                  Support
                </h4>
                <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                  <li><Link href="/faq" className="hover:text-[#FFB800] transition-colors">FAQ</Link></li>
                  <li><Link href="/contact" className="hover:text-[#FFB800] transition-colors">Contact Support</Link></li>
                  <li><Link href="/installation" className="hover:text-[#FFB800] transition-colors">Setup Guides</Link></li>
                  <li><Link href="/reseller" className="hover:text-[#FFB800] transition-colors">Reseller Panel</Link></li>
                  <li><Link href="/how-it-works" className="hover:text-[#FFB800] transition-colors">How It Works</Link></li>
                </ul>
              </div>

              {/* Legal Column */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-[0.18em] text-white mb-4 border-b border-white/[0.08] pb-2 inline-block">
                  Legal
                </h4>
                <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                  <li><Link href="/privacy-policy" className="hover:text-[#FFB800] transition-colors">Privacy Policy</Link></li>
                  <li><Link href="/refund-policy" className="hover:text-[#FFB800] transition-colors">Refund Policy</Link></li>
                  <li><Link href="/dmca" className="hover:text-[#FFB800] transition-colors">DMCA Disclaimer</Link></li>
                </ul>
              </div>

            </div>

            {/* Bottom Row */}
            <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
              <p>© {new Date().getFullYear()} VIPSATV. Next-Gen 4K Streaming. All rights reserved.</p>
              <div className="flex items-center gap-4">
                <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
                <span>•</span>
                <Link href="/refund-policy" className="hover:text-white transition-colors">Refunds</Link>
                <span>•</span>
                <Link href="/dmca" className="hover:text-white transition-colors">DMCA</Link>
              </div>
            </div>
          </div>
        </footer>

        {/* Global Floating WhatsApp Support Widget */}
        <WhatsAppButton />
      </body>
    </html>
  );
}
