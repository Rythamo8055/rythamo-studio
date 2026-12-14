'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import TeamSection from '@/components/TeamSection';
import PushpaMascot from '@/components/PushpaMascot';
import type { MascotExpression, MascotStyleVariant } from '@/lib/mascotTypes';
import { ArrowLeft } from 'lucide-react';

const TEAM_EXPS: MascotExpression[] = ['delight', 'happy', 'excited', 'wink', 'rhythm'];

export default function DedicatedTeamPage() {
  const [mascotStyle, setMascotStyle] = useState<MascotStyleVariant>('outline');
  const [expIdx, setExpIdx] = useState(0);

  return (
    <div className="min-h-screen w-full bg-[#2329A8] text-[#F2E7E1] selection:bg-[#FF9B29] selection:text-[#2329A8] overflow-x-hidden">
      <Navbar mascotStyle={mascotStyle} onChangeMascotStyle={setMascotStyle} />

      <main id="main-content" className="pt-24 sm:pt-28">
        <section className="py-12 md:py-20 px-5 sm:px-8 lg:px-14 xl:px-16 bg-[#2329A8] text-[#F2E7E1]">
          <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <Link
                href="/"
                className="inline-flex self-start items-center gap-2 font-mono text-xs font-bold tracking-wide text-[#FF9B29] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Studio Story</span>
              </Link>

              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-[1.03]">
                <span className="sr-only">Rythamo Studio Team &mdash; </span>
                Small team. Global-level performance.
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-[#F2E7E1]/85 max-w-2xl leading-relaxed">
                Rythamo Studio brings together Indian engineers, product designers, and specialists building accessible software directly with clients.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <PushpaMascot
                styleVariant={mascotStyle}
                expression={TEAM_EXPS[expIdx]}
                hoverExpression="wink"
                surface="indigo"
                alive={true}
                size={310}
                className="w-56 h-56 sm:w-72 sm:h-72 lg:w-[310px] lg:h-[310px]"
                label="Rythamo Team Companion"
                onClick={() => setExpIdx((prev) => (prev + 1) % TEAM_EXPS.length)}
              />
            </div>
          </div>
        </section>

        <TeamSection mascotStyle={mascotStyle} standalone={true} />
      </main>
    </div>
  );
}
