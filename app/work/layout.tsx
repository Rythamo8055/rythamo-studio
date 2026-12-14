import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selected Work & Case Studies",
  description:
    "Explore shipped Android apps on Google Play (Rythamo Day, NewsGram Ramannapalli, Zyro) and web platforms (Health Metro, VALORIX Hackathon) engineered by Rythamo Studio.",
  alternates: {
    canonical: "/work/",
  },
  openGraph: {
    title: "Selected Work | Rythamo Studio",
    description:
      "Verified mobile applications on Google Play and production web platforms engineered by Rythamo Studio.",
    url: "https://rythamo.qzz.io/work/",
    siteName: "Rythamo Studio",
    type: "website",
    images: [
      {
        url: "https://rythamo.qzz.io/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rythamo Studio — Selected Work",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Work | Rythamo Studio",
    description:
      "Verified Google Play Android releases and production web platforms by Rythamo Studio.",
    images: ["https://rythamo.qzz.io/og-image.png"],
  },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
