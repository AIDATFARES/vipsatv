import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 160, 240, 320],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // Home page moved: the root sends its strength to /iptv-subscription with a real 301
      { source: '/', destination: '/iptv-subscription', statusCode: 301 },

      // Article 1: Buying Guide
      { source: '/blog/how-to-choose-the-best-iptv-service-2026', destination: '/blog/how-to-choose-best-iptv-service', permanent: true },
      { source: '/blog/best-iptv-service-buying-guide', destination: '/blog/how-to-choose-best-iptv-service', permanent: true },
      { source: '/blog/best-iptv-service-buyers-guide', destination: '/blog/how-to-choose-best-iptv-service', permanent: true },

      // Article 2: Best IPTV Players
      { source: '/blog/best-iptv-players-2026', destination: '/blog/best-iptv-players', permanent: true },
      { source: '/blog/best-iptv-player-apps', destination: '/blog/best-iptv-players', permanent: true },

      // Article 3: NBA Streaming Guide
      { source: '/blog/how-to-watch-nba-games-live-2026', destination: '/blog/watch-nba-live-iptv', permanent: true },
      { source: '/blog/watch-nba-games-live-iptv', destination: '/blog/watch-nba-live-iptv', permanent: true },
      { source: '/blog/watch-nba-live-iptv-guide', destination: '/blog/watch-nba-live-iptv', permanent: true },

      // Article 4: Channel Zapping & Switching Speed
      { source: '/blog/iptv-channel-switching-slow', destination: '/blog/fix-iptv-channel-zapping-delay', permanent: true },
      { source: '/blog/iptv-channel-zapping-slow-fix', destination: '/blog/fix-iptv-channel-zapping-delay', permanent: true },
      { source: '/blog/fix-slow-iptv-channel-switching', destination: '/blog/fix-iptv-channel-zapping-delay', permanent: true },

      // Article 5: Apple TV Setup Guide
      { source: '/blog/iptv-on-apple-tv', destination: '/blog/iptv-apple-tv-setup-guide', permanent: true },
      { source: '/blog/apple-tv-iptv-setup-guide', destination: '/blog/iptv-apple-tv-setup-guide', permanent: true },
      { source: '/blog/setup-iptv-on-apple-tv', destination: '/blog/iptv-apple-tv-setup-guide', permanent: true },

      // Article 6: Internet Speed Requirements
      { source: '/blog/internet-speed-for-iptv-guide', destination: '/blog/internet-speed-for-iptv', permanent: true },
      { source: '/blog/iptv-internet-speed-requirements', destination: '/blog/internet-speed-for-iptv', permanent: true },

      // Article 7: Firestick Setup Guide
      { source: '/blog/iptv-on-firestick', destination: '/blog/iptv-firestick-setup-guide', permanent: true },
      { source: '/blog/firestick-iptv-setup-guide', destination: '/blog/iptv-firestick-setup-guide', permanent: true },
      { source: '/blog/setup-iptv-on-firestick', destination: '/blog/iptv-firestick-setup-guide', permanent: true },

      // Article 8: Sports Streaming Setup
      { source: '/blog/best-iptv-setup-for-sports-streaming', destination: '/blog/live-sports-iptv-setup-guide', permanent: true },
      { source: '/blog/best-iptv-setup-sports-streaming', destination: '/blog/live-sports-iptv-setup-guide', permanent: true },
      { source: '/blog/best-iptv-setup-for-sports', destination: '/blog/live-sports-iptv-setup-guide', permanent: true },

      // Article 9: Black Screen Audio Fix
      { source: '/blog/iptv-black-screen-but-audio-works', destination: '/blog/fix-iptv-black-screen-audio-working', permanent: true },
      { source: '/blog/iptv-black-screen-audio-fix', destination: '/blog/fix-iptv-black-screen-audio-working', permanent: true },
      { source: '/blog/fix-iptv-black-screen-with-audio', destination: '/blog/fix-iptv-black-screen-audio-working', permanent: true },
    ];
  },
};

export default nextConfig;
