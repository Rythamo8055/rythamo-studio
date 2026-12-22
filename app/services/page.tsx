'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ServicesShowcaseSection from '@/components/ServicesShowcaseSection';
import PushpaMascot from '@/components/PushpaMascot';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import AnswerBlocks from '@/components/AnswerBlocks';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const SERVICE_ANSWERS = [
  {
    question: "What does Rythamo Studio build?",
    answer:
      "Rythamo Studio builds custom mobile apps and web platforms for growing businesses. The flagship offer, Custom Mobile & Web Software, covers one core workflow — app, backend, launch and Play Store pack. The door-opener covers fast Next.js websites and product overhauls.",
  },
  {
    question: "How does pricing work?",
    answer:
      "Rythamo Studio does not quote a build price before understanding the scope. A free 20-minute Rhythm Call comes first, then a paid Rhythm Audit — credited to the build if you proceed — and a one-page Blueprint with fixed scope, timeline and price.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Websites and product overhauls are fixed packages delivered in 1–3 weeks. App builds and larger platforms get their timeline in the Blueprint. After you accept the build, launch takes 2–5 days for a web deploy or Google Play submission, including handover.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Thirty days of launch support are included. For ongoing work, Rhythm Care is an optional monthly plan covering releases, dependency and OS updates, monitoring, store listing updates and small improvements, reviewed once a month. Cancel anytime with 30 days' notice.",
  },
];

export default function DedicatedServicesPage() {
  const [mascotStyle, setMascotStyle] = useState<MascotStyleVariant>('outline');

  return (
    <div className="min-h-screen w-full bg-[#2329A8] text-[#F2E7E1] selection:bg-[#FF9B29] selection:text-[#2329A8] overflow-x-hidden">
      <Navbar mascotStyle={mascotStyle} onChangeMascotStyle={setMascotStyle} />

      <main id="main-content" className="pt-24 sm:pt-28">
        <section className="py-12 md:py-20 px-5 sm:px-8 lg:px-14 xl:px-16 bg-[#2329A8] text-[#F2E7E1]">
          <div className="w-full mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col gap-5">
              <Link
                href="/"
                className="inline-flex self-start items-center gap-2 font-mono text-xs font-bold tracking-wide text-[#FF9B29] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Studio Story</span>
              </Link>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.04]">
                <span className="sr-only">Rythamo Studio Services &mdash; </span>
                Software &amp; App Engineering Services.
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-[#F2E7E1]/88 max-w-2xl leading-relaxed">
                From Flutter and Kotlin Android apps on Google Play to sub-second Next.js websites, Material 3 Expressive motion, and Python/FastAPI AI workflows &mdash; engineered directly for Indian businesses and global founders.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/work/"
                  className="m3-btn-primary min-h-[46px] px-6 bg-[#FF9B29] text-[#161968] hover:bg-[#FFFFFF] font-extrabold text-sm inline-flex items-center gap-2"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <PushpaMascot
                styleVariant={mascotStyle}
                expression="excited"
                hoverExpression="wink"
                surface="indigo"
                alive={true}
                size={250}
                className="w-48 h-48 sm:w-60 sm:h-60"
                label="Rythamo Studio services companion"
              />
            </div>
          </div>
        </section>

        <AnswerBlocks
          id="service-answers"
          title="The short answers."
          lede="Plain answers to the questions we hear first — the same facts stated in our services, process and structured data."
          items={SERVICE_ANSWERS}
        />

        <ServicesShowcaseSection mascotStyle={mascotStyle} />
      </main>
    </div>
  );
}
