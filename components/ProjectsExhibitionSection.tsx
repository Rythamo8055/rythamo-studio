'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import PushpaMascot from '@/components/PushpaMascot';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import { ExternalLink, Globe, Smartphone, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
    id: 'think-tank-academy',
    slot: 'CLIENT · GOOGLE PLAY LIVE',
    category: 'mobile',
    title: 'Think Tank Academy',
    badge: 'Live Client App',
    logo: '/projects/think-tank-academy-logo.webp',
    screenshots: [
      '/projects/think-tank-academy-shot-1.webp',
      '/projects/think-tank-academy-shot-3.webp',
      '/projects/think-tank-academy-shot-4.webp',
    ],
    url: 'https://play.google.com/store/apps/details?id=com.thinktankacademy.thinktank_stream',
    summary:
      'Bilingual (Telugu & English) competitive-exam app and custom Next.js + Cloudflare D1/R2 content studio with 36,300+ MCQs, protected PDFs and timed mocks.',
    stack: 'Flutter · Next.js 16 · Cloudflare D1 & R2 · Google Play',
    frameAccent: '#FF9B29',
  },
  {
    id: 'rythamo-day',
    slot: 'GOOGLE PLAY LIVE',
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
    slot: 'GOOGLE PLAY LIVE',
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
    slot: 'TEAM RELEASE',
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
    slot: 'HEALTHTECH',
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
    slot: 'HACKATHON WEB',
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
  const sectionRef = useRef<HTMLElement>(null);

  const items =
    filter === 'all'
      ? PROJECT_SLOTS
      : PROJECT_SLOTS.filter((p) => p.category === filter);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const cards = gsap.utils.toArray<HTMLElement>('[data-work-card]', root);
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 34, opacity: 0.65, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: 'power3.out',
            delay: (index % 2) * 0.06,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          }
        );
        const shots = card.querySelectorAll<HTMLElement>('[data-work-shot]');
        if (shots.length) {
          gsap.fromTo(
            shots,
            { scale: 0.93, y: 8 },
            {
              scale: 1,
              y: 0,
              duration: 0.55,
              ease: 'power2.out',
              stagger: 0.08,
              clearProps: 'transform',
              scrollTrigger: {
                trigger: card,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef, dependencies: [filter] }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-6 md:px-10 bg-white text-[#2329A8]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Verified releases &amp; product launches.
            </h2>
            <p className="text-base text-[#2329A8]/80 max-w-2xl mt-2">
              Real Android apps on Google Play and production web platforms shipped directly with teams and businesses.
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
                data-work-card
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
                    data-work-shot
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
                        label="Rythamo mascot badge"
                      />
                    )}
                  </div>

                  {proj.screenshots && proj.screenshots.length > 0 && (
                    <div className="mt-4 flex items-center gap-3 overflow-x-auto pb-1">
                      {proj.screenshots.map((shot, sIdx) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={shot}
                          data-work-shot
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
