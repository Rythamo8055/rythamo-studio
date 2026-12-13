'use client';

import React, { useState } from 'react';
import PushpaMascot from '@/components/PushpaMascot';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import { ExternalLink, Globe, Smartphone, Sparkles } from 'lucide-react';

interface ProjectSlot {
  id: string;
  slot: string;
  category: 'mobile' | 'web';
  title: string;
  badge: string;
  logo: string;
  screenshots?: string[];
  url: string;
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
    logo: '/projects/rythamo-day-logo.webp',
    screenshots: ['/projects/rythamo-day-shot-1.webp', '/projects/rythamo-day-shot-2.webp'],
    url: 'https://play.google.com/store/apps/details?id=com.rythamo.journal.journal_app',
    summary:
      'Personal wellness journal with mood tracking, daily prompts, and streaks — engineered and published on Google Play.',
    stack: 'Flutter · Dart · Offline Persistence · Google Play',
    frameAccent: '#FF9B29',
  },
  {
    id: 'newsgram',
    slot: 'CASE 02 · GOOGLE PLAY LIVE',
    category: 'mobile',
    title: 'NewsGram · Ramannapalli',
    badge: 'Community App',
    logo: '/projects/newsgram-logo.webp',
    url: 'https://play.google.com/store/apps/details?id=cc.rythamo.newsgram',
    summary:
      'Village and community updates Android application delivering local news and announcements directly to residents.',
    stack: 'Android · Realtime Updates · Google Play',
    frameAccent: '#2329A8',
  },
  {
    id: 'zyro',
    slot: 'CASE 03 · TEAM RELEASE',
    category: 'mobile',
    title: 'Zyro',
    badge: 'Studio Team App',
    logo: '/projects/zyro-logo.webp',
    url: 'https://play.google.com/store/apps/details?id=com.pavanabharath.zyro',
    summary:
      'Offline-first habit tracker and task manager engineered by our studio team and published on Google Play.',
    stack: 'Android · Offline-First · Habit & Task Workflows',
    frameAccent: '#FF9B29',
  },
  {
    id: 'healthmetro',
    slot: 'CASE 04 · HEALTHTECH',
    category: 'web',
    title: 'Health Metro',
    badge: 'Live Web Platform',
    logo: '/projects/healthmetro-logo.webp',
    url: 'https://healthmetro.in',
    summary:
      'Healthcare digital connectivity linking 330+ cities for medical coordination, emergency records, and care workflows.',
    stack: 'Web Platform · Healthcare Infrastructure · Live',
    frameAccent: '#2329A8',
  },
  {
    id: 'valorix',
    slot: 'CASE 05 · HACKATHON WEB',
    category: 'web',
    title: 'VALORIX Hackathon',
    badge: '24H National Event',
    logo: '/projects/valorix-logo.svg',
    screenshots: ['/projects/valorix-shot.webp'],
    url: 'https://hackvalorix.vercel.app',
    summary:
      'National-level 24-hour hackathon website featuring live schedule, countdown, prize showcase, and team registration.',
    stack: 'Next.js · Interactive Event UI · Production Web',
    frameAccent: '#FF9B29',
  },
];

interface ProjectsExhibitionSectionProps {
  mascotStyle: MascotStyleVariant;
}

export default function ProjectsExhibitionSection({
  mascotStyle,
}: ProjectsExhibitionSectionProps) {
  const [filter, setFilter] = useState<'all' | 'mobile' | 'web'>('all');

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
                { id: 'mobile', label: 'Android & Play' },
                { id: 'web', label: 'Web Platforms' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[44px] px-4 py-2 rounded-[10px] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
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
            const Icon = proj.category === 'mobile' ? Smartphone : Globe;

            return (
              <article
                key={proj.id}
                className={`ry-interactive group rounded-[2rem] p-7 sm:p-9 border-2 flex flex-col justify-between gap-6 ${tiltClass} ${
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
                      className={`font-mono text-xs font-bold px-3.5 py-1 rounded-[8px] ${
                        darkCard
                          ? 'bg-[#FF9B29] text-[#2329A8]'
                          : 'bg-[#2329A8] text-[#F2E7E1]'
                      }`}
                    >
                      {proj.badge}
                    </span>
                  </div>

                  {/* Brand Logo + Exhibition Strip inside Card */}
                  <div
                    className={`mt-6 rounded-2xl p-5 border flex items-center justify-between gap-4 ${
                      darkCard
                        ? 'bg-[#161968] border-[#F2E7E1]/20'
                        : 'bg-white border-[#2329A8]/18'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-white border border-[#2329A8]/15 p-1 flex items-center justify-center flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={proj.logo}
                          alt={`${proj.title} logo`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-2xl font-extrabold leading-tight truncate flex items-center gap-2">
                          <Icon className="w-4 h-4 flex-shrink-0 opacity-70" />
                          <span className="truncate">{proj.title}</span>
                        </h3>
                        <div className="font-mono text-[11px] opacity-75 mt-0.5 truncate">
                          {proj.stack}
                        </div>
                      </div>
                    </div>

                    {idx === 4 && (
                      <PushpaMascot
                        styleVariant={mascotStyle}
                        expression="happy"
                        hoverExpression="delight"
                        surface={darkCard ? 'indigo' : 'khadi'}
                        size={52}
                        label="Pushpa-CLI mascot badge"
                      />
                    )}
                  </div>

                  {proj.screenshots && proj.screenshots.length > 0 && (
                    <div className="mt-4 flex items-center gap-3 overflow-x-auto pb-1">
                      {proj.screenshots.map((shot, sIdx) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={shot}
                          src={shot}
                          alt={`${proj.title} screenshot ${sIdx + 1}`}
                          className="h-28 w-auto rounded-xl border border-[#2329A8]/20 bg-[#111633] object-cover"
                        />
                      ))}
                    </div>
                  )}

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
                    Live Studio Release
                  </span>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#FF9B29]"
                  >
                    <span>Visit Launch</span>
                    <ExternalLink className="w-3.5 h-3.5" />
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
