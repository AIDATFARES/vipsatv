import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contact VIPSATV Support · 24/7 VIP Help Desk & Live Chat",
  description:
    "Need assistance with your VIPSATV subscription, device setup, or trial? Our dedicated VIP support team is available 24/7 via WhatsApp and email.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact VIPSATV Support · 24/7 VIP Help Desk & Live Chat",
    description:
      "Need assistance with your VIPSATV subscription, device setup, or trial? Our dedicated VIP support team is available 24/7 via WhatsApp and email.",
    url: "https://www.vipsatv.pro/contact",
    siteName: "VIPSATV",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
