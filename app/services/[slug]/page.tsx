import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceArticle from '@/components/ServiceArticle';
import { SERVICE_PAGES, getServicePage } from '@/lib/service-pages';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getServicePage(slug);
  if (!data) return {};

  const url = `https://rythamo.qzz.io${data.path}`;
  return {
    title: data.seoTitle,
    description: data.description,
    alternates: { canonical: data.path },
    openGraph: {
      title: `${data.seoTitle} | Rythamo Studio`,
      description: data.description,
      url,
      siteName: 'Rythamo Studio',
      type: 'website',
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
      title: `${data.seoTitle} | Rythamo Studio`,
      description: data.description,
      images: ['https://rythamo.qzz.io/og-image.png'],
    },
  };
}

export default async function ServiceDetailRoute({ params }: ServicePageProps) {
  const { slug } = await params;
  const data = getServicePage(slug);
  if (!data) notFound();

  return <ServiceArticle data={data} />;
}
