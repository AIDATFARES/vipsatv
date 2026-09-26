import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "IPTV News, Guides & Streaming Tutorials | VIPSATV Blog",
  description:
    "Expert IPTV tutorials, streaming app setups, channel guides, and device optimization tips to get the ultimate 4K streaming experience with VIPSATV.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "IPTV News, Guides & Streaming Tutorials | VIPSATV Blog",
    description:
      "Expert IPTV tutorials, streaming app setups, channel guides, and device optimization tips to get the ultimate 4K streaming experience with VIPSATV.",
    url: "https://www.vipsatv.pro/blog",
    siteName: "VIPSATV",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
