'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import CardSwap, { Card, type CardSwapHandle } from '@/components/CardSwap';
import GradientBlinds from '@/components/GradientBlinds';
import PushpaMascot from '@/components/PushpaMascot';
import TeamM3Puzzle, { TEAM_PUZZLE_MAKERS } from '@/components/TeamM3Puzzle';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import { ArrowLeft, ArrowRight, Code2, Cpu, Layers, Smartphone } from 'lucide-react';

const CORE_ROSTER = [
  {
    code: '01',
    name: 'Vishnu Vardhan M',
    handle: 'Rythamo · Founder & Architect',
    focus: 'Mobile, AI Systems, Next.js & M3 Motion',
    verified:
      'Solo Google Play publisher (Rythamo Day), HealthMetro SWE intern, 7 merged PRs in sktime, 10+ client deliveries.',
    Icon: Cpu,
    accent: '#FF9B29',
  },
  {
    code: '02',
    name: 'Web & UI Systems Bench',
    handle: 'Next.js · SEO · TypeScript',
    focus: 'Sub-second Storytelling Sites & Custom Web Apps',
    verified:
      'Focused frontend collaborators shipping lightweight React architectures, semantic SEO structure, and GSAP motion directly without bloat.',
    Icon: Code2,
    accent: '#F2E7E1',
  },
  {
    code: '03',
    name: 'Mobile & Backend Bench',
    handle: 'Rythamo Builder Collective',
    focus: 'Kotlin, Flutter, FastAPI & PostgreSQL',
    verified:
      'Dedicated specialist builders joining sprints for Google Play Android releases and data-heavy client backends.',
    Icon: Smartphone,
    accent: '#FF9B29',
  },
  {
    code: '04',
    name: 'Design & Motion Bench',
    handle: 'Rythamo Visual Bench',
    focus: 'Material 3 UI Systems & Launch Videos',
    verified:
      'Focused visual systems, typography direction, and brand video deliverables synchronized with engineering.',
    Icon: Layers,
    accent: '#F2E7E1',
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
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const activeMember = CORE_ROSTER[activeIdx] ?? CORE_ROSTER[0];
  const puzzleMember = TEAM_PUZZLE_MAKERS[puzzleIdx] ?? TEAM_PUZZLE_MAKERS[0];

  return (
    <section
      id="team"
      className="bg-[#F2E7E1] text-[#2329A8] overflow-x-hidden"
    >
      <div className="w-full mx-auto pt-14 md:pt-20 pb-8 px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#2329A8]/75">
              03. STUDIO TEAM
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2 leading-tight">
              Engineers &amp; makers you work with directly.
            </h2>
          </div>

          {!standalone && (
            <Link
              href="/team"
              className="m3-btn-primary min-h-[44px] px-5 py-2.5 bg-[#2329A8] text-[#F2E7E1] hover:bg-[#FF9B29] hover:text-[#2329A8] font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 self-start sm:self-end"
            >
              <span>Dedicated Team Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>

      {/* Edge-to-Edge <GradientBlinds /> Team Feature Band + 4-Piece Interlocking M3 Puzzle */}
      <div
        data-team-blinds-band
        className="relative w-full overflow-hidden bg-[#161968] text-[#F2E7E1] border-y-2 border-[#111457]"
      >
        <div className="absolute inset-0 z-0">
          <GradientBlinds
            gradientColors={['#161968', '#2329A8', '#FF9B29', '#161968']}
            angle={20}
            blindCount={18}
            blindMinWidth={56}
            spotlightRadius={0.55}
            shine={0.44}
            relief={0.55}
            glow={0.42}
            sway={0.38}
            hoverTilt={0.62}
            clickEffect="ripple"
            noise={0.22}
            intro={false}
          />
          <div
            className="absolute inset-0 bg-[#161968]/42 pointer-events-none"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-14 xl:px-16 py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Founder + Selected Puzzle Maker Bio Card */}
          <div className="lg:col-span-5 rounded-[28px] bg-[#161968]/84 backdrop-blur-md border border-[#F2E7E1]/22 p-6 sm:p-9 flex flex-col justify-between gap-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF9B29]">
                  FOUNDER &amp; COLLECTIVE · {puzzleMember.code} / 04
                </span>
                <h3 className="text-3xl sm:text-4xl font-black mt-2 text-[#FFFFFF]">
                  {puzzleMember.name}
                </h3>
                <div className="font-mono text-xs sm:text-sm font-bold text-[#FF9B29] mt-1">
                  {puzzleMember.role} · {puzzleMember.stack}
                </div>
              </div>

              <PushpaMascot
                styleVariant={mascotStyle}
                expression={puzzleMember.wink ? 'wink' : 'happy'}
                hoverExpression="excited"
                surface="indigo"
                alive={true}
                size={84}
                className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0"
                label="Rythamo team companion"
              />
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#F2E7E1]/90">
              {puzzleMember.bio}
            </p>

            <div className="space-y-3 border-t border-[#F2E7E1]/18 pt-4">
              <div className="font-mono text-xs text-[#F2E7E1]/75">
                Founder Lead: <span className="text-[#FFFFFF] font-bold">Vishnu Vardhan M</span> (@Rythamo8055) · India &rarr; Global Remote
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://github.com/Rythamo8055"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="m3-btn-primary min-h-[44px] px-5 inline-flex items-center gap-2 bg-[#FF9B29] text-[#161968] hover:bg-[#FFFFFF] font-mono text-xs font-bold"
                  style={{ borderRadius: '12px' }}
                >
                  GitHub @Rythamo8055
                </a>
                <a
                  href="https://www.linkedin.com/in/vishnu-vardhan8055"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="m3-btn-outlined min-h-[44px] px-5 inline-flex items-center gap-2 border-2 border-[#F2E7E1]/35 text-[#F2E7E1] hover:border-[#FF9B29] hover:text-[#FF9B29] font-mono text-xs font-bold"
                  style={{ borderRadius: '12px' }}
                >
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>

          {/* Right: 4-Piece Interlocking M3 Puzzle Grid */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <TeamM3Puzzle
              activeIndex={puzzleIdx}
              onSelectMaker={(idx) => setPuzzleIdx(idx)}
            />
          </div>
        </div>
      </div>

      {/* Interactive React Bits <CardSwap /> Team Bench Deck on /team page */}
      <div className="w-full mx-auto py-14 md:py-20 px-5 sm:px-8 lg:px-14 xl:px-16">
        {standalone ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF9B29]">
                  {activeMember.code}. MAKER BENCH
                </span>
                <h3 className="text-2xl sm:text-4xl font-black mt-2 text-[#2329A8]">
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
                {CORE_ROSTER.map((member) => {
                  const Icon = member.Icon;
                  return (
                    <Card key={member.code} className="border-2 border-[#FF9B29]/45">
                      <div className="w-full h-full p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#2329A8] via-[#1D228E] to-[#161968] text-[#F2E7E1]">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold tracking-widest text-[#FF9B29]">
                            BENCH {member.code}
                          </span>
                          <span className="w-10 h-10 rounded-[12px] bg-[#FF9B29] text-[#161968] flex items-center justify-center">
                            <Icon className="w-5 h-5 stroke-[2.2]" />
                          </span>
                        </div>

                        <div>
                          <div className="font-mono text-xs text-[#F2E7E1]/70 uppercase tracking-wider">
                            {member.handle}
                          </div>
                          <h4 className="text-2xl sm:text-3xl font-black mt-1 text-[#FFFFFF]">
                            {member.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#F2E7E1]/85 mt-2.5 leading-relaxed line-clamp-3">
                            {member.verified}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#F2E7E1]/15 font-mono text-[11px] sm:text-xs font-bold text-[#FF9B29]">
                          {member.focus}
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </CardSwap>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_ROSTER.map((member) => {
              const Icon = member.Icon;
              return (
                <article
                  key={member.code}
                  className="rounded-3xl bg-white border border-[#2329A8]/20 p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-[#FF9B29]">{member.code}.</span>
                    <h4 className="text-xl font-extrabold mt-2">{member.name}</h4>
                    <div className="font-mono text-xs text-[#2329A8]/70 font-bold mt-0.5">
                      {member.handle}
                    </div>
                    <p className="text-xs leading-relaxed text-[#2329A8]/85 mt-3">
                      {member.verified}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#2329A8]/12 flex items-center gap-2 font-mono text-[11px] font-bold">
                    <Icon className="w-3.5 h-3.5 text-[#FF9B29] flex-shrink-0" />
                    <span>{member.focus}</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
