import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download, Mail } from 'lucide-react';
import ContentShell from '@/components/ContentShell';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Press & Media Kit',
  description:
    'Rythamo Studio press kit: boilerplate, founder bio, app facts, official brand assets, screenshots, press notes and media contact (rythamolinux@gmail.com).',
  alternates: { canonical: '/press/' },
  openGraph: {
    title: 'Press & Media Kit | Rythamo Studio',
    description:
      'Boilerplate, founder bio, app facts, brand assets, screenshots and press notes for Rythamo Studio.',
    url: 'https://rythamo.com/press/',
    siteName: 'Rythamo Studio',
    type: 'website',
    images: [
      {
        url: 'https://rythamo.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Rythamo Studio — Press & Media Kit',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Press & Media Kit | Rythamo Studio',
    description:
      'Boilerplate, founder bio, app facts, brand assets and press notes for Rythamo Studio.',
    images: ['https://rythamo.com/og-image.png'],
  },
};

const QUICK_FACTS = [
  { label: 'Official name', value: 'Rythamo Studio' },
  { label: 'Descriptor', value: 'Software & App Engineering' },
  { label: 'Tagline', value: 'Software in rhythm with your customers.' },
  { label: 'Founder', value: 'Vishnu Vardhan M — Founder & Lead Engineer' },
  { label: 'Base', value: 'India → Global' },
  { label: 'Spelling', value: 'Rythamo — never “Rythmo”' },
];

const BOILERPLATES = [
  {
    label: '50-word boilerplate',
    words: 50,
    text: 'Rythamo Studio is a software and app engineering studio in India building custom mobile apps, Next.js websites and web platforms for growing businesses in India and globally. It ships Flutter and Kotlin Android apps, backend systems and Material 3 Expressive interfaces — from Blueprint to Google Play launch and care.',
  },
  {
    label: '100-word boilerplate',
    words: 100,
    text: 'Rythamo Studio is a software and app engineering studio in India, working with growing businesses in India and globally. It builds custom mobile apps in Flutter and Kotlin, fast Next.js websites and web platforms, and backend systems. Every engagement starts with a free Rhythm Call, paid Rhythm Audit and one-page Blueprint that fixes scope, timeline and price before work begins. It has published Rythamo Day, a local-first journal, and NewsGram · Ramannapalli, community news app, on Google Play, and delivered a production EdTech mobile app for a paying client. Website Launch starts from ₹1,00,000 ($2,500); Custom Build from ₹2,00,000 ($6,000).',
  },
];

const PRESS_NOTES = [
  {
    id: 'rythamo-day',
    kicker: 'Press note · Rythamo Day',
    headline: 'Rythamo Studio’s Rythamo Day brings a private, local-first journal to Android',
    paragraphs: [
      'Rythamo Studio has released Rythamo Day, a private daily journal for Android, on Google Play. Entries stay on the device: there is no account, no cloud storage and no server copy of the journal.',
      'Rythamo Day offers daily prompts, mood tracking, streaks, history, custom avatars and Catppuccin themes. The app is built with Flutter and published on Google Play by Rythamo Studio.',
    ],
    quote:
      '“A journal is one of the most personal things on a phone, so Rythamo Day is built to keep every entry on the device — no account, no cloud copy,” said Vishnu Vardhan M, Founder & Lead Engineer at Rythamo Studio.',
    links: [
      { label: 'Rythamo Day on Google Play', href: 'https://play.google.com/store/apps/details?id=com.rythamo.journal.journal_app', external: true },
      { label: 'Rythamo Day case study', href: '/work/rythamo-day/', external: false },
      { label: 'Privacy policy', href: '/privacy/rythamo-day/', external: false },
    ],
  },
  {
    id: 'newsgram',
    kicker: 'Press note · NewsGram · Ramannapalli',
    headline: 'NewsGram · Ramannapalli brings village news and announcements into one Android app',
    paragraphs: [
      'Rythamo Studio has released NewsGram · Ramannapalli, a community news app for Ramannapalli, on Google Play. Residents read local updates, announcements and community posts in one Android app while the editorial team publishes broadcasts and manages posts.',
      'The app uses Firebase Authentication, Cloud Firestore, Firebase Cloud Messaging and Cloudflare R2. Its privacy policy explains what data is collected and how users can request account deletion.',
    ],
    quote:
      '“NewsGram gives Ramannapalli residents one Android app for local updates, announcements and community posts, with an editorial team able to publish and manage them,” said Vishnu Vardhan M, Founder & Lead Engineer at Rythamo Studio.',
    links: [
      { label: 'NewsGram · Ramannapalli on Google Play', href: 'https://play.google.com/store/apps/details?id=cc.rythamo.newsgram', external: true },
      { label: 'NewsGram case study', href: '/work/newsgram/', external: false },
      { label: 'Privacy policy & account deletion', href: '/privacy/newsgram/', external: false },
    ],
  },
];

export default function PressPage() {
  const pressUrl = 'https://rythamo.com/press/';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pressUrl}#page`,
        url: pressUrl,
        name: 'Press & Media Kit | Rythamo Studio',
        description:
          'Rythamo Studio press kit: boilerplate, founder bio, app facts, official brand assets, screenshots, press notes and media contact.',
        isPartOf: { '@id': 'https://rythamo.com/#website' },
        about: { '@id': 'https://rythamo.com/#studio' },
        mainEntity: { '@id': `${pressUrl}#items` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ItemList',
        '@id': `${pressUrl}#items`,
        name: 'Rythamo Studio press notes',
        itemListElement: PRESS_NOTES.map((note, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: note.headline,
          url: `${pressUrl}#${note.id}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pressUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rythamo.com/' },
          { '@type': 'ListItem', position: 2, name: 'Press', item: pressUrl },
        ],
      },
    ],
  };

  return (
    <ContentShell breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Press' }]}>
      <JsonLd data={jsonLd} />

      <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
        <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
        Press &amp; media kit
      </div>
      <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.02] tracking-[-0.035em] sm:text-6xl">
        Rythamo Studio press kit.
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#2329A8]/84 sm:text-xl">
        Boilerplate, founder bio, app facts, official brand assets and press notes for media and
        partners. Use the official artwork unaltered and keep the spelling <strong>Rythamo</strong>.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="/rythamo-studio-capability-deck.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="m3-btn-primary inline-flex min-h-[46px] items-center gap-2 bg-[#2329A8] px-5 text-sm font-extrabold text-[#F2E7E1] hover:bg-[#FF9B29] hover:text-[#161968]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Capability deck (.pdf)</span>
        </a>
        <a
          href="/press/rythamo-studio-press-assets.zip"
          download
          className="m3-btn-primary inline-flex min-h-[46px] items-center gap-2 bg-[#FF9B29] px-5 text-sm font-extrabold text-[#161968] hover:bg-[#FFFFFF]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download press assets (.zip)</span>
        </a>
        <a
          href={pressUrl + 'rythamo-studio-press-kit.txt'}
          className="m3-btn-outlined inline-flex min-h-[46px] items-center gap-2 border-2 border-[#2329A8]/30 px-5 text-sm font-bold text-[#2329A8] hover:border-[#2329A8] hover:bg-[#2329A8]/5"
        >
          <span>Press kit (.txt)</span>
        </a>
        <a
          href="mailto:rythamolinux@gmail.com?subject=Rythamo%20Studio%20media%20request"
          className="m3-btn-outlined inline-flex min-h-[46px] items-center gap-2 border-2 border-[#2329A8]/30 px-5 text-sm font-bold text-[#2329A8] hover:border-[#2329A8] hover:bg-[#2329A8]/5"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>rythamolinux@gmail.com</span>
        </a>
      </div>

      <section aria-labelledby="facts-heading" className="mt-12 border-t-2 border-[#2329A8] pt-8">
        <h2 id="facts-heading" className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          Quick facts
        </h2>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_FACTS.map((fact) => (
            <div key={fact.label} className="rounded-2xl border-2 border-[#2329A8]/16 bg-[#2329A8]/5 p-4">
              <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/60">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-[15px] font-extrabold leading-snug">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="boilerplate-heading" className="mt-12 border-t border-[#2329A8]/20 pt-8">
        <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
          <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
          Copy for publication
        </div>
        <h2 id="boilerplate-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          Boilerplate &amp; founder bio
        </h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {BOILERPLATES.map((item) => (
            <div key={item.label} className="rounded-2xl border-2 border-[#2329A8]/18 p-5 sm:p-6">
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/60">
                {item.label}
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#2329A8]/88">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border-2 border-[#2329A8]/18 p-5 sm:p-6">
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/60">
              Founder bio — 25 words
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-[#2329A8]/88">
              Vishnu Vardhan M is Founder &amp; Lead Engineer at Rythamo Studio, building custom mobile
              apps and web platforms for growing businesses in India and worldwide.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-[#2329A8]/18 p-5 sm:p-6">
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/60">
              Founder bio — 50 words
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-[#2329A8]/88">
              Vishnu Vardhan M (Rythamo) is Founder &amp; Lead Engineer at Rythamo Studio. He leads
              scoping, Flutter and Kotlin app engineering, Next.js web platforms, and FastAPI backends.
              The studio has published Rythamo Day and NewsGram · Ramannapalli on Google Play, and
              delivered a production EdTech mobile app for a paying client.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="apps-heading" className="mt-12 border-t border-[#2329A8]/20 pt-8">
        <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
          <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
          App facts
        </div>
        <h2 id="apps-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          Live on Google Play
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border-2 border-[#2329A8]/18 p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <Image
                src="/projects/rythamo-day-logo.webp"
                alt="Rythamo Day app icon"
                width={56}
                height={56}
                className="h-14 w-14 flex-none rounded-xl"
              />
              <div>
                <h3 className="text-lg font-extrabold leading-tight tracking-tight">Rythamo Day</h3>
                <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#2329A8]/60">
                  Android · Flutter · Live on Google Play
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#2329A8]/84">
              A private, local-first daily journal. Daily prompts, mood tracking, streaks, history,
              custom avatars and Catppuccin themes. Entries stay on the device: no account, no cloud
              storage and no server copy of the journal.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold">
              <a
                href="https://play.google.com/store/apps/details?id=com.rythamo.journal.journal_app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
              >
                Google Play
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link href="/work/rythamo-day/" className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]">
                Case study
              </Link>
              <Link href="/privacy/rythamo-day/" className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]">
                Privacy policy
              </Link>
            </div>
          </article>

          <article className="rounded-2xl border-2 border-[#2329A8]/18 p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <Image
                src="/projects/newsgram-logo.webp"
                alt="NewsGram · Ramannapalli app icon"
                width={56}
                height={56}
                className="h-14 w-14 flex-none rounded-xl"
              />
              <div>
                <h3 className="text-lg font-extrabold leading-tight tracking-tight">
                  NewsGram · Ramannapalli
                </h3>
                <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#2329A8]/60">
                  Android · Community news · Live on Google Play
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#2329A8]/84">
              A community news app for Ramannapalli. Residents read local updates, announcements and
              community posts in one app while the editorial team publishes broadcasts and manages
              posts. Built with Firebase Authentication, Cloud Firestore, Firebase Cloud Messaging and
              Cloudflare R2.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold">
              <a
                href="https://play.google.com/store/apps/details?id=cc.rythamo.newsgram"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
              >
                Google Play
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link href="/work/newsgram/" className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]">
                Case study
              </Link>
              <Link href="/privacy/newsgram/" className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]">
                Privacy policy
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="assets-heading" className="mt-12 border-t border-[#2329A8]/20 pt-8">
        <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
          <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
          Brand &amp; product assets
        </div>
        <h2 id="assets-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          Official logos and real screenshots
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#2329A8]/78">
          Use the official lockups unaltered; do not recolour, stretch or rebuild them. Keep{' '}
          <strong>Rythamo Studio</strong>, <strong>Software &amp; App Engineering</strong> and{' '}
          <strong>Software in rhythm with your customers.</strong> intact.
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border-2 border-[#2329A8]/18 p-5 sm:p-6 lg:col-span-5">
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/60">
              Official lockups
            </div>
            <div className="mt-4 rounded-xl bg-[#2329A8] p-4">
              <Image
                src="/brand/lockup-v2-indigo.svg"
                alt="Rythamo Studio official lockup V2"
                width={430}
                height={170}
                className="h-auto w-full"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold">
              <a
                href="/brand/lockup-v1-indigo.svg"
                download
                className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
              >
                Lockup V1 (SVG)
              </a>
              <a
                href="/brand/lockup-v2-indigo.svg"
                download
                className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
              >
                Lockup V2 (SVG)
              </a>
              <a
                href="/icon-512.png"
                download
                className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
              >
                Studio icon (PNG 512)
              </a>
              <a
                href="/og-image.png"
                download
                className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
              >
                OG image (PNG 1200×630)
              </a>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-[#2329A8]/18 p-5 sm:p-6 lg:col-span-7">
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/60">
              Rythamo Day screenshots
            </div>
            <div className="mt-4 flex flex-wrap items-end gap-4">
              <div>
                <Image
                  src="/projects/rythamo-day-shot-1.webp"
                  alt="Rythamo Day app screenshot 1"
                  width={136}
                  height={295}
                  className="h-auto w-[136px] rounded-xl border border-[#2329A8]/15"
                />
              </div>
              <div>
                <Image
                  src="/projects/rythamo-day-shot-2.webp"
                  alt="Rythamo Day app screenshot 2"
                  width={136}
                  height={295}
                  className="h-auto w-[136px] rounded-xl border border-[#2329A8]/15"
                />
              </div>
              <div className="min-w-[180px] flex-1 text-xs leading-relaxed text-[#2329A8]/72">
                Real Rythamo Day app captures (273×592 each). Studio and app icons are included in the
                press asset pack. More product screenshots are available on request.
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold">
              <a
                href="/projects/rythamo-day-shot-1.webp"
                download
                className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
              >
                Screenshot 1 (WebP)
              </a>
              <a
                href="/projects/rythamo-day-shot-2.webp"
                download
                className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
              >
                Screenshot 2 (WebP)
              </a>
              <a
                href="/projects/rythamo-day-logo.webp"
                download
                className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
              >
                Rythamo Day icon
              </a>
              <a
                href="/projects/newsgram-logo.webp"
                download
                className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
              >
                NewsGram icon
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="notes-heading" className="mt-12 border-t border-[#2329A8]/20 pt-8">
        <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
          <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
          Press notes
        </div>
        <h2 id="notes-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          Canonical notes for the record
        </h2>
        <div className="mt-6 grid gap-6">
          {PRESS_NOTES.map((note) => (
            <article
              key={note.id}
              id={note.id}
              className="scroll-mt-24 rounded-[1.75rem] border-2 border-[#2329A8]/20 bg-[#F2E7E1] p-6 sm:p-8"
            >
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/60">
                {note.kicker}
              </div>
              <h3 className="mt-3 max-w-3xl text-2xl font-extrabold leading-tight tracking-tight sm:text-[2rem]">
                {note.headline}
              </h3>
              {note.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-4 max-w-3xl text-[15.5px] leading-relaxed text-[#2329A8]/86">
                  {paragraph}
                </p>
              ))}
              <blockquote className="mt-5 max-w-3xl border-l-4 border-[#FF9B29] pl-4 text-[15.5px] font-semibold italic leading-relaxed text-[#2329A8]/90">
                {note.quote}
              </blockquote>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold">
                {note.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </div>
              <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.1em] leading-relaxed text-[#2329A8]/55">
                Media contact: rythamolinux@gmail.com · Boilerplate and founder bio above · Asset pack available in this press kit.
              </p>
            </article>
          ))}
        </div>
      </section>

      <aside className="mt-12 flex flex-col justify-between gap-6 rounded-[2rem] bg-[#2329A8] p-6 text-[#F2E7E1] sm:p-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF9B29]">
            Media contact
          </div>
          <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            Interviews, product details or founder headshot
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#F2E7E1]/80 sm:text-base">
            Email rythamolinux@gmail.com and we will reply with what you need. Please keep the spelling
            Rythamo Studio and the descriptor Software &amp; App Engineering.
          </p>
        </div>
        <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
          <a
            href="mailto:rythamolinux@gmail.com?subject=Press%20request%20for%20Rythamo%20Studio"
            className="m3-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#FF9B29] px-5 text-sm font-extrabold text-[#161968] hover:bg-[#FFFFFF]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email media contact</span>
          </a>
          <Link
            href="/services/#plans"
            className="m3-btn-outlined inline-flex min-h-[46px] items-center justify-center gap-2 border-2 border-[#F2E7E1]/45 px-5 text-sm font-bold text-[#F2E7E1] hover:border-[#FF9B29] hover:text-[#FF9B29]"
          >
            <span>Plans &amp; anchors</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </ContentShell>
  );
}
