import type { Metadata } from "next";
import { SERVICE_FAQS } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Services, Plans & Pricing",
  description:
    "Rythamo Studio plans: Website Launch from ₹1,00,000 ($2,500), Custom Build from ₹2,00,000 ($6,000), Rhythm Care from ₹12,000/mo for sites or ₹25,000/mo for apps ($1,000 / $1,500/mo). Final fixed price in the one-page Blueprint.",
  alternates: {
    canonical: "/services/",
  },
  openGraph: {
    title: "Services, Plans & Pricing | Rythamo Studio",
    description:
      "Three standard plans for growing businesses — Website Launch, Custom Build and Rhythm Care — with default inclusions, optional add-ons and fixed Blueprint pricing.",
    url: "https://rythamo.qzz.io/services/",
    siteName: "Rythamo Studio",
    type: "website",
    images: [
      {
        url: "https://rythamo.qzz.io/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rythamo Studio — Services, Plans & Pricing",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services, Plans & Pricing | Rythamo Studio",
    description:
      "Website Launch from ₹1,00,000 ($2,500), Custom Build from ₹2,00,000 ($6,000), Rhythm Care from ₹12,000/mo for sites or ₹25,000/mo for apps ($1,000 / $1,500/mo). Add-ons quoted separately; final price fixed in the Blueprint.",
    images: ["https://rythamo.qzz.io/og-image.png"],
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://rythamo.qzz.io/services/#faq",
    mainEntity: SERVICE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {children}
    </>
  );
}
