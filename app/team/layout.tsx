import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio Team",
  description:
    "Meet Vishnu Vardhan M (Rythamo) and the Rythamo Studio engineering bench building mobile apps, websites, and M3 Expressive product systems.",
  alternates: {
    canonical: "/team/",
  },
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
