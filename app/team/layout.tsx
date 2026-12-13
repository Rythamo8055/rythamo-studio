import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio Team",
  description:
    "Meet Vishnu Vardhan M (Rythamo) and the Rythamo Studio engineering bench building mobile apps, websites, and M3 Expressive product systems.",
  alternates: {
    canonical: "/team/",
  },
  openGraph: {
    title: "Studio Team | Rythamo Studio",
    description:
      "Meet Vishnu Vardhan M (Rythamo) and the Rythamo Studio engineering bench building mobile apps, websites, and M3 Expressive product systems.",
    url: "https://rythamo.qzz.io/team/",
    siteName: "Rythamo Studio",
    type: "website",
    images: [
      {
        url: "https://rythamo.qzz.io/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rythamo Studio — Studio Team",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Team | Rythamo Studio",
    description:
      "Meet Vishnu Vardhan M (Rythamo) and the Rythamo Studio engineering bench.",
    images: ["https://rythamo.qzz.io/og-image.png"],
  },
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
