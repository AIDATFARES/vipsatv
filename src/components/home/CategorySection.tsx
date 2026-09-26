import Link from "next/link";
import { Trophy, Film, Baby, Newspaper, Compass, ArrowRight } from "lucide-react";

const categories = [
  {
    name: "Sports",
    href: "/channels",
    icon: Trophy,
    color: "from-[#FFB800]/20 to-[#D97706]/10 border-[#FFB800]/30 text-[#FFB800]",
    description: "Live football, basketball, combat sports, motorsports & marquee pay-per-view events in 4K 60FPS.",
  },
  {
    name: "Movies",
    href: "/channels",
    icon: Film,
    color: "from-[#A855F7]/20 to-[#7C3AED]/10 border-[#A855F7]/30 text-[#C084FC]",
    description: "Blockbusters, timeless cinema classics, cinema releases & curated on-demand titles with subtitle support.",
  },
  {
    name: "Kids",
    href: "/channels",
    icon: Baby,
    color: "from-[#F59E0B]/20 to-[#B45309]/10 border-[#F59E0B]/30 text-[#FBBF24]",
    description: "Animated favorites, family programming, cartoon networks & educational broadcasts in multiple languages.",
  },
  {
    name: "News",
    href: "/channels",
    icon: Newspaper,
    color: "from-[#F43F5E]/20 to-[#BE123C]/10 border-[#F43F5E]/30 text-[#F43F5E]",
    description: "Continuous global breaking news, national reports, financial coverage & live 24/7 global headlines.",
  },
  {
    name: "Documentaries",
    href: "/channels",
    icon: Compass,
    color: "from-[#10B981]/20 to-[#059669]/10 border-[#10B981]/30 text-[#10B981]",
    description: "Nature explorations, historical narratives, science features & investigative series in Ultra HD.",
  },
];

export default function CategorySection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Heading with Internal Link in H2 */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block py-1 px-3.5 rounded-full border border-[#FFB800]/20 bg-[#FFB800]/5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFB800] mb-4">
            VIPSATV Curated Channels
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            VIPSATV Entertainment For Everyone —{" "}
            <Link 
              href="/channels" 
              className="text-gradient-hero hover:underline decoration-[#FFB800]/50 transition-all inline-block"
            >
              Browse Full Lineup
            </Link>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg">
            Discover thousands of worldwide broadcasts, premier sports channels, and blockbuster cinema organized by category. Pair with our{" "}
            <Link href="/pricing" className="text-white/90 hover:text-[#FFB800] underline decoration-[#FFB800]/40 transition-colors">
              IPTV subscriptions
            </Link>{" "}
            for full access.
          </p>
        </div>

        {/* 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                href={category.href}
                className="group relative flex flex-col p-6 rounded-2xl glass-card hover:border-[#FFB800]/50 hover:shadow-[0_0_30px_rgba(255,184,0,0.15)] transition-all duration-300"
              >
                {/* Icon wrapper */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} border flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-black text-white tracking-wide mb-2 group-hover:text-[#FFB800] transition-colors flex items-center justify-between">
                  <span>{category.name}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#FFB800]" />
                </h3>

                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed flex-grow">
                  {category.description}
                </p>

                <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center gap-1.5 text-xs font-bold text-[#FFB800]">
                  <span>Explore Channels</span>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
