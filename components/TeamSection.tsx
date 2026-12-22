'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import CardSwap, { Card, type CardSwapHandle } from '@/components/CardSwap';
import PushpaMascot from '@/components/PushpaMascot';
import TeamMorphStage, { TEAM_MAKERS } from '@/components/TeamMorphStage';
import type { MascotExpression, MascotStyleVariant, MascotSurface } from '@/lib/mascotTypes';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface RosterCardSpec {
  id: string;
  name: string;
  handle: string;
  focus: string;
  verified: string;
  expression: MascotExpression;
  surface: MascotSurface;
  cardClass: string;
  headingClass: string;
  mutedClass: string;
  bodyClass: string;
  dividerClass: string;
}

const CORE_ROSTER: RosterCardSpec[] = [
  {
    id: 'vishnu',
    name: 'Vishnu Vardhan M',
    handle: 'Rythamo · Founder & Architect',
    focus: 'Mobile, AI Systems, Next.js & M3 Motion',
    verified:
      'Google Play publisher (Rythamo Day, NewsGram), HealthMetro SWE experience, and full-cycle web & mobile launches.',
    expression: 'happy',
    surface: 'indigo',
    cardClass: 'bg-gradient-to-br from-[#2329A8] via-[#1D228E] to-[#161968] text-[#F2E7E1] border-2 border-[#FF9B29]/50',
    headingClass: 'text-[#FFFFFF]',
    mutedClass: 'text-[#FF9B29]',
    bodyClass: 'text-[#F2E7E1]/88',
    dividerClass: 'border-[#F2E7E1]/18',
  },
  {
    id: 'web-ui',
    name: 'Web & UI Systems Bench',
    handle: 'Next.js · SEO · TypeScript',
    focus: 'Sub-second Storytelling Sites & Custom Web Apps',
    verified:
      'Focused frontend collaborators shipping lightweight React architectures, semantic SEO structure, and GSAP motion directly without bloat.',
    expression: 'wink',
    surface: 'khadi',
    cardClass: 'bg-gradient-to-br from-[#F2E7E1] via-[#FFFFFF] to-[#EAE0D8] text-[#161968] border-2 border-[#2329A8]',
    headingClass: 'text-[#161968]',
    mutedClass: 'text-[#2329A8]',
    bodyClass: 'text-[#2329A8]/85',
    dividerClass: 'border-[#2329A8]/18',
  },
  {
    id: 'mobile-api',
    name: 'Mobile & Backend Bench',
    handle: 'Rythamo Builder Collective',
    focus: 'Kotlin, Flutter, FastAPI & PostgreSQL',
    verified:
      'Dedicated specialist builders joining sprints for Google Play Android releases and data-heavy client backends.',
    expression: 'delight',
    surface: 'saffron',
    cardClass: 'bg-gradient-to-br from-[#FF9B29] via-[#FFA947] to-[#E88212] text-[#161968] border-2 border-[#161968]',
    headingClass: 'text-[#161968]',
    mutedClass: 'text-[#161968]/85',
    bodyClass: 'text-[#161968]/90',
    dividerClass: 'border-[#161968]/20',
  },
  {
    id: 'm3-motion',
    name: 'Design & Motion Bench',
    handle: 'Rythamo Visual Bench',
    focus: 'Material 3 UI Systems & Launch Videos',
    verified:
      'Focused visual systems, typography direction, and brand video deliverables synchronized with engineering.',
    expression: 'excited',
    surface: 'indigo',
    cardClass: 'bg-[radial-gradient(circle_at_top_right,#3942D6_0%,#161968_70%,#10124F_100%)] text-[#F2E7E1] border-2 border-[#F2E7E1]/35',
    headingClass: 'text-[#FFFFFF]',
    mutedClass: 'text-[#FF9B29]',
    bodyClass: 'text-[#F2E7E1]/88',
    dividerClass: 'border-[#F2E7E1]/18',
  },
];

