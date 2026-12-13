import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rythamo Studio",
    short_name: "Rythamo",
    description:
      "Rythamo Studio builds custom mobile apps, fast Next.js websites, and Material 3 Expressive design systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#F2E7E1",
    theme_color: "#2329A8",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
