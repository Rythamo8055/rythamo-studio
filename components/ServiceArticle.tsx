import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import ContentShell from '@/components/ContentShell';
import FaqBlocks from '@/components/FaqBlocks';
import JsonLd from '@/components/JsonLd';
import ProseSections from '@/components/ProseSections';
import type { ServicePageData } from '@/lib/service-pages';

export default function ServiceArticle({ data }: { data: ServicePageData }) {
  const pageUrl = `https://rythamo.qzz.io${data.path}`;
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services/' },
    { label: data.crumbLabel },
  ];

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${data.title} | Rythamo Studio`,
      description: data.description,
      isPartOf: { '@id': 'https://rythamo.qzz.io/#website' },
      about: { '@id': data.serviceId },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'Service',
      '@id': data.serviceId,
      name: data.serviceName,
      serviceType: data.serviceType,
      description: data.serviceDescription,
      url: pageUrl,
      provider: {
        '@type': 'ProfessionalService',
        '@id': 'https://rythamo.qzz.io/#studio',
        name: 'Rythamo Studio',
        url: 'https://rythamo.qzz.io',
      },
      areaServed: ['India', 'Global'],
      offers: data.serviceOffers,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://rythamo.qzz.io/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: 'https://rythamo.qzz.io/services/',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: data.crumbLabel,
          item: pageUrl,
        },
      ],
    },
  ];

  if (data.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: data.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  const jsonLd = { '@context': 'https://schema.org', '@graph': graph };

  return (
    <ContentShell breadcrumbs={breadcrumbs}>
      <JsonLd data={jsonLd} />
      <article>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <header className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
              <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
              {data.eyebrow}
            </div>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-[3.45rem]">
              {data.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#2329A8]/84">
              {data.lede}
            </p>
          </header>

          <aside className="rounded-[1.75rem] bg-[#2329A8] p-6 text-[#F2E7E1] sm:p-7 lg:col-span-5">
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#FF9B29]">
              Starting anchor
            </div>
            <div className="mt-3 text-3xl font-black leading-none tracking-[-0.03em] sm:text-[2.35rem]">
              {data.pricePrimary}
            </div>
            {data.priceSecondary ? (
              <div className="mt-2 text-lg font-extrabold tracking-tight">{data.priceSecondary}</div>
            ) : null}
            <div className="mt-3 inline-flex rounded-md bg-[#FF9B29] px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#2329A8]">
              {data.priceIntl}
            </div>
            <p className="mt-4 border-t border-[#F2E7E1]/20 pt-4 text-xs font-medium leading-relaxed text-[#F2E7E1]/78">
              {data.priceNote}
            </p>
            <Link
              href="/services/#plans"
              className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-[#FF9B29] underline underline-offset-4 hover:text-[#F2E7E1]"
            >
              <span>Compare all three plans</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </aside>
        </div>

        <div className="mt-8 max-w-4xl rounded-[1.75rem] border-2 border-[#2329A8]/18 bg-[#2329A8]/5 p-6 sm:p-7">
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/65">
            Short answer
          </div>
          <h2 className="mt-2.5 text-2xl font-extrabold leading-tight tracking-tight sm:text-[2rem]">
            {data.shortAnswerHeading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#2329A8]/88 sm:text-[17px]">
            {data.shortAnswer}
          </p>
        </div>

        <ProseSections sections={data.sections} />

        <FaqBlocks items={data.faqs} heading={`${data.crumbLabel}: questions people ask first`} />

        {data.sources && data.sources.length > 0 ? (
          <section aria-labelledby="sources-heading" className="mt-14 border-t border-[#2329A8]/20 pt-8">
            <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
              <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
              Primary sources
            </div>
            <h2 id="sources-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Official documentation behind these details
            </h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {data.sources.map((source) => (
                <li key={source.href} className="rounded-2xl border-2 border-[#2329A8]/16 bg-[#2329A8]/5 p-4">
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 text-[15px] font-extrabold leading-snug text-[#2329A8] underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#161968]"
                  >
                    <span>{source.label}</span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" />
                  </a>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#2329A8]/72">
                    {source.note}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section aria-labelledby="related-heading" className="mt-12 border-t border-[#2329A8]/20 pt-8">
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
            <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
            Related pages
          </div>
          <h2 id="related-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            Keep reading
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.related.map((item) => (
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
              Next step
            </div>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Start with a 20-minute Rhythm Call.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#F2E7E1]/80 sm:text-base">
              We map the one workflow worth fixing first, then send a one-page Blueprint with fixed
              scope, timeline and price.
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
