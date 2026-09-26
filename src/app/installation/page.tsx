import Link from "next/link";
import DeviceSetupGuide from "@/components/installation/DeviceSetupGuide";
import { Clock3, Download, Headphones, Link2, Monitor, PlayCircle, Sparkles } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IPTV Installation & Setup Tutorials 2026 | VIPSATV™ Official",
  description:
    "Step-by-step setup guides to install VIPSATV on Amazon Firestick, Smart TVs (Samsung/LG), Android Box, Apple TV, iOS, Windows, and MAG devices in 5 minutes.",
  alternates: {
    canonical: "/installation",
  },
  openGraph: {
    title: "IPTV Installation & Setup Tutorials 2026 | VIPSATV™ Official",
    description:
      "Step-by-step setup guides to install VIPSATV on Amazon Firestick, Smart TVs (Samsung/LG), Android Box, Apple TV, iOS, Windows, and MAG devices in 5 minutes.",
    url: "https://www.vipsatv.pro/installation",
    siteName: "VIPSATV",
  },
};

export default function Installation() {
  return (
    <main className="min-h-screen bg-[#07080D] text-[#F8FAFC] pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      {/* Page Header */}
      <header className="mx-auto mb-16 max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FFB800]/30 bg-[#FFB800]/10 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFB800]">
            Device Configuration
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight uppercase">
          <span className="text-white block sm:inline">VIPSATV </span>
          <span className="text-gradient-hero block sm:inline">Setup Guides</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-[#94A3B8] leading-relaxed">
          Comprehensive step-by-step instructions to configure VIPSATV on all your favorite streaming devices. Once configured, browse our <Link href="/channels" className="text-white/90 hover:text-[#FFB800] underline decoration-[#FFB800]/40 underline-offset-2 transition-colors">full channel lineup</Link> or manage your <Link href="/pricing" className="text-white/90 hover:text-[#FFB800] underline decoration-[#FFB800]/40 underline-offset-2 transition-colors">subscription plans</Link>.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs sm:text-sm font-semibold text-[#94A3B8]">
          <span className="inline-flex items-center gap-2">
            <Monitor className="h-4 w-4 text-[#FFB800]" /> All Major Platforms
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock3 className="h-4 w-4 text-[#FBBF24]" /> 5-Minute Fast Setup
          </span>
          <span className="inline-flex items-center gap-2">
            <Headphones className="h-4 w-4 text-[#10B981]" /> 24/7 VIP Support
          </span>
        </div>
      </header>

      {/* 3 Quick Start Steps */}
      <section className="max-w-6xl mx-auto mb-20">
        <div className="grid gap-6 md:grid-cols-3">
          <QuickStartCard icon={Download} step="1" title="Download App" accent="#FFB800">
            Install your preferred IPTV player (TiviMate, IPTV Smarters, IBO Player) from your device&apos;s app store. Review our{" "}
            <Link href="/how-it-works" className="text-white/90 underline hover:text-[#FFB800]">
              activation steps
            </Link>.
          </QuickStartCard>
          <QuickStartCard icon={Link2} step="2" title="Enter Credentials" accent="#FBBF24">
            Input the VIPSATV M3U playlist URL or Xtream Codes login details provided in your activation message. Need credentials? Select a{" "}
            <Link href="/pricing" className="text-white/90 underline hover:text-[#FBBF24]">
              subscription plan
            </Link>.
          </QuickStartCard>
          <QuickStartCard icon={PlayCircle} step="3" title="Start Streaming" accent="#A855F7">
            Enjoy immediate access to{" "}
            <Link href="/channels" className="text-white/90 underline hover:text-[#A855F7]">
              live channels
            </Link>, cinema releases, and sports broadcasts with seamless playback.
          </QuickStartCard>
        </div>
      </section>

      {/* Interactive Device Selector & Instructions */}
      <DeviceSetupGuide />

      {/* Support Reassurance Card */}
      <section className="mx-auto max-w-2xl text-center mt-20 p-8 rounded-3xl glass-card border-[#FFB800]/30">
        <h2 className="text-2xl font-black text-white uppercase tracking-wide">
          Need Assistance With <Link href="/contact" className="text-white hover:text-[#FFB800] underline decoration-[#FFB800]/50 underline-offset-4 transition-colors">VIPSATV Setup</Link>?
        </h2>
        <p className="mt-3 text-sm text-[#94A3B8]">
          Our technical support team is available 24/7 on WhatsApp to guide you through playlist configuration. You can also review our{" "}
          <Link href="/faq" className="text-white/90 underline hover:text-[#FFB800]">
            frequently asked questions
          </Link>.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/contact"
            className="btn-primary-gold px-8 py-3.5 text-xs font-black uppercase tracking-wider"
          >
            Contact Support Team
          </Link>
        </div>
      </section>
    </main>
  );
}

function QuickStartCard({
  children,
  icon: Icon,
  step,
  title,
  accent,
}: {
  children: React.ReactNode;
  icon: typeof Download;
  step: string;
  title: string;
  accent: string;
}) {
  return (
    <div className="glass-card rounded-3xl p-8 flex flex-col gap-4 hover:border-[#FFB800]/50 transition-all duration-300 group">
      <div className="flex items-center justify-between">
        <div 
          className="w-12 h-12 rounded-2xl bg-[#0D0F18] border border-white/[0.08] flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner"
        >
          <Icon className="w-6 h-6" style={{ color: accent }} strokeWidth={1.75} />
        </div>
        <span 
          className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-black text-[#07080D]"
          style={{ background: accent }}
        >
          {step}
        </span>
      </div>

      <h3 className="text-white font-black text-lg tracking-wide uppercase mt-2">
        <Link href="/installation" className="hover:text-[#FFB800] transition-colors">
          {title}
        </Link>
      </h3>
      <p className="text-[#94A3B8] text-sm leading-relaxed">{children}</p>
    </div>
  );
}
