'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ProjectsExhibitionSection from '@/components/ProjectsExhibitionSection';
import PushpaMascot from '@/components/PushpaMascot';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import AnswerBlocks from '@/components/AnswerBlocks';
import ScrollHighlightText from '@/components/ScrollHighlightText';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const WORK_ANSWERS = [
  {
    question: "What apps has Rythamo Studio shipped?",
    answer:
      "Rythamo Studio publishes Rythamo Day, a private local-first daily journal, and NewsGram · Ramannapalli, a community news app, both live on Google Play. The studio also engineered Think Tank Academy, a commissioned bilingual EdTech Android app and custom Next.js + Cloudflare content studio for a paying client.",
  },
  {
    question: "What client work is on record?",
    answer:
      "Rythamo Studio's delivery record includes Think Tank Academy (a commissioned bilingual EdTech platform with a Flutter app, Cloudflare D1/R2 backend, 36,300+ MCQs and a custom content studio), HealthMetro healthcare platform engineering, and 10+ client builds. Only checkable items appear on this page.",
  },
  {
    question: "What does Think Tank Academy do?",
    answer:
      "Think Tank Academy is a bilingual Telugu and English competitive-exam platform built for a paying client. It combines a Flutter Android app for chapter tests, mock tests and protected PDFs with a custom Next.js admin content studio running on Cloudflare Workers, D1 and private R2 storage.",
  },
  {
    question: "What does Rythamo Day do?",
    answer:
      "Rythamo Day is a private, local-first wellness journal for Android. It offers daily prompts, mood tracking, streaks, history, custom avatars and Catppuccin themes. Entries stay on your device: no account, no cloud storage and no server copy of your journal.",
  },
  {
    question: "What does NewsGram · Ramannapalli do?",
    answer:
      "NewsGram · Ramannapalli is a community news app for Ramannapalli. Residents read local updates, announcements and community posts in one Android app; the editorial team publishes broadcasts and manages posts. It is live on Google Play and built for everyday phones and local networks.",
  },
];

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

              <ScrollHighlightText
                block
                className="text-base sm:text-lg lg:text-xl text-[#F2E7E1]/88 max-w-2xl leading-relaxed"
                before=""
                highlight="Public Google Play Android releases"
                after=" and production websites engineered by Rythamo Studio — built cleanly for speed, offline resilience, and everyday real users."
              />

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

        <AnswerBlocks
          id="work-answers"
          eyebrow="Straight answers"
          title="What we shipped, in plain words."
          lede="Short, checkable facts about the apps and client work on our record. The same facts appear on Google Play, in our structured data and on the Facts page."
          items={WORK_ANSWERS}
        />

        <section
          aria-labelledby="work-case-studies-heading"
          className="bg-[#2329A8] px-5 pb-16 text-[#F2E7E1] sm:px-8 md:pb-20 lg:px-14 xl:px-16"
        >
          <div className="mx-auto max-w-6xl border-t border-[#F2E7E1]/18 pt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF9B29]">
                  <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
                  Case studies
                </div>
                <h2
                  id="work-case-studies-heading"
                  className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl"
                >
                  Three builds, in plain detail.
                </h2>
              </div>
              <Link
                href="/guides/"
                className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2E7E1]/72 hover:text-[#FF9B29]"
              >
                <span>All guides &amp; case studies</span>
                <ArrowRight className="h-4 w-4 text-[#FF9B29]" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {[
                {
                  href: '/work/think-tank-academy/',
                  title: 'Think Tank Academy — client EdTech platform',
                  note: 'Commissioned bilingual (Telugu & English) Flutter Android app paired with a Next.js content studio on Cloudflare Workers, D1 and R2 — 36,300+ MCQs, protected PDFs and an 18-tool MCP server.',
                },
                {
                  href: '/work/rythamo-day/',
                  title: 'Rythamo Day — local-first Flutter journal',
                  note: 'Private, on-device journal live on Google Play: no account, no cloud storage and no server copy. Daily prompts, mood tracking, streaks and Catppuccin themes.',
                },
                {
                  href: '/work/newsgram/',
                  title: 'NewsGram · Ramannapalli — community news app',
                  note: 'Local updates, announcements and community posts in one Android app, with an editorial workflow, Firebase backend and a public account-deletion path.',
                },
              ].map((study) => (
                <Link
                  key={study.href}
                  href={study.href}
                  className="group flex flex-col justify-between gap-5 rounded-[1.75rem] bg-[#F2E7E1] p-6 text-[#2329A8] transition-transform hover:-translate-y-0.5 sm:p-7"
                >
                  <div>
                    <h3 className="text-xl font-extrabold leading-snug tracking-tight sm:text-2xl">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#2329A8]/80">{study.note}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                    Read the case study
                    <ArrowRight className="h-4 w-4 text-[#FF9B29] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ProjectsExhibitionSection mascotStyle={mascotStyle} />
      </main>
    </div>
  );
}
