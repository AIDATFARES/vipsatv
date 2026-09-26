interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export default function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none group ${className}`}>
      {/* High-Tech VIP Luxury Streaming Symbol */}
      <div className="relative flex items-center justify-center shrink-0">
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#FFB800] via-[#A855F7] to-[#07080D] p-[1.5px] shadow-[0_0_24px_rgba(255,184,0,0.4)] group-hover:shadow-[0_0_32px_rgba(255,184,0,0.7)] transition-all duration-300">
          <div className="w-full h-full bg-[#0D0F18] rounded-[10px] flex items-center justify-center relative overflow-hidden">
            {/* Ambient inner glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FFB800]/20 via-transparent to-[#A855F7]/25 pointer-events-none" />
            
            {/* Custom VIP "V" + Crown Play Dynamic SVG */}
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-white transform group-hover:scale-110 transition-transform duration-300"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Left wing of V */}
              <path
                d="M4.5 5.5L12 20.5"
                stroke="url(#goldWingGradient)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              {/* Right wing of V */}
              <path
                d="M19.5 5.5L12 20.5"
                stroke="url(#purpleWingGradient)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              {/* Central crown crest / play spark */}
              <path
                d="M8.5 7L12 3.5L15.5 7"
                stroke="url(#goldCrownGradient)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Center Play indicator */}
              <polygon
                points="11,10 14.5,12 11,14"
                fill="#FFB800"
              />
              
              {/* SVG Gradients */}
              <defs>
                <linearGradient id="goldWingGradient" x1="4.5" y1="5.5" x2="12" y2="20.5" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FDE047" />
                  <stop offset="1" stopColor="#FFB800" />
                </linearGradient>
                <linearGradient id="purpleWingGradient" x1="19.5" y1="5.5" x2="12" y2="20.5" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#C084FC" />
                  <stop offset="1" stopColor="#8B5CF6" />
                </linearGradient>
                <linearGradient id="goldCrownGradient" x1="8.5" y1="3.5" x2="15.5" y2="7" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FEF08A" />
                  <stop offset="1" stopColor="#FFB800" />
                </linearGradient>
              </defs>
            </svg>
          </div>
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
