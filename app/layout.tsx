import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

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
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rythamo Studio — Software in Rhythm With Your Customers",
    description:
      "Digital product & software engineering studio building mobile apps, fast websites, and Material 3 motion systems.",
    creator: "@Rythamo8055",
  },
  other: {
    "google-site-verification": "zOOj--hb4C2SawK-7BPeqrCavYMLjEHaIXc7wpvULZ8",
  },
  icons: {
    icon: "/logo.svg",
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
        "@type": "ProfessionalService",
        "@id": "https://rythamo.qzz.io/#studio",
        name: "Rythamo Studio",
        url: "https://rythamo.qzz.io",
        logo: "https://rythamo.qzz.io/logo.svg",
        email: "mailforservices8055@gmail.com",
        description:
          "Software & app engineering studio building custom mobile applications, fast websites, and Material 3 UI systems to digitize businesses in rhythm with their customers.",
        areaServed: ["IN", "Global"],
        founder: { "@id": "https://rythamo.qzz.io/#person" },
        sameAs: [
          "https://rythamofreelance.vercel.app",
          "https://github.com/Rythamo8055",
          "https://linkedin.com/in/vishnu-vardhan8055",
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
        sameAs: [
          "https://github.com/Rythamo8055",
          "https://linkedin.com/in/vishnu-vardhan8055",
          "https://peerlist.io/rythamo",
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: "Rythamo Day",
        applicationCategory: "HealthApplication",
        operatingSystem: "Android",
        author: { "@id": "https://rythamo.qzz.io/#person" },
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