export default function TeamSection({
  mascotStyle = 'outline',
  standalone = false,
}: {
  mascotStyle?: MascotStyleVariant;
  standalone?: boolean;
}) {
  const swapRef = useRef<CardSwapHandle>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [makerIdx, setMakerIdx] = useState(0);
  const activeMember = CORE_ROSTER[activeIdx] ?? CORE_ROSTER[0];
  const selectedMaker = TEAM_MAKERS[makerIdx] ?? TEAM_MAKERS[0];

  return (
    <section
      id="team"
      className="bg-[#F2E7E1] text-[#2329A8] overflow-x-clip"
    >
      {/* Left-Bleed Morphing M3 Silhouette (<Grainient /> + Mascot Only) & Right Clean Details */}
      <div className="relative w-full py-10 md:py-16 pl-0 pr-5 sm:pr-8 lg:pr-14 xl:pr-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 relative flex items-center justify-start">
          <TeamMorphStage
            activeIdx={makerIdx}
            isActive={true}
            mascotStyle={mascotStyle}
            embeddedMascot={true}
            onCycleMaker={() => setMakerIdx((p) => (p + 1) % TEAM_MAKERS.length)}
          />
        </div>

        <div className="lg:col-span-6 pl-5 sm:pl-8 lg:pl-0 flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-[#2329A8]">
              Engineers &amp; makers you work with directly.
            </h2>

            {!standalone && (
              <Link
                href="/team"
                className="m3-btn-primary min-h-[44px] px-5 py-2.5 bg-[#2329A8] text-[#F2E7E1] hover:bg-[#FF9B29] hover:text-[#161968] font-bold text-xs inline-flex items-center gap-2"
              >
                <span>Dedicated Team Page</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          <div
            role="group"
            aria-label="Team maker selector"
            className="flex flex-wrap items-center gap-2.5 sm:gap-3"
          >
            {TEAM_MAKERS.map((m, idx) => {
              const isSel = idx === makerIdx;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMakerIdx(idx)}
                  aria-pressed={isSel}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-[14px] border-2 font-sans text-xs sm:text-sm font-extrabold cursor-pointer transition-all ${
                    isSel
                      ? 'bg-[#FF9B29] border-[#161968] text-[#161968] shadow-md -translate-y-0.5'
                      : 'bg-white/80 border-[#2329A8]/22 text-[#2329A8] hover:border-[#2329A8]'
                  }`}
                >
                  <PushpaMascot
                    styleVariant={mascotStyle}
                    surface={isSel ? 'saffron' : 'khadi'}
                    expression={m.expression}
                    alive={false}
                    size={28}
                    className="w-6 h-6 flex-shrink-0"
                    label=""
                  />
                  <span>{m.name}</span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-[#2329A8]/20 pt-5 flex flex-col gap-3">
            <h3 className="text-2xl sm:text-4xl font-black text-[#161968] leading-tight">
              {selectedMaker.name}
            </h3>
            <div className="font-mono text-xs sm:text-sm font-bold text-[#2329A8]/80">
              {selectedMaker.role} &middot; {selectedMaker.stack}
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#2329A8]/85 max-w-xl">
              {selectedMaker.bio}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://github.com/Rythamo8055"
                target="_blank"
                rel="noopener noreferrer"
                className="m3-btn-primary min-h-[44px] px-5 inline-flex items-center gap-2 bg-[#2329A8] text-[#F2E7E1] hover:bg-[#FF9B29] hover:text-[#161968] font-mono text-xs font-bold"
                style={{ borderRadius: '12px' }}
              >
                GitHub @Rythamo8055
              </a>
              <a
                href="https://www.linkedin.com/in/vishnu-vardhan8055"
                target="_blank"
                rel="noopener noreferrer"
                className="m3-btn-outlined min-h-[44px] px-5 inline-flex items-center gap-2 border-2 border-[#2329A8]/35 text-[#2329A8] hover:border-[#2329A8] font-mono text-xs font-bold"
                style={{ borderRadius: '12px' }}
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive React Bits <CardSwap /> Maker Bench Deck with Distinct Palette Backgrounds + Mascots Only */}
      <div className="w-full mx-auto py-14 md:py-20 px-5 sm:px-8 lg:px-14 xl:px-16 border-t border-[#2329A8]/12">
        {standalone ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div>
                <h3 className="text-2xl sm:text-4xl font-black text-[#2329A8]">
                  {activeMember.name}
                </h3>
                <div className="font-mono text-xs sm:text-sm font-bold text-[#2329A8]/70 mt-1">
                  {activeMember.handle}
                </div>
                <p className="text-sm sm:text-base text-[#2329A8]/85 mt-4 leading-relaxed">
                  {activeMember.verified}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => swapRef.current?.prev()}
                  aria-label="Previous team bench card"
                  className="m3-btn-outlined w-12 h-12 border-2 border-[#2329A8]/35 text-[#2329A8] hover:border-[#2329A8] hover:bg-[#2329A8] hover:text-[#F2E7E1] inline-flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => swapRef.current?.next()}
                  aria-label="Next team bench card"
                  className="m3-btn-primary h-12 px-5 bg-[#2329A8] text-[#F2E7E1] hover:bg-[#FF9B29] hover:text-[#161968] font-mono text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Next Card</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 h-[370px] sm:h-[440px] flex items-center justify-center">
              <CardSwap
                ref={swapRef}
                width={430}
                height={300}
                cardDistance={46}
                verticalDistance={44}
                depth={85}
                skewAmount={4}
                visibleCards={4}
                delay={4200}
                autoplay={true}
                pauseOnHover={true}
                draggable={true}
                cardRadius={26}
                theme="dark"
                onChange={setActiveIdx}
                onCardClick={setActiveIdx}
              >
                {CORE_ROSTER.map((member) => (
                  <Card key={member.id} className="overflow-hidden border-0">
                    <div className={`w-full h-full p-6 sm:p-8 flex flex-col justify-between ${member.cardClass}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div className={`font-mono text-xs uppercase tracking-wider font-bold ${member.mutedClass}`}>
                          {member.handle}
                        </div>
                        <PushpaMascot
                          styleVariant={mascotStyle}
                          surface={member.surface}
                          expression={member.expression}
                          alive={false}
                          size={58}
                          className="w-14 h-14 flex-shrink-0"
                          label=""
                        />
                      </div>

                      <div>
                        <h4 className={`text-2xl sm:text-3xl font-black ${member.headingClass}`}>
                          {member.name}
                        </h4>
                        <p className={`text-xs sm:text-sm mt-2 leading-relaxed line-clamp-3 ${member.bodyClass}`}>
                          {member.verified}
                        </p>
                      </div>

                      <div className={`pt-3 border-t ${member.dividerClass} font-mono text-[11px] sm:text-xs font-bold ${member.mutedClass}`}>
                        {member.focus}
                      </div>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_ROSTER.map((member) => (
              <article
                key={member.id}
                className={`rounded-3xl p-6 flex flex-col justify-between gap-4 ${member.cardClass}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className={`text-xl font-extrabold ${member.headingClass}`}>{member.name}</h4>
                    <div className={`font-mono text-xs font-bold mt-1 ${member.mutedClass}`}>
                      {member.handle}
                    </div>
                  </div>
                  <PushpaMascot
                    styleVariant={mascotStyle}
                    surface={member.surface}
                    expression={member.expression}
                    alive={false}
                    size={48}
                    className="w-12 h-12 flex-shrink-0"
                    label=""
                  />
                </div>
                <p className={`text-xs leading-relaxed ${member.bodyClass}`}>
                  {member.verified}
                </p>
                <div className={`pt-3 border-t ${member.dividerClass} font-mono text-[11px] font-bold ${member.mutedClass}`}>
                  {member.focus}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
