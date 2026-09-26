import Image from "next/image";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export default function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none group ${className}`}>
      {/* High-Tech VIP Luxury Streaming Symbol */}
      <div className="relative flex items-center justify-center shrink-0">
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(255,184,0,0.35)] group-hover:shadow-[0_0_28px_rgba(255,184,0,0.65)] transition-all duration-300">
          <Image
            src="/logo-icon.png"
            alt="VIPSATV"
            width={44}
            height={44}
            className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-300"
            priority
          />
        </div>

        {/* Luminous energetic amber status dot */}
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#FFB800] ring-2 ring-[#07080D] shadow-[0_0_8px_#FFB800]" />
      </div>

      {/* Wordmark & Tagline */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center tracking-tight">
          <span className="text-xl sm:text-2xl font-black tracking-wider text-white">
            VIPSA
          </span>
          <span className="text-xl sm:text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#FFB800] via-[#FBBF24] to-[#C084FC]">
            TV
          </span>
        </div>
        {!compact && (
          <span className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.24em] text-[#94A3B8] mt-1 group-hover:text-white transition-colors">
            ULTRA-PREMIUM 4K STREAMING
          </span>
        )}
      </div>
    </div>
  );
}
