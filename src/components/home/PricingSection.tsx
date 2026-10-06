"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Sparkles, Tv, Zap } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  durationLabel: string;
  months: number;
  basePrice: number;
  popular?: boolean;
  bestValue?: boolean;
  discountBadge?: string;
}

const plans: Plan[] = [
  {
    id: "1-month",
    name: "1 MONTH",
    durationLabel: "1 Month Access",
    months: 1,
    basePrice: 14.99,
  },
  {
    id: "3-months",
    name: "3 MONTHS",
    durationLabel: "3 Months Access",
    months: 3,
    basePrice: 35.00,
    discountBadge: "SAVE 22%",
  },
  {
    id: "6-months",
    name: "6 MONTHS",
    durationLabel: "6 Months Access",
    months: 6,
    basePrice: 49.99,
    discountBadge: "SAVE 44%",
  },
  {
    id: "1-year",
    name: "1 YEAR",
    durationLabel: "12 Months Access",
    months: 12,
    basePrice: 69.99,
    popular: true,
    discountBadge: "MOST POPULAR",
  },
  {
    id: "2-years",
    name: "2 YEARS",
    durationLabel: "24 Months Access",
    months: 24,
    basePrice: 119.99,
    bestValue: true,
    discountBadge: "BEST VALUE",
  },
];

const planFeatures = [
  "25,000+ Live channels worldwide",
  "120,000+ Movies & Series on demand",
  "Crystal-clear 4K, FHD & HD streams",
  "Electronic Program Guide (EPG)",
  "Multi-device & cross-platform support",
  "Daily automated playlist updates",
  "24/7 dedicated VIP customer support",
  "Next-gen anti-freeze server cluster",
];

