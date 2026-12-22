'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ClipboardCheck, Code2, FileText, Phone, RefreshCw, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  {
    title: 'Rhythm Call',
    meta: 'Free · 20 minutes',
    body: 'We map the one workflow that is costing you time and decide together whether we are a fit.',
    Icon: Phone,
  },
  {
    title: 'Rhythm Audit',
    meta: 'Paid · 2–3 days · ₹25,000 / $750',
    body: 'A focused audit of the workflow, constraints and platform. The fee is credited to the build if you proceed.',
    Icon: ClipboardCheck,
  },
  {
    title: 'Blueprint',
    meta: 'One page · fixed price',
    body: 'Scope, screens, architecture, timeline and fixed price in one page. This is the only document that sets the final price.',
    Icon: FileText,
  },
  {
    title: 'Build',
    meta: 'Weekly demos',
    body: 'One core workflow, one platform, weekly demos on a staging link or APK, one shared channel and one decision log.',
    Icon: Code2,
  },
  {
    title: 'Launch',
    meta: '2–5 days · handover included',
    body: 'Web deploy or Google Play submission, including the store listing pack, final QA and handover docs.',
    Icon: Rocket,
  },
  {
    title: 'Rhythm Care',
    meta: 'Optional · monthly',
    body: 'One agreed monthly priority, updates, monitoring and a monthly review from ₹12,000/mo site or ₹25,000/mo app. Cancel with 30 days’ notice.',
    Icon: RefreshCw,
  },
];

/**
 * Prismic #50 — CSS timeline animation, upgraded with a scrubbed GSAP rail.
 * All steps stay readable; reduced motion shows the finished timeline.
 */
export default function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const line = root.querySelector<HTMLElement>('[data-process-line]');
      const nodes = gsap.utils.toArray<HTMLElement>('[data-process-node]', root);
      const copies = gsap.utils.toArray<HTMLElement>('[data-process-copy]', root);
      if (!line) return;

      gsap.set(line, { scaleY: 0, transformOrigin: 'top center' });
      gsap.set(nodes, { scale: 0.88, opacity: 0.55 });
      gsap.set(copies, { opacity: 0.62, y: 10 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.querySelector('[data-process-list]'),
          start: 'top 72%',
          end: 'bottom 68%',
          scrub: 0.8,
        },
      });

      tl.to(line, { scaleY: 1, ease: 'none', duration: 1 }, 0);
      nodes.forEach((node, index) => {
        const at = index * 0.17;
        tl.to(
          node,
          {
            scale: 1,
            opacity: 1,
            backgroundColor: '#FF9B29',
            borderColor: '#FF9B29',
            color: '#2329A8',
            duration: 0.18,
            ease: 'power2.out',
          },
          at
        );
        const copy = copies[index];
        if (copy) {
          tl.to(
            copy,
            { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' },
            at
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="relative scroll-mt-24 bg-[#2329A8] px-5 py-20 text-[#F2E7E1] sm:px-8 md:py-28 lg:px-14 xl:px-16"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF9B29]">
            <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
            How a project runs
          </div>
          <h2
            id="process-heading"
            className="mt-4 text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl"
          >
            From first call to launch, in six clear steps.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F2E7E1]/82 sm:text-base">
            No black box. Every step has one deliverable and one decision, so you always know what
            you are getting and what it costs before the next step starts.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#contact-cta"
              className="m3-btn-primary inline-flex min-h-[46px] items-center gap-2 bg-[#FF9B29] px-5 text-sm font-extrabold text-[#161968] hover:bg-[#FFFFFF]"
            >
              <span>Start a Rhythm Call</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#plans"
              className="m3-btn-outlined inline-flex min-h-[46px] items-center gap-2 border-2 border-[#F2E7E1]/40 px-5 text-sm font-extrabold text-[#F2E7E1] hover:border-[#FF9B29] hover:text-[#FF9B29]"
            >
              <span>Compare the three plans</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol data-process-list className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-[23px] top-4 w-[3px] rounded-full bg-[#F2E7E1]/15"
            />
            <span
              data-process-line
              aria-hidden="true"
              className="absolute bottom-4 left-[23px] top-4 w-[3px] origin-top rounded-full bg-[#FF9B29]"
            />
            {STEPS.map((step) => {
              const Icon = step.Icon;
              return (
                <li key={step.title} className="relative pb-9 pl-16 last:pb-0 sm:pl-20">
                  <span
                    data-process-node
                    aria-hidden="true"
                    className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#F2E7E1]/25 bg-[#161968] text-[#F2E7E1]"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div data-process-copy>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                        {step.title}
                      </h3>
                      <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#FF9B29]">
                        {step.meta}
                      </span>
                    </div>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#F2E7E1]/82 sm:text-[15px]">
                      {step.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
