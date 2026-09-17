interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export default function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none group ${className}`}>
      {/* High-Tech Nigma "N" Futuristic Streaming Symbol */}
      <div className="relative flex items-center justify-center shrink-0">
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#00F0FF] via-[#6366F1] to-[#030712] p-[1.5px] shadow-[0_0_22px_rgba(0,240,255,0.4)] group-hover:shadow-[0_0_30px_rgba(0,240,255,0.7)] transition-all duration-300">
          <div className="w-full h-full bg-[#060B18] rounded-[10px] flex items-center justify-center relative overflow-hidden">
            {/* Ambient inner glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00F0FF]/15 via-transparent to-[#6366F1]/20 pointer-events-none" />
            
            {/* Custom Nigma "N" + Stream Play SVG */}
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-white transform group-hover:scale-110 transition-transform duration-300"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Left vertical pillar */}
              <path
                d="M5 4.5V19.5"
                stroke="url(#cyanPillarGradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Center diagonal slash with play dynamic */}
              <path
                d="M6 6L18 18"
                stroke="url(#diagonalGradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Right vertical pillar */}
              <path
                d="M19 4.5V19.5"
                stroke="url(#indigoPillarGradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Central Play triangle spark */}
              <polygon
                points="11.5,10.5 14.5,12 11.5,13.5"
                fill="#00F0FF"
              />
              
              {/* SVG Gradients */}
              <defs>
                <linearGradient id="cyanPillarGradient" x1="5" y1="4.5" x2="5" y2="19.5" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#A5F3FC" />
                  <stop offset="1" stopColor="#00F0FF" />
                </linearGradient>
                <linearGradient id="indigoPillarGradient" x1="19" y1="4.5" x2="19" y2="19.5" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#818CF8" />
                  <stop offset="1" stopColor="#6366F1" />
                </linearGradient>
                <linearGradient id="diagonalGradient" x1="6" y1="6" x2="18" y2="18" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00F0FF" />
                  <stop offset="0.5" stopColor="#38BDF8" />
                  <stop offset="1" stopColor="#818CF8" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Small energetic cyan status dot */}
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#00F0FF] ring-2 ring-[#030712] shadow-[0_0_8px_#00F0FF]" />
      </div>

      {/* Wordmark & Tagline */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center tracking-tight">
          <span className="text-xl sm:text-2xl font-black tracking-wider text-white">
            NIGMA
          </span>
          <span className="text-xl sm:text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8]">
            TV
          </span>
        </div>
        {!compact && (
          <span className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#94A3B8] mt-1 group-hover:text-white transition-colors">
            NEXT-GEN 4K STREAMING
          </span>
        )}
      </div>
    </div>
  );
}
