import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GuideArticle from '@/components/GuideArticle';
import { GUIDES, getGuide } from '@/lib/guides';

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  const url = `https://rythamo.qzz.io/guides/${guide.slug}/`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}/` },
    openGraph: {
      title: `${guide.title} | Rythamo Studio`,
      description: guide.description,
      url,
      siteName: 'Rythamo Studio',
      type: 'article',
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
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
      title: `${guide.title} | Rythamo Studio`,
      description: guide.description,
      images: ['https://rythamo.qzz.io/og-image.png'],
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return <GuideArticle guide={guide} />;
}