export default function PricingSection() {
  const [devices, setDevices] = useState<number>(1);

  const calculateTotalPrice = (plan: Plan) => {
    return (plan.basePrice * devices).toFixed(2);
  };

  const calculateMonthlyRate = (plan: Plan) => {
    return ((plan.basePrice * devices) / plan.months).toFixed(2);
  };

  const handleSubscribe = (plan: Plan) => {
    const message = encodeURIComponent(
      `Hello! I would like to subscribe to the VIPSATV ${plan.name} plan for ${devices} device connection${devices > 1 ? "s" : ""} ($${calculateTotalPrice(plan)}).`
    );
    window.open(`https://wa.me/213552069874?text=${message}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="pricing" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] glow-gold blur-[160px] pointer-events-none rounded-full opacity-25" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FFB800]/30 bg-[#FFB800]/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFB800]">
              VIPSATV Transparent Pricing
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            Choose Your <span className="text-gradient-hero">VIPSATV</span> <Link href="/pricing" className="text-white hover:text-[#FFB800] underline decoration-[#FFB800]/50 underline-offset-4 transition-colors">IPTV Subscription Plan</Link>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg">
            Explore VIPSATV plans and choose the option that fits your streaming needs. Browse our <Link href="/channels" className="text-white/90 hover:text-[#FFB800] underline decoration-[#FFB800]/40 underline-offset-2 transition-colors">channel directory</Link> or learn <Link href="/how-it-works" className="text-white/90 hover:text-[#FFB800] underline decoration-[#FFB800]/40 underline-offset-2 transition-colors">how it works</Link>.
          </p>
        </div>

        {/* Device Switcher Toggle */}
        <div className="flex flex-col items-center justify-center mb-16">
          <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-widest text-[#94A3B8]">
            <Tv className="w-4 h-4 text-[#FFB800]" />
            <span>Select Active Connections</span>
          </div>

          <div className="inline-flex p-1.5 rounded-full border border-white/[0.08] bg-[#0D0F18]/90 backdrop-blur-md">
            {[1, 2, 3].map((num) => {
              const active = devices === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setDevices(num)}
                  className={`px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-extrabold tracking-wider transition-all duration-300 uppercase ${
                    active
                      ? "bg-gradient-to-r from-[#FFB800] to-[#D97706] text-[#07080D] shadow-[0_0_20px_rgba(255,184,0,0.45)]"
                      : "text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {num} Device{num > 1 ? "s" : ""}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5-Card Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-6 items-stretch">
          {plans.map((plan) => {
            const isFeatured = plan.popular;
            const isValue = plan.bestValue;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-3xl p-6 sm:p-7 transition-all duration-300 ${
                  isFeatured
                    ? "glass-card-featured border-[#FFB800] md:-translate-y-2 shadow-[0_0_35px_rgba(255,184,0,0.25)]"
                    : isValue
                    ? "glass-card border-[#A855F7]/50 shadow-[0_0_25px_rgba(168,85,247,0.2)]"
                    : "glass-card"
                }`}
              >
                {/* Badge if available */}
                {plan.discountBadge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-white shadow-md ${
                        isFeatured
                          ? "bg-gradient-to-r from-[#FFB800] to-[#D97706] text-[#07080D] font-black"
                          : isValue
                          ? "bg-gradient-to-r from-[#7C3AED] to-[#A855F7]"
                          : "bg-white/10 border border-white/20"
                      }`}
                    >
                      {plan.discountBadge}
                    </span>
                  </div>
                )}

                {/* Plan Title & Duration */}
                <div className="text-center pt-2 pb-5 border-b border-white/[0.08]">
                  <h3 className="text-lg font-black text-white tracking-wide uppercase mb-1">
                    <Link href="/pricing" className="hover:text-[#FFB800] transition-colors">
                      {plan.name}
                    </Link>
                  </h3>
                  <span className="text-xs font-semibold text-[#94A3B8]">
                    {devices} Connection{devices > 1 ? "s" : ""}
                  </span>

                  {/* Price Display */}
                  <div className="mt-4 flex items-baseline justify-center gap-1">
                    <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                      ${calculateTotalPrice(plan)}
                    </span>
                  </div>

                  {/* Monthly rate pill */}
                  <div className="mt-2.5 inline-block">
                    <span className="text-[11px] font-bold text-[#FFB800] bg-[#FFB800]/10 border border-[#FFB800]/25 px-3 py-1 rounded-full">
                      ${calculateMonthlyRate(plan)} / month
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="py-6 space-y-3 flex-grow text-left">
                  {planFeatures.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-white/85">
                      <Check className="w-4 h-4 shrink-0 text-[#FFB800] mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <div className="pt-4 mt-auto">
                  <button
                    type="button"
                    onClick={() => handleSubscribe(plan)}
                    className={`w-full py-3.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 shadow-md ${
                      isFeatured
                        ? "btn-primary-gold hover:scale-105"
                        : isValue
                        ? "btn-secondary-purple hover:scale-105"
                        : "btn-outline-glass hover:border-[#FFB800]/50 hover:bg-[#FFB800]/10 text-white"
                    }`}
                  >
                    Subscribe Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Free 24H Trial Banner */}
        <div className="mt-16 max-w-3xl mx-auto rounded-2xl glass-card p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-l-4 border-l-[#FFB800]">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-[#FFB800]/10 border border-[#FFB800]/30 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6 text-[#FFB800]" />
            </div>
            <div>
              <h4 className="text-lg font-black text-white uppercase tracking-wide">
                Want to test before subscribing?
              </h4>
              <p className="text-xs sm:text-sm text-[#94A3B8]">
                Request a 24-hour test line to verify stream stability on your favorite device with our easy <Link href="/installation" className="text-white/90 hover:text-[#FFB800] underline decoration-[#FFB800]/40 underline-offset-2 transition-colors">setup guide</Link>, or browse our <Link href="/faq" className="text-white/90 hover:text-[#FFB800] underline decoration-[#FFB800]/40 underline-offset-2 transition-colors">frequently asked questions</Link>.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/213552069874?text=Hello,%20I%20would%20like%20to%20request%20a%20free%2024H%20trial%20for%20VIPSATV."
            target="_blank"
            rel="noreferrer"
            className="btn-primary-gold px-7 py-3 text-xs font-black tracking-wider uppercase shrink-0"
          >
            Get Free Trial
          </a>
        </div>

      </div>
    </section>
  );
}
