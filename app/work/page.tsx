'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ProjectsExhibitionSection from '@/components/ProjectsExhibitionSection';
import PushpaMascot from '@/components/PushpaMascot';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function DedicatedWorkPage() {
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
                <span className="sr-only">Rythamo Studio Work &mdash; </span>
                Shipped Mobile Apps &amp; Web Platforms.
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-[#F2E7E1]/88 max-w-2xl leading-relaxed">
                Public Google Play Android releases and production websites engineered by Rythamo Studio &mdash; built cleanly for speed, offline resilience, and everyday real users.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/services/"
                  className="m3-btn-primary min-h-[46px] px-6 bg-[#FF9B29] text-[#161968] hover:bg-[#FFFFFF] font-extrabold text-sm inline-flex items-center gap-2"
                >
                  <span>View Services &amp; Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <PushpaMascot
                styleVariant={mascotStyle}
                expression="wink"
                hoverExpression="excited"
                surface="indigo"
                alive={true}
                size={250}
                className="w-48 h-48 sm:w-60 sm:h-60"
                label="Rythamo Studio work showcase companion"
              />
            </div>
          </div>
        </section>

        <ProjectsExhibitionSection mascotStyle={mascotStyle} />
      </main>
    </div>
  );
}
