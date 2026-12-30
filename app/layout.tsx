import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./legal.css";

const archivo = localFont({
  src: "./fonts/Archivo-Variable.ttf",
  variable: "--font-archivo",
  display: "swap",
});

const sourceCodePro = localFont({
  src: [
    { path: "./fonts/SourceCodePro-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/SourceCodePro-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-scp",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rythamo Studio — Software & App Engineering",
    template: "%s | Rythamo Studio",
  },
  description:
    "Rythamo Studio is a software and app engineering studio in India building custom mobile apps, fast Next.js websites and web platforms for growing businesses in India and globally. Software in rhythm with your customers.",
  keywords: [
    "Rythamo",
    "Rythamo Studio",
    "Software Development India",
    "Vishnu Vardhan M",
    "Material 3 Expressive",
    "Next.js Storytelling Agency",
    "Mobile App Development",
    "EdTech Platforms",
  ],
  authors: [{ name: "Vishnu Vardhan M", url: "https://me.rythamo.com" }],
  creator: "Rythamo Studio",
  metadataBase: new URL("https://rythamo.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rythamo Studio — Software & App Engineering",
    description:
      "Custom mobile apps, fast Next.js websites and web platforms engineered for growing businesses in India and globally. Software in rhythm with your customers.",
    url: "https://rythamo.com",
    siteName: "Rythamo Studio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://rythamo.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rythamo Studio — Software & App Engineering",
        type: "image/png",
      },
      {
        url: "https://rythamo.com/icon-512.png",
        width: 512,
        height: 512,
        alt: "Rythamo Studio Logo",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rythamo Studio — Software & App Engineering",
    description:
      "Custom mobile apps, fast Next.js websites and web platforms engineered for growing businesses. Software in rhythm with your customers.",
    creator: "@Rythamo8055",
    images: ["https://rythamo.com/og-image.png"],
  },
  other: {
    "google-site-verification": "zOOj--hb4C2SawK-7BPeqrCavYMLjEHaIXc7wpvULZ8",
  },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://rythamo.com/#website",
        name: "Rythamo Studio",
        url: "https://rythamo.com",
        publisher: { "@id": "https://rythamo.com/#studio" },
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://rythamo.com/#studio",
        name: "Rythamo Studio",
        url: "https://rythamo.com",
        logo: "https://rythamo.com/icon-512.png",
        image: "https://rythamo.com/og-image.png",
        email: "rythamolinux@gmail.com",
        description:
          "Software & app engineering studio building custom mobile applications, fast websites, and Material 3 UI systems to digitize businesses in rhythm with their customers.",
        slogan: "Software in rhythm with your customers.",
        areaServed: ["IN", "Global"],
        founder: { "@id": "https://rythamo.com/#person" },
        knowsAbout: [
          "Custom mobile app development",
          "Next.js web platforms",
          "Flutter",
          "Kotlin",
          "Material 3 Expressive UI",
          "Play Store launch",
          "FastAPI and AI systems",
        ],
        makesOffer: [
          {
            "@type": "Offer",
            name: "Custom Build",
            url: "https://rythamo.com/services/#plans",
            description:
              "One core workflow, one platform (Flutter/Kotlin Android or Next.js web), backend, one core integration, QA, launch and Play listing pack, source code and 30 days launch support. India from ₹2,00,000; international from $6,000.",
            priceCurrency: "INR",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 200000,
              priceCurrency: "INR",
            },
            itemOffered: {
              "@type": "Service",
              name: "Custom Mobile & Web Software",
              description:
                "Custom mobile apps and web platforms for one core workflow — app, backend, launch and store pack included. Scoped and fixed in a one-page Blueprint.",
            },
          },
          {
            "@type": "Offer",
            name: "Website Launch",
            url: "https://rythamo.com/services/#plans",
            description:
              "Custom Next.js website or full overhaul — home + up to 4 supporting pages, mobile-first layouts, Core Web Vitals pass, on-page SEO and AI-search basics, deployment, handover and 30 days launch support. India from ₹1,00,000; international from $2,500.",
            priceCurrency: "INR",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 100000,
              priceCurrency: "INR",
            },
            itemOffered: {
              "@type": "Service",
              name: "High-Performance Websites & Product Overhauls",
              description:
                "Fast, clean Next.js websites and overhauls delivered as a fixed package, usually in 1–3 weeks.",
            },
          },
          {
            "@type": "Offer",
            name: "Rhythm Audit",
            url: "https://rythamo.com/services/#plans",
            description:
              "Paid 2–3 day audit with a one-page Blueprint, credited to the build if you proceed. India ₹25,000; international $750.",
            priceCurrency: "INR",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 25000,
              priceCurrency: "INR",
            },
            itemOffered: {
              "@type": "Service",
              name: "Rhythm Audit",
              description:
                "A paid 2–3 day audit and one-page Blueprint defining scope, screens, architecture, timeline and fixed price. Credited to the build if you proceed.",
            },
          },
          {
            "@type": "Offer",
            name: "Rhythm Care",
            url: "https://rythamo.com/services/#plans",
            description:
              "Optional monthly plan: one agreed priority (6–8 hrs site or 8–12 hrs app), dependency and OS updates, monitoring, Play listing upkeep, backup checks where supported, monthly review and 30-day cancellation. India from ₹12,000/mo (site) or ₹25,000/mo (app); international from $1,000/mo (site) or $1,500/mo (app).",
            priceCurrency: "INR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              minPrice: 12000,
              priceCurrency: "INR",
              unitCode: "MON",
              unitText: "month",
              referenceQuantity: {
                "@type": "QuantitativeValue",
                value: 1,
                unitCode: "MON",
              },
            },
            itemOffered: {
              "@type": "Service",
              name: "Rhythm Care",
              description:
                "Optional monthly plan for releases, dependency updates, monitoring, store listing updates and small improvements, reviewed once a month.",
            },
          },
        ],
        sameAs: [
          "https://me.rythamo.com",
          "https://github.com/Rythamo8055",
          "https://linkedin.com/in/vishnu-vardhan8055",
          "https://peerlist.io/rythamo",
        ],
      },
      {
        "@type": "Person",
        "@id": "https://rythamo.com/#person",
        name: "Vishnu Vardhan M",
        alternateName: ["Rythamo", "Rythamo8055"],
        url: "https://me.rythamo.com",
        jobTitle: "Founder & Lead Engineer",
        worksFor: { "@id": "https://rythamo.com/#studio" },
        knowsAbout: [
          "Mobile app development",
          "Flutter",
          "Kotlin",
          "Next.js",
          "Material 3 Expressive",
          "AI systems",
        ],
        sameAs: [
          "https://me.rythamo.com",
          "https://github.com/Rythamo8055",
          "https://linkedin.com/in/vishnu-vardhan8055",
          "https://peerlist.io/rythamo",
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://rythamo.com/#think-tank-academy",
        name: "Think Tank Academy",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Android",
        installUrl: "https://play.google.com/store/apps/details?id=com.thinktankacademy.thinktank_stream",
        sameAs: ["https://play.google.com/store/apps/details?id=com.thinktankacademy.thinktank_stream"],
        description:
          "A commissioned bilingual (Telugu and English) competitive-exam Android app live on Google Play, paired with a custom Next.js + Cloudflare D1/R2 content studio engineered by Rythamo Studio.",
        author: { "@id": "https://rythamo.com/#studio" },
        creator: { "@id": "https://rythamo.com/#studio" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://rythamo.com/#rythamo-day",
        name: "Rythamo Day",
        applicationCategory: "HealthApplication",
        operatingSystem: "Android",
        description:
          "A private, local-first daily journal with prompts, mood tracking, streaks and Catppuccin themes, published on Google Play by Rythamo Studio.",
        author: { "@id": "https://rythamo.com/#studio" },
        publisher: { "@id": "https://rythamo.com/#studio" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://rythamo.com/#newsgram",
        name: "NewsGram · Ramannapalli",
        alternateName: ["NewsGram", "Mana Ramannappali"],
        applicationCategory: "NewsApplication",
        operatingSystem: "Android",
        description:
          "A community news app for Ramannapalli with local updates, announcements and community posts, published on Google Play by Rythamo Studio.",
        author: { "@id": "https://rythamo.com/#studio" },
        publisher: { "@id": "https://rythamo.com/#studio" },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${archivo.variable} ${sourceCodePro.variable} h-full antialiased`}
    >
      <head>
        <meta name="theme-color" content="#2329A8" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#F2E7E1] text-[#2329A8]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
