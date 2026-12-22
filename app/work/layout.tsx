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
  const workUrl = "https://rythamo.qzz.io/work/";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${workUrl}#page`,
        url: workUrl,
        name: "Selected Work & Case Studies | Rythamo Studio",
        description:
          "Shipped Android apps on Google Play and production web platforms engineered by Rythamo Studio, with case studies for Rythamo Day and NewsGram · Ramannapalli.",
        isPartOf: { "@id": "https://rythamo.qzz.io/#website" },
        about: { "@id": "https://rythamo.qzz.io/#studio" },
        mainEntity: { "@id": `${workUrl}#items` },
      },
      {
        "@type": "ItemList",
        "@id": `${workUrl}#items`,
        name: "Rythamo Studio case studies",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Rythamo Day — local-first Flutter journal",
            url: `${workUrl}rythamo-day/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "NewsGram · Ramannapalli — community news app",
            url: `${workUrl}newsgram/`,
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${workUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://rythamo.qzz.io/" },
          { "@type": "ListItem", position: 2, name: "Work", item: workUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
