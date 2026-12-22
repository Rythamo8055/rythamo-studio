import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudyArticle from '@/components/CaseStudyArticle';
import { CASE_STUDIES, getCaseStudy } from '@/lib/case-studies';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const url = `https://rythamo.qzz.io/work/${study.slug}/`;
  return {
    title: study.title,
    description: study.description,
    alternates: { canonical: `/work/${study.slug}/` },
    openGraph: {
      title: `${study.title} | Rythamo Studio`,
      description: study.description,
      url,
      siteName: 'Rythamo Studio',
      type: 'article',
      images: [
        {
          url: 'https://rythamo.qzz.io/og-image.png',
          width: 1200,
          height: 630,
          alt: 'Rythamo Studio — Software & App Engineering',
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${study.title} | Rythamo Studio`,
      description: study.description,
      images: ['https://rythamo.qzz.io/og-image.png'],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return <CaseStudyArticle study={study} />;
}
