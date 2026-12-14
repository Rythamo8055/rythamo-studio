import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = "https://rythamo.qzz.io";
  return [
    { url: `${site}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${site}/services/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${site}/work/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${site}/team/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
  ];
}
