'use client';

import React, { useState } from 'react';
import PushpaMascot from '@/components/PushpaMascot';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import { FolderGit2, Smartphone, Globe, Sparkles } from 'lucide-react';

interface ProjectSlot {
  id: string;
  slot: string;
  category: 'mobile' | 'web' | 'opensource';
  title: string;
  badge: string;
  summary: string;
  stack: string;
  frameAccent: string;
}

const PROJECT_SLOTS: ProjectSlot[] = [
  {
    id: 'rythamo-day',
    slot: 'CASE 01 · GOOGLE PLAY LIVE',
    category: 'mobile',
    title: 'Rythamo Day',
    badge: 'Published Android App',
    summary:
      'Solo-engineered local-first Flutter journal with curated themes, daily prompts, mood tracking, and calm offline speed.',
    stack: 'Flutter · Dart · Local Persistence · Google Play Console',
    frameAccent: '#FF9B29',
  },
  {
    id: 'edtech-client',
    slot: 'CASE 02 · CLIENT PRODUCT',
    category: 'mobile',
    title: 'Custom EdTech Mobile Platform',
    badge: 'Client Launch',
    summary:
      'Structured mobile video learning and student workflow application built end-to-end for a private coaching client.',
    stack: 'Mobile UI · Video Streaming · Student Progress Workflows',
    frameAccent: '#2329A8',
  },
  {
    id: 'sktime-oss',
    slot: 'CASE 03 · OPEN SOURCE',
    category: 'opensource',
    title: 'sktime Upstream Engineering',
    badge: '7 Merged PRs · 7.8k+ ★',
    summary:
      'Production Python time-series machine learning pull requests reviewed and merged upstream with clean test coverage.',
    stack: 'Python · Time-Series ML · Open Source Collaboration',
    frameAccent: '#FF9B29',
  },
  {
    id: 'next-showcase',
    slot: 'SLOT 04 · CURATING NEXT LAUNCHES',
    category: 'web',
    title: 'Upcoming Studio Case Studies',
    badge: 'Visual Frames Ready',
    summary:
      'Dedicated angled exhibition slots reserved for live client websites, mobile case studies, and interactive M3 showcases as you share screenshots.',
    stack: 'Next.js · GSAP ScrollTrigger · Material 3 Expressive',
    frameAccent: '#2329A8',
  },
];

interface ProjectsExhibitionSectionProps {
  mascotStyle: MascotStyleVariant;
}

export default function ProjectsExhibitionSection({
  mascotStyle,
}: ProjectsExhibitionSectionProps) {
  const [filter, setFilter] = useState<'all' | 'mobile' | 'web' | 'opensource'>('all');

  const items =
    filter === 'all'
      ? PROJECT_SLOTS
      : PROJECT_SLOTS.filter((p) => p.category === filter);

  return (
    <section
      id="work"
      className="relative py-24 md:py-32 px-6 md:px-10 bg-white text-[#2329A8]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-[#FF9B29] text-[#2329A8]">
              04 &middot; Selected Work &amp; Exhibition Slots
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 leading-tight">
              Verified proof &amp; showcase frames.
            </h2>
            <p className="text-base text-[#2329A8]/80 max-w-2xl mt-2">
              Real products already shipped alongside ready project frames designed for upcoming screenshots and client case studies.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'All Work' },
                { id: 'mobile', label: 'Mobile Apps' },
                { id: 'opensource', label: 'Open Source' },
                { id: 'web', label: 'Web & Slots' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[44px] px-4 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                  filter === tab.id
                    ? 'bg-[#2329A8] text-[#F2E7E1]'
                    : 'bg-[#F2E7E1] text-[#2329A8] hover:bg-[#FF9B29]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Reference-Inspired Angled / Framed Exhibition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {items.map((proj, idx) => {
            const tiltClass =
              idx % 2 === 0
                ? 'hover:-rotate-[0.6deg]'
                : 'hover:rotate-[0.6deg]';
            const darkCard = idx % 2 === 1;
            const Icon =
              proj.category === 'mobile'
                ? Smartphone
                : proj.category === 'opensource'
                  ? FolderGit2
                  : Globe;

            return (
              <article
                key={proj.id}
                className={`ry-interactive group rounded-[2.2rem] p-7 sm:p-9 border-2 flex flex-col justify-between gap-6 ${tiltClass} ${
                  darkCard
                    ? 'bg-[#2329A8] text-[#F2E7E1] border-[#2329A8]'
                    : 'bg-[#F2E7E1] text-[#2329A8] border-[#2329A8]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-[11px] font-bold uppercase tracking-wider ${
                        darkCard ? 'text-[#FF9B29]' : 'text-[#2329A8]/75'
                      }`}
                    >
                      {proj.slot}
                    </span>
                    <span
                      className={`font-mono text-xs font-bold px-3.5 py-1 rounded-full ${
                        darkCard
                          ? 'bg-[#FF9B29] text-[#2329A8]'
                          : 'bg-[#2329A8] text-[#F2E7E1]'
                      }`}
                    >
                      {proj.badge}
                    </span>
                  </div>

                  {/* Mock Exhibition Preview Strip inside Card */}
                  <div
                    className={`mt-6 rounded-3xl p-5 border flex items-center justify-between gap-4 ${
                      darkCard
                        ? 'bg-[#161968] border-[#F2E7E1]/20'
                        : 'bg-white border-[#2329A8]/18'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                          darkCard
                            ? 'bg-[#2329A8] text-[#FF9B29]'
                            : 'bg-[#F2E7E1] text-[#2329A8]'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-extrabold leading-tight">
                          {proj.title}
                        </h3>
                        <div className="font-mono text-[11px] opacity-75 mt-0.5">
                          {proj.stack}
                        </div>
                      </div>
                    </div>

                    {idx === 3 && (
                      <PushpaMascot
                        styleVariant={mascotStyle}
                        expression="surprised"
                        hoverExpression="delight"
                        surface={darkCard ? 'indigo' : 'khadi'}
                        size={56}
                        label="Pushpa-CLI reserving upcoming portfolio slot"
                      />
                    )}
                  </div>

                  <p
                    className={`text-sm sm:text-base leading-relaxed mt-5 ${
                      darkCard ? 'text-[#F2E7E1]/88' : 'text-[#2329A8]/88'
                    }`}
                  >
                    {proj.summary}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t flex items-center justify-between font-mono text-xs font-bold ${
                    darkCard ? 'border-[#F2E7E1]/15' : 'border-[#2329A8]/15'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#FF9B29]" />
                    Built in rhythm with users
                  </span>
                  <a
                    href="#contact-cta"
                    className="underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#FF9B29]"
                  >
                    Request similar build &rarr;
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
