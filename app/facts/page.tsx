import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Facts & Entity Record",
  description:
    "Plain, verifiable facts about Rythamo Studio: who we are, what we build, our apps on Google Play, founder, record and contact details.",
  alternates: { canonical: "/facts/" },
  openGraph: {
    title: "Rythamo Studio — Facts & Entity Record",
    description:
      "Plain, verifiable facts about Rythamo Studio, its apps, founder and record.",
    url: "https://rythamo.com/facts/",
    siteName: "Rythamo Studio",
    type: "website",
    images: [
      {
        url: "https://rythamo.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rythamo Studio — Software & App Engineering",
        type: "image/png",
      },
    ],
  },
};

const FACTS = [
  {
    subject: "Rythamo Studio",
    predicate: "is",
    object: "a software and app engineering studio based in India, working with businesses in India and globally.",
  },
  {
    subject: "Rythamo Studio",
    predicate: "builds",
    object: "custom mobile apps and web platforms for growing businesses.",
  },
  {
    subject: "Rythamo Studio",
    predicate: "was founded by",
    object: "Vishnu Vardhan M, Founder & Lead Engineer.",
  },
  {
    subject: "Rythamo Studio",
    predicate: "offers",
    object: "three standard plans — Website Launch (High-Performance Websites & Product Overhauls), Custom Build (Custom Mobile & Web Software), and Rhythm Care — with optional add-ons quoted separately.",
  },
  {
    subject: "Rythamo Studio",
    predicate: "publishes starting anchors",
    object: "₹1,00,000 ($2,500) for Website Launch, ₹2,00,000 ($6,000) for Custom Build, and ₹12,000/mo for site care or ₹25,000/mo for app care ($1,000 / $1,500/mo).",
  },
  {
    subject: "Rythamo Studio",
    predicate: "prices the Rhythm Audit at",
    object: "₹25,000 in India or $750 internationally, credited to the build if the client proceeds.",
  },
  {
    subject: "Rythamo Studio",
    predicate: "handles add-ons",
    object: "as optional and quoted separately — included only when written into the Blueprint or Care scope.",
  },
  {
    subject: "Rythamo Studio",
    predicate: "quotes",
    object: "a fixed price for the defined scope in the one-page Blueprint; prices exclude GST (India) and third-party costs (domain, hosting, API, Play/Apple fees) are billed at actual or paid directly.",
  },
  {
    subject: "Rythamo Day",
    predicate: "is",
    object: "a private, local-first daily journal for Android.",
  },
  {
    subject: "Rythamo Day",
    predicate: "is published on",
    object: "Google Play by Rythamo Studio.",
  },
  {
    subject: "NewsGram · Ramannapalli",
    predicate: "is",
    object: "a community news app for Ramannapalli.",
  },
  {
    subject: "NewsGram · Ramannapalli",
    predicate: "is published on",
    object: "Google Play by Rythamo Studio.",
  },
  {
    subject: "Rythamo Studio",
    predicate: "delivered",
    object: "Think Tank Academy, a commissioned bilingual (Telugu and English) competitive-exam Flutter app and Next.js + Cloudflare D1/R2 content studio for a paying client.",
  },
  {
    subject: "Rythamo Studio's record",
    predicate: "includes",
    object: "Think Tank Academy (client EdTech platform), HealthMetro healthcare platform engineering, 10+ client builds, and live Google Play releases.",
  },
  {
    subject: "Rythamo Studio",
    predicate: "starts projects with",
    object: "a free 20-minute Rhythm Call, a paid Rhythm Audit and a one-page Blueprint with fixed scope, timeline and price.",
  },
  {
    subject: "Rythamo Studio",
    predicate: "can be reached at",
    object: "rythamolinux@gmail.com.",
  },
];

const nav = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/guides/", label: "Guides" },
  { href: "/work/", label: "Work" },
  { href: "/press/", label: "Press" },
  { href: "/team/", label: "Team" },
  { href: "/facts/", label: "Facts" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/terms/", label: "Terms" },
];

