import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ContentShell from '@/components/ContentShell';
import JsonLd from '@/components/JsonLd';
import { GUIDES } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Guides & Case Studies',
  description:
    'Plain, cited guides from Rythamo Studio on custom app cost in India, Google Play launches, Flutter vs Kotlin and Next.js websites — plus shipped app case studies.',
  alternates: { canonical: '/guides/' },
  openGraph: {
    title: 'Guides & Case Studies | Rythamo Studio',
    description:
      'Answer-first guides on app cost, Play Store launches, Flutter vs Kotlin and Next.js websites, plus case studies of apps live on Google Play.',
    url: 'https://rythamo.qzz.io/guides/',
    siteName: 'Rythamo Studio',
    type: 'website',
    images: [
      {
        url: 'https://rythamo.qzz.io/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Rythamo Studio — Guides & Case Studies',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guides & Case Studies | Rythamo Studio',
    description:
      'Answer-first guides on app cost, Play Store launches, Flutter vs Kotlin and Next.js websites.',
    images: ['https://rythamo.qzz.io/og-image.png'],
  },
};

const CASE_STUDIES = [
  {
    href: '/work/rythamo-day/',
    label: 'Rythamo Day — local-first Flutter journal',
    note: 'Private, on-device journal built with Flutter and live on Google Play. No account, no cloud copy.',
  },
  {
    href: '/work/newsgram/',
    label: 'NewsGram · Ramannapalli — community news app',
    note: 'Local updates, announcements and community posts in one Android app, live on Google Play.',
  },
];

const CORE_PAGES = [
  {
    href: '/services/mobile-apps/',
    label: 'Custom Mobile Apps',
    note: 'Pillar page: platform choice, scope, launch and Play listing pack.',
  },
  {
    href: '/services/web-platforms/',
    label: 'Next.js Web Platforms',
    note: 'Pillar page: fast custom websites, web apps and AI-search foundations.',
  },
  {
    href: '/services/rhythm-care/',
    label: 'Rhythm Care',
    note: 'Optional monthly maintenance and improvements after launch.',
  },
  {
    href: '/services/#plans',
    label: 'Plans & starting anchors',
    note: 'Website Launch, Custom Build and Rhythm Care side by side.',
  },
];

export default function GuidesHubPage() {
  const guideUrl = 'https://rythamo.qzz.io/guides/';
  const caseStudies = CASE_STUDIES.map((item) => ({
    '@type': 'ListItem',
    url: `https://rythamo.qzz.io${item.href}`,
    name: item.label,
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${guideUrl}#page`,
        url: guideUrl,
        name: 'Guides & Case Studies | Rythamo Studio',
        description:
          'Answer-first guides on app cost, Play Store launches, Flutter vs Kotlin and Next.js websites, plus shipped app case studies.',
        isPartOf: { '@id': 'https://rythamo.qzz.io/#website' },
        about: { '@id': 'https://rythamo.qzz.io/#studio' },
        mainEntity: { '@id': `${guideUrl}#items` },
      },
      {
        '@type': 'ItemList',
        '@id': `${guideUrl}#items`,
        name: 'Rythamo Studio guides and case studies',
        itemListElement: [
          ...GUIDES.map((guide) => ({
            '@type': 'ListItem',
            url: `https://rythamo.qzz.io/guides/${guide.slug}/`,
            name: guide.title,
          })),
          ...caseStudies,
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${guideUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rythamo.qzz.io/' },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: guideUrl },
        ],
      },
    ],
  };

  return (
    <ContentShell
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Guides' }]}
    >
      <JsonLd data={jsonLd} />

      <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
        <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
        Guides &amp; field notes
      </div>
      <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.02] tracking-[-0.035em] sm:text-6xl">
        Plain answers for growing businesses.
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#2329A8]/84 sm:text-xl">
        Cited guides on app cost, Google Play launches, Flutter vs Kotlin and Next.js websites — plus
        case studies of products we have shipped.
      </p>

      <div className="mt-8 max-w-4xl rounded-[1.75rem] bg-[#2329A8] p-6 text-[#F2E7E1] sm:p-8">
        <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF9B29]">
          Short answer
        </div>
        <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-[2rem]">
          What will I find in Rythamo Studio’s guides?
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#F2E7E1]/88 sm:text-[17px]">
          Plain, cited guides on custom app cost, Google Play launches, Flutter vs Kotlin and Next.js
          websites, plus case studies of shipped products. Every guide states a direct answer first,
          cites primary documentation and links to the plan or scope that delivers it.
        </p>
      </div>

      <section aria-labelledby="guides-list-heading" className="mt-14 border-t-2 border-[#2329A8] pt-8">
        <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
          <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
          All guides
        </div>
        <h2 id="guides-list-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          Start with the question you are asking
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {GUIDES.map((guide, index) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}/`}
              className="group flex flex-col justify-between gap-5 rounded-[1.75rem] border-2 border-[#2329A8]/20 bg-[#F2E7E1] p-6 transition-colors hover:border-[#2329A8] hover:bg-[#2329A8]/5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/60">
                  <span>Guide {String(index + 1).padStart(2, '0')}</span>
                  <span>Updated 23 Dec 2026</span>
                </div>
                <h3 className="mt-3 text-xl font-extrabold leading-snug tracking-tight sm:text-2xl">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2329A8]/78">{guide.description}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#2329A8]">
                Read the guide
                <ArrowRight className="h-4 w-4 text-[#FF9B29] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="case-studies-heading" className="mt-14 border-t border-[#2329A8]/20 pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
              <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
              Case studies
            </div>
            <h2 id="case-studies-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Shipped apps, in plain detail
            </h2>
          </div>
          <Link
            href="/work/"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#2329A8]/72 hover:text-[#2329A8]"
          >
            <span>All selected work</span>
            <ArrowRight className="h-4 w-4 text-[#FF9B29]" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {CASE_STUDIES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border-2 border-[#2329A8]/20 p-5 transition-colors hover:border-[#2329A8] hover:bg-[#2329A8]/5"
            >
              <h3 className="text-lg font-extrabold leading-snug tracking-tight">{item.label}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2329A8]/78">{item.note}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                Read case study
                <ArrowRight className="h-3.5 w-3.5 text-[#FF9B29] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="core-pages-heading" className="mt-14 border-t border-[#2329A8]/20 pt-8">
        <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
          <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
          Services &amp; plans
        </div>
        <h2 id="core-pages-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          The scopes behind the guides
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_PAGES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between gap-4 rounded-2xl border-2 border-[#2329A8]/20 p-4 transition-colors hover:border-[#2329A8] hover:bg-[#2329A8]/5"
            >
              <span>
                <span className="block text-[15px] font-extrabold leading-snug">{item.label}</span>
                <span className="mt-1.5 block text-xs font-medium leading-relaxed text-[#2329A8]/72">
                  {item.note}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#FF9B29]" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </ContentShell>
  );
}
