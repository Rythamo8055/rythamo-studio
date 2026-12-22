'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ServicesShowcaseSection from '@/components/ServicesShowcaseSection';
import PushpaMascot from '@/components/PushpaMascot';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import AnswerBlocks from '@/components/AnswerBlocks';
import PlansSection from '@/components/PlansSection';
import ProcessTimeline from '@/components/ProcessTimeline';
import ScrollHighlightText from '@/components/ScrollHighlightText';
import { SERVICE_FAQS } from '@/lib/plans';
import { ArrowLeft, ArrowRight } from 'lucide-react';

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

              <ScrollHighlightText
                block
                className="text-base sm:text-lg lg:text-xl text-[#F2E7E1]/88 max-w-2xl leading-relaxed"
                before="Custom Flutter and Kotlin Android apps, sub-second Next.js websites, Material 3 Expressive UI and FastAPI backends for businesses in India and worldwide — offered as "
                highlight="three standard plans"
                after=" starting at ₹1,00,000 for websites, ₹2,00,000 for custom builds and ₹12,000/mo for care (international: $2,500 / $6,000 / $1,000/mo)."
              />

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="#plans"
                  className="m3-btn-primary min-h-[46px] px-6 bg-[#FF9B29] text-[#161968] hover:bg-[#FFFFFF] font-extrabold text-sm inline-flex items-center gap-2"
                >
                  <span>See the Three Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/work/"
                  className="m3-btn-outlined min-h-[46px] px-6 border-2 border-[#F2E7E1]/45 text-[#F2E7E1] hover:border-[#FF9B29] hover:text-[#FF9B29] font-extrabold text-sm inline-flex items-center gap-2"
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

        <PlansSection />

        <ProcessTimeline />

        <AnswerBlocks
          id="service-answers"
          title="The short answers."
          lede="Plain answers on plans, pricing, timelines and what happens after launch — the same facts stated in our structured data."
          items={SERVICE_FAQS}
        />

        <ServicesShowcaseSection mascotStyle={mascotStyle} />
      </main>
    </div>
  );
}
