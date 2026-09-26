import Image from "next/image";
import Link from "next/link";
import BrandMarquee from "./BrandMarquee";

export default function MovieStrips() {
  const movieImages = [
    "7R05LaU8Em2zN0LaAqEZMVCx3wb.webp",
    "8iFUWLKBAWDrJ9rOunscgIDrGQ1.webp",
    "Lanterns-S01E.jpg",
    "Mutiny-2026.jpg",
    "OBX-S05.jpg",
    "SMBND-2026-5.jpg",
    "c987gxFjXqYOxZEZKcTkS1ONTWH.webp",
    "hFborW6HmffKL05GIWlkTFdvVpN.webp",
    "iLhi3wqsLOdHB61vySJRm7y09XS.webp",
    "iwCeOpuBtuTP1kLosqgniey5OvX.webp",
    "zqxIT48mWFsC4NSjGEHAcp1pjEo.webp",
    "فيلم-Demon-Slayer-Infinity-Castle-2025-مترجم.jpg",
    "فيلم-Evil-Dead-Burn-2026-مترجم.jpg",
    "فيلم-The-Last-House-2026-مترجم.jpg",
    "مسلسل-From-الموسم-الرابع-مترجم-كامل.jpg",
    "مسلسل-House-of-The-Dragon-الموسم-الثالث.jpg",
    "مسلسل-Reacher-الموسم-الرابع-مترجم-كامل.jpg"
  ];

  return (
    <section className="w-full overflow-hidden bg-transparent py-16 relative flex flex-col gap-6">
      {/* Section Header */}
      <div className="text-center mb-8 px-4 z-20">
        <span className="inline-block py-1 px-4 rounded-full bg-[#FFB800]/10 border border-[#FFB800]/30 text-[#FFB800] text-xs font-bold tracking-widest uppercase mb-4">
          VIPSATV VIP Cinema Collection
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
          VIPSATV: THE ULTIMATE <span className="text-[#FFB800]">CINEMATIC</span> EXPERIENCE
        </h2>
        <p className="text-[#94A3B8] max-w-2xl mx-auto text-sm md:text-base mb-8">
          Explore a massive library of 120,000+ Films & Series. From the latest blockbuster hits to timeless classics, all available instantly in crystal-clear 4K Ultra HD.
        </p>
        <Link 
          href="/channels"
          className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-[#FFB800]/30 text-white text-sm md:text-base font-black tracking-wide uppercase glass-card hover:border-[#FFB800] hover:shadow-[0_0_20px_rgba(255,184,0,0.4)] transition-all duration-300 gap-2 hover:-translate-y-1"
        >
          View VIPSATV Channel List <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>

      {/* Brand Logos Tape */}
      <div className="z-20 w-full mb-10">
        <span className="block text-center text-sm font-bold tracking-widest text-slate-400 uppercase mb-6">25,000+ Premium Live Channels</span>
        <BrandMarquee />
      </div>

      {/* Top Strip (Right to Left) */}
      <div className="w-full mb-4 z-20">
        <span className="block text-center text-sm font-bold tracking-widest text-slate-400 uppercase mb-2">120,000+ Latest Movies &amp; Series</span>
      </div>
      <div className="relative flex w-max items-center">
        <div className="flex gap-4 md:gap-6 px-2 md:px-3 animate-marquee" style={{ animationDuration: '35s' }}>
          {[...movieImages, ...movieImages].map((img, i) => (
            <div 
              key={i} 
              className="flex-shrink-0 w-[140px] h-[210px] md:w-[170px] md:h-[255px] relative rounded-2xl overflow-hidden glass-card border border-white/[0.08] hover:border-[#FFB800] hover:shadow-[0_0_25px_rgba(255,184,0,0.4)] transition-all duration-300 group cursor-pointer"
            >
              <Image 
                src={`/movie_new/${img}`} 
                alt="Movie Poster" 
                fill
                sizes="(max-width: 640px) 140px, 170px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-[10px] font-bold text-[#FFB800] tracking-wider uppercase">VOD 4K</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Strip (Left to Right) */}
      <div className="relative flex w-max items-center">
        <div className="flex gap-4 md:gap-6 px-2 md:px-3 animate-marquee-reverse" style={{ animationDuration: '40s' }}>
          {[...movieImages.slice().reverse(), ...movieImages.slice().reverse()].map((img, i) => (
            <div 
              key={i} 
              className="flex-shrink-0 w-[140px] h-[210px] md:w-[170px] md:h-[255px] relative rounded-2xl overflow-hidden glass-card border border-white/[0.08] hover:border-[#A855F7] hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all duration-300 group cursor-pointer"
            >
              <Image 
                src={`/movie_new/${img}`} 
                alt="Movie Poster" 
                fill
                sizes="(max-width: 640px) 140px, 170px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-[10px] font-bold text-[#C084FC] tracking-wider uppercase">Ultra HD</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
