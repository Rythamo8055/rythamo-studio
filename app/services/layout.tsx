import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Mobile app development (Android, Flutter, Kotlin), Next.js storytelling websites, Material 3 Expressive design systems, and FastAPI + AI engineering by Rythamo Studio.",
  alternates: {
    canonical: "/services/",
  },
  openGraph: {
    title: "Services & Capabilities | Rythamo Studio",
    description:
      "Mobile app development, high-speed Next.js sites, M3 Expressive motion, and FastAPI + applied AI systems built for growing businesses.",
    url: "https://rythamo.qzz.io/services/",
    siteName: "Rythamo Studio",
    type: "website",
    images: [
      {
        url: "https://rythamo.qzz.io/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rythamo Studio — Engineering Services",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services & Capabilities | Rythamo Studio",
    description:
      "Production mobile apps, fast Next.js sites, M3 Expressive UI, and FastAPI AI systems by Rythamo Studio.",
    images: ["https://rythamo.qzz.io/og-image.png"],
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
