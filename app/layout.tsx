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
    default: "Rythamo Studio — Indian Digital Product, Software & Web Agency",
    template: "%s | Rythamo Studio",
  },
  description:
    "Rythamo Studio builds custom mobile apps, fast Next.js websites, and Material 3 Expressive design systems so Indian and global businesses move in coherent rhythm with their customers.",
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
  authors: [{ name: "Vishnu Vardhan M", url: "https://vishnuvardhanm.vercel.app" }],
  creator: "Rythamo Studio",
  metadataBase: new URL("https://rythamo.qzz.io"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rythamo Studio — Software in Rhythm With Your Customers",
    description:
      "Accessible software, mobile apps, and modern web systems built to help businesses serve customers smoothly.",
    url: "https://rythamo.qzz.io",
    siteName: "Rythamo Studio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://rythamo.qzz.io/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rythamo Studio — Digital Product & Software Agency",
        type: "image/png",
      },
      {
        url: "https://rythamo.qzz.io/icon-512.png",
        width: 512,
        height: 512,
        alt: "Rythamo Studio Logo",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rythamo Studio — Software in Rhythm With Your Customers",
    description:
      "Digital product & software engineering studio building mobile apps, fast websites, and Material 3 motion systems.",
    creator: "@Rythamo8055",
    images: ["https://rythamo.qzz.io/og-image.png"],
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
        "@id": "https://rythamo.qzz.io/#website",
        name: "Rythamo Studio",
        url: "https://rythamo.qzz.io",
        publisher: { "@id": "https://rythamo.qzz.io/#studio" },
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://rythamo.qzz.io/#studio",
        name: "Rythamo Studio",
        url: "https://rythamo.qzz.io",
        logo: "https://rythamo.qzz.io/icon-512.png",
        image: "https://rythamo.qzz.io/og-image.png",
        email: "rythamolinux@gmail.com",
        description:
          "Software & app engineering studio building custom mobile applications, fast websites, and Material 3 UI systems to digitize businesses in rhythm with their customers.",
        slogan: "Software in rhythm with your customers.",
        areaServed: ["IN", "Global"],
        founder: { "@id": "https://rythamo.qzz.io/#person" },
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
            itemOffered: {
              "@type": "Service",
              name: "Custom Mobile & Web Software",
              description:
                "Custom mobile apps and web platforms for one core workflow — app, backend, launch and store pack included.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "High-Performance Websites & Product Overhauls",
              description:
                "Fast, clean Next.js websites and overhauls delivered as a fixed package in 1–3 weeks.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Rhythm Care",
              description:
                "Optional monthly plan for releases, dependency updates, monitoring, store listing updates and small improvements.",
            },
          },
        ],
        sameAs: [
          "https://rythamofreelance.vercel.app",
          "https://github.com/Rythamo8055",
          "https://linkedin.com/in/vishnu-vardhan8055",
          "https://peerlist.io/rythamo",
        ],
      },
      {
        "@type": "Person",
        "@id": "https://rythamo.qzz.io/#person",
        name: "Vishnu Vardhan M",
        alternateName: ["Rythamo", "Rythamo8055"],
        url: "https://vishnuvardhanm.vercel.app",
        jobTitle: "Founder & Lead Engineer",
        worksFor: { "@id": "https://rythamo.qzz.io/#studio" },
        knowsAbout: [
          "Mobile app development",
          "Flutter",
          "Kotlin",
          "Next.js",
          "Material 3 Expressive",
          "AI systems",
        ],
        sameAs: [
          "https://github.com/Rythamo8055",
          "https://linkedin.com/in/vishnu-vardhan8055",
          "https://peerlist.io/rythamo",
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://rythamo.qzz.io/#rythamo-day",
        name: "Rythamo Day",
        applicationCategory: "HealthApplication",
        operatingSystem: "Android",
        description:
          "A private, local-first daily journal with prompts, mood tracking, streaks and Catppuccin themes, published on Google Play by Rythamo Studio.",
        author: { "@id": "https://rythamo.qzz.io/#studio" },
        publisher: { "@id": "https://rythamo.qzz.io/#studio" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://rythamo.qzz.io/#newsgram",
        name: "NewsGram · Ramannapalli",
        alternateName: ["NewsGram", "Mana Ramannappali"],
        applicationCategory: "NewsApplication",
        operatingSystem: "Android",
        description:
          "A community news app for Ramannapalli with local updates, announcements and community posts, published on Google Play by Rythamo Studio.",
        author: { "@id": "https://rythamo.qzz.io/#studio" },
        publisher: { "@id": "https://rythamo.qzz.io/#studio" },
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
