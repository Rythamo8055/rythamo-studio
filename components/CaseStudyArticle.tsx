import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import ContentShell from '@/components/ContentShell';
import FaqBlocks from '@/components/FaqBlocks';
import JsonLd from '@/components/JsonLd';
import ProseSections from '@/components/ProseSections';
import type { CaseStudy } from '@/lib/case-studies';

export default function CaseStudyArticle({ study }: { study: CaseStudy }) {
  const pageUrl = `https://rythamo.com/work/${study.slug}/`;
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work/' },
    { label: study.shortTitle },
  ];

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${study.title} | Rythamo Studio`,
      description: study.description,
      isPartOf: { '@id': 'https://rythamo.com/#website' },
      about: { '@id': study.aboutId },
      mainEntity: { '@id': study.aboutId },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rythamo.com/' },
        { '@type': 'ListItem', position: 2, name: 'Work', item: 'https://rythamo.com/work/' },
        { '@type': 'ListItem', position: 3, name: study.shortTitle, item: pageUrl },
      ],
    },
  ];

  if (study.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: study.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }

  const jsonLd = { '@context': 'https://schema.org', '@graph': graph };

  return (
    <ContentShell breadcrumbs={breadcrumbs}>
      <JsonLd data={jsonLd} />
      <article>
        <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
          <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
          {study.eyebrow}
        </div>
        <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.02] tracking-[-0.035em] sm:text-6xl">
          {study.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#2329A8]/84 sm:text-xl">
          {study.lede}
        </p>

        {(study.logo || study.playStoreUrl) && (
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {study.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={study.logo}
                alt={`${study.shortTitle} app icon`}
                className="h-14 w-14 rounded-2xl border-2 border-[#2329A8]/18 bg-white object-cover shadow-sm"
              />
            )}
            {study.playStoreUrl && (
              <a
                href={study.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="m3-btn-primary inline-flex min-h-[46px] items-center gap-2 bg-[#2329A8] px-5 text-sm font-extrabold text-[#F2E7E1] hover:bg-[#FF9B29] hover:text-[#161968]"
              >
                <span>Open on Google Play</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {study.facts.map((fact) => (
            <div key={fact.label} className="rounded-2xl border-2 border-[#2329A8]/16 bg-[#2329A8]/5 p-4">
              <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/60">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-sm font-extrabold leading-snug">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {study.screenshots && study.screenshots.length > 0 && (
          <section aria-label={`${study.shortTitle} app screenshots`} className="mt-8">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/68">
              Play Store screenshots
            </div>
            <div className="mt-3 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {study.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-2xl border-2 border-[#2329A8]/18 bg-[#161968] shadow-md"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="h-auto w-full object-cover"
                  />
                </figure>
              ))}
            </div>
          </section>
        )}

        <div className="mt-8 max-w-4xl rounded-[1.75rem] bg-[#2329A8] p-6 text-[#F2E7E1] sm:p-8">
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF9B29]">
            Short answer
          </div>
          <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-[2rem]">
            {study.shortAnswerHeading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#F2E7E1]/88 sm:text-[17px]">
            {study.shortAnswer}
          </p>
        </div>

        <ProseSections sections={study.sections} />

        <FaqBlocks items={study.faqs} heading="Questions about this app" />

        <section aria-labelledby="sources-heading" className="mt-14 border-t border-[#2329A8]/20 pt-8">
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
            <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
            Verify the facts
          </div>
          <h2 id="sources-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            Sources and official links
          </h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {study.sources.map((source) => (
              <li key={source.href} className="rounded-2xl border-2 border-[#2329A8]/16 bg-[#2329A8]/5 p-4">
                {source.href.startsWith('/') ? (
                  <Link
                    href={source.href}
                    className="inline-flex items-start gap-2 text-[15px] font-extrabold leading-snug text-[#2329A8] underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
                  >
                    <span>{source.label}</span>
                    <ArrowRight className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" />
                  </Link>
                ) : (
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 text-[15px] font-extrabold leading-snug text-[#2329A8] underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
                  >
                    <span>{source.label}</span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" />
                  </a>
                )}
                <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#2329A8]/72">
                  {source.note}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="related-heading" className="mt-12 border-t border-[#2329A8]/20 pt-8">
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
            <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
            Related pages
          </div>
          <h2 id="related-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            Keep reading
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {study.related.map((item) => (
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
                <ArrowRight className="h-4 w-4 text-[#FF9B29] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        <aside className="mt-12 flex flex-col justify-between gap-6 rounded-[2rem] bg-[#2329A8] p-6 text-[#F2E7E1] sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF9B29]">
              Build something similar
            </div>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Have one workflow worth turning into an app?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#F2E7E1]/80 sm:text-base">
              Start with a free 20-minute Rhythm Call. We map the workflow and send a one-page Blueprint
              with fixed scope, timeline and price.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
            <Link
              href="/services/#plans"
              className="m3-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#FF9B29] px-5 text-sm font-extrabold text-[#161968] hover:bg-[#FFFFFF]"
            >
              <span>See plans &amp; anchors</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="mailto:rythamolinux@gmail.com"
              className="m3-btn-outlined inline-flex min-h-[46px] items-center justify-center gap-2 border-2 border-[#F2E7E1]/45 px-5 text-sm font-bold text-[#F2E7E1] hover:border-[#FF9B29] hover:text-[#FF9B29]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email the studio</span>
            </a>
          </div>
        </aside>
      </article>
    </ContentShell>
  );
}
