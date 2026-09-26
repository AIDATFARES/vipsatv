import Link from "next/link";
import { 
  Tv, 
  Smartphone, 
  Laptop, 
  Monitor, 
  Cast, 
  Tablet, 
  Box, 
  Cpu, 
  Flame, 
  Layers, 
  Sparkles 
} from "lucide-react";

const devices = [
  { name: "Smart TV", icon: Tv, tag: "Universal" },
  { name: "Samsung Tizen", icon: Tv, tag: "Smart TV" },
  { name: "LG webOS", icon: Tv, tag: "Smart TV" },
  { name: "Amazon Fire TV", icon: Flame, tag: "Streaming Stick" },
  { name: "Android TV", icon: Tv, tag: "Google OS" },
  { name: "Android Phone", icon: Smartphone, tag: "Mobile" },
  { name: "iPhone / iPad", icon: Tablet, tag: "iOS / iPadOS" },
  { name: "Apple TV 4K", icon: Box, tag: "tvOS" },
  { name: "Windows PC", icon: Monitor, tag: "Desktop" },
  { name: "macOS", icon: Laptop, tag: "Desktop" },
  { name: "Roku", icon: Layers, tag: "Streaming" },
  { name: "Chromecast", icon: Cast, tag: "Google Cast" },
  { name: "Kodi", icon: Cpu, tag: "Media Center" },
  { name: "NVIDIA Shield", icon: Cpu, tag: "Streaming Box" },
];

export default function DeviceSupport() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-y border-white/[0.06]">
      
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] glow-gold blur-[140px] pointer-events-none rounded-full opacity-25" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FFB800]/30 bg-[#FFB800]/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFB800]">
              VIPSATV Device Compatibility
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            VIPSATV: Effortlessly Connect Across All Your{" "}
            <Link 
              href="/installation" 
              className="text-white hover:text-[#FFB800] underline decoration-[#FFB800]/50 transition-colors"
            >
              Supported Devices
            </Link>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg">
            Enjoy your IPTV streaming experience across screens with our{" "}
            <Link 
              href="/installation" 
              className="text-white/90 hover:text-[#FFB800] underline decoration-[#FFB800]/40 transition-colors"
            >
              step-by-step setup guides
            </Link>
            . Whether at home or traveling, connect instantly.
          </p>
        </div>

        {/* Grid of Devices */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {devices.map((device) => {
            const Icon = device.icon;
            return (
              <Link
                key={device.name}
                href="/installation"
                className="group relative flex flex-col items-center justify-center p-5 rounded-2xl glass-card hover:border-[#FFB800]/50 hover:shadow-[0_0_25px_rgba(255,184,0,0.2)] transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-[#FFB800]/10 group-hover:border-[#FFB800]/40 transition-all duration-300">
                  <Icon className="w-6 h-6 text-[#94A3B8] group-hover:text-[#FFB800] transition-colors" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#FFB800] transition-colors leading-tight mb-1">
                  {device.name}
                </span>
                <span className="text-[10px] text-[#64748B] font-semibold uppercase tracking-wider">
                  {device.tag}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            Need help installing? Explore our{" "}
            <Link href="/installation" className="text-[#FFB800] underline hover:text-white font-semibold transition-colors">
              installation tutorials
            </Link>{" "}
            or check out our{" "}
            <Link href="/pricing" className="text-[#FFB800] underline hover:text-white font-semibold transition-colors">
              IPTV subscription plans
            </Link>
            .
          </p>
        </div>

      </div>
    </section>
  );
}
