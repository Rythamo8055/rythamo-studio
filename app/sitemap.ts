import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = "https://rythamo.com";
  return [
    { url: `${site}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${site}/services/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${site}/services/mobile-apps/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: `${site}/services/web-platforms/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: `${site}/services/rhythm-care/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: `${site}/guides/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.85 },
    { url: `${site}/guides/custom-app-cost-india/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/guides/play-store-launch-checklist/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/guides/flutter-vs-kotlin-for-small-business-apps/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/guides/nextjs-website-cost-and-timeline/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/work/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${site}/work/think-tank-academy/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/work/rythamo-day/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.75 },
    { url: `${site}/work/newsgram/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.75 },
    { url: `${site}/team/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: `${site}/press/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.65 },
    { url: `${site}/facts/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${site}/privacy/`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.35 },
    { url: `${site}/privacy/rythamo-day/`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: `${site}/privacy/newsgram/`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: `${site}/terms/`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
