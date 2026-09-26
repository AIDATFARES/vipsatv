import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Frequently Asked Questions & Support | VIPSATV™ Official",
  description:
    "Got questions about VIPSATV? Find answers on instant account activation, IPTV app configuration, multi-device plans, stream stability, and refund guarantees.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions & Support | VIPSATV™ Official",
    description:
      "Got questions about VIPSATV? Find answers on instant account activation, IPTV app configuration, multi-device plans, stream stability, and refund guarantees.",
    url: "https://www.vipsatv.pro/faq",
    siteName: "VIPSATV",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