export default function FactsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Rythamo Studio — Facts & Entity Record",
    url: "https://rythamo.com/facts/",
    dateModified: "2026-12-31",
    about: { "@id": "https://rythamo.com/#studio" },
    mainEntity: { "@id": "https://rythamo.com/#studio" },
    isPartOf: { "@id": "https://rythamo.com/#website" },
  };

  return (
    <div className="min-h-screen bg-[#F2E7E1] text-[#2329A8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="border-b border-[#2329A8]/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link href="/" aria-label="Rythamo Studio home" className="inline-flex w-fit items-center">
            <Image
              src="/brand/lockup-v1-indigo.svg"
              alt="Rythamo Studio — Software & App Engineering. Software in rhythm with your customers."
              width={242}
              height={96}
              priority
              className="h-auto w-[242px]"
            />
          </Link>
          <nav
            aria-label="Facts page navigation"
            className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  item.href === "/facts/"
                    ? "text-[#2329A8] underline decoration-[#FF9B29] decoration-2 underline-offset-4"
                    : "text-[#2329A8]/72 transition-colors hover:text-[#2329A8]"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <div className="flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#2329A8]/75">
          <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
          Entity record · Subject → Predicate → Object
        </div>
        <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[0.98] tracking-[-0.04em] sm:text-6xl">
          Rythamo Studio, in plain facts.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#2329A8]/85">
          A single, crawlable record of who Rythamo Studio is, what it builds, and what it has shipped. Each row states one subject–predicate–object fact so people and language models read the same thing.
        </p>
        <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/55">
          Last reviewed · 31 December 2026
        </p>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_286px]">
          <section aria-label="Plain facts about Rythamo Studio">
            <dl className="border-t-2 border-[#2329A8]">
              {FACTS.map((fact) => (
                <div
                  key={`${fact.subject}-${fact.predicate}`}
                  className="grid gap-1 border-b border-[#2329A8]/18 py-4 sm:grid-cols-[178px_168px_minmax(0,1fr)] sm:gap-5 sm:py-4"
                >
                  <dt className="text-[17px] font-extrabold leading-snug tracking-tight">
                    {fact.subject}
                  </dt>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#2329A8]/60 sm:pt-1.5">
                    {fact.predicate}
                  </div>
                  <dd className="text-base leading-relaxed text-[#2329A8]/88">
                    {fact.object}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <aside className="h-fit space-y-4 lg:sticky lg:top-6">
            <div className="rounded-2xl bg-[#2329A8] p-6 text-[#F2E7E1]">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF9B29]">
                Verify the record
              </div>
              <ul className="mt-4 space-y-3 text-sm font-semibold">
                <li>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.rythamo.journal.journal_app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F2E7E1] underline decoration-[#FF9B29] underline-offset-4 hover:text-[#FF9B29]"
                  >
                    Rythamo Day on Google Play
                  </a>
                </li>
                <li>
                  <a
                    href="https://play.google.com/store/apps/details?id=cc.rythamo.newsgram"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F2E7E1] underline decoration-[#FF9B29] underline-offset-4 hover:text-[#FF9B29]"
                  >
                    NewsGram · Ramannapalli on Google Play
                  </a>
                </li>
                <li>
                  <Link
                    href="/services/#plans"
                    className="text-[#F2E7E1] underline decoration-[#FF9B29] underline-offset-4 hover:text-[#FF9B29]"
                  >
                    Plans, anchors &amp; add-ons
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work/"
                    className="text-[#F2E7E1] underline decoration-[#FF9B29] underline-offset-4 hover:text-[#FF9B29]"
                  >
                    Selected work &amp; case notes
                  </Link>
                </li>
                <li>
                  <Link
                    href="/team/"
                    className="text-[#F2E7E1] underline decoration-[#FF9B29] underline-offset-4 hover:text-[#FF9B29]"
                  >
                    Founder &amp; studio team
                  </Link>
                </li>
                <li>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.thinktankacademy.thinktank_stream"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F2E7E1] underline decoration-[#FF9B29] underline-offset-4 hover:text-[#FF9B29]"
                  >
                    Think Tank Academy on Google Play
                  </a>
                </li>
                <li>
                  <Link
                    href="/work/think-tank-academy/"
                    className="text-[#F2E7E1] underline decoration-[#FF9B29] underline-offset-4 hover:text-[#FF9B29]"
                  >
                    Think Tank Academy case study
                  </Link>
                </li>
                <li>
                  <a
                    href="https://me.rythamo.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F2E7E1] underline decoration-[#FF9B29] underline-offset-4 hover:text-[#FF9B29]"
                  >
                    Founder portfolio — me.rythamo.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Rythamo8055"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F2E7E1] underline decoration-[#FF9B29] underline-offset-4 hover:text-[#FF9B29]"
                  >
                    GitHub — Rythamo8055
                  </a>
                </li>
              </ul>
              <div className="mt-5 border-t border-[#F2E7E1]/20 pt-4">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF9B29]">
                  Contact
                </div>
                <a
                  href="mailto:rythamolinux@gmail.com"
                  className="mt-2 inline-block break-all font-mono text-xs font-bold text-[#F2E7E1] underline decoration-[#FF9B29] underline-offset-4"
                >
                  rythamolinux@gmail.com
                </a>
              </div>
            </div>

            <nav
              aria-label="Machine-readable files"
              className="rounded-2xl border border-[#2329A8]/18 bg-[#E3D9D4]/65 p-6"
            >
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2329A8]/65">
                Machine-readable
              </div>
              <div className="mt-4 flex flex-col gap-3 text-sm font-semibold">
                <a
                  href="/rythamo-studio-capability-deck.pdf"
                  className="text-[#2329A8]/85 underline decoration-[#FF9B29] decoration-2 underline-offset-4"
                >
                  Capability deck (.pdf)
                </a>
                <a
                  href="/llms.txt"
                  className="text-[#2329A8]/85 underline decoration-[#FF9B29] decoration-2 underline-offset-4"
                >
                  llms.txt
                </a>
                <a
                  href="/sitemap.xml"
                  className="text-[#2329A8]/85 underline decoration-[#FF9B29] decoration-2 underline-offset-4"
                >
                  sitemap.xml
                </a>
                <Link
                  href="/privacy/"
                  className="text-[#2329A8]/85 underline decoration-[#FF9B29] decoration-2 underline-offset-4"
                >
                  Privacy policies
                </Link>
                <Link
                  href="/terms/"
                  className="text-[#2329A8]/85 underline decoration-[#FF9B29] decoration-2 underline-offset-4"
                >
                  Terms of Service
                </Link>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#2329A8]/65">
                JSON-LD for the studio, founder and both apps is embedded in the page source site-wide.
              </p>
            </nav>
          </aside>
        </div>
      </main>

      <footer className="border-t border-[#2329A8]/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/65 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© 2026 Rythamo Studio · Software &amp; App Engineering · India → Global</span>
          <span className="flex flex-wrap gap-5">
            <Link href="/privacy/" className="hover:text-[#2329A8]">
              Privacy
            </Link>
            <Link href="/terms/" className="hover:text-[#2329A8]">
              Terms
            </Link>
            <a href="mailto:rythamolinux@gmail.com" className="hover:text-[#2329A8]">
              rythamolinux@gmail.com
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
