'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import PushpaMascot from '@/components/PushpaMascot';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import { Smartphone, Globe, Sparkles, Cpu, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  fitFor: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'mobile',
    num: '01',
    title: 'Mobile Apps & 0→1 MVPs',
    tagline: 'ANDROID · KOTLIN · FLUTTER · EDTECH',
    summary:
      'Production mobile software built from architecture to public Google Play release — engineered for low latency across varied Indian networks.',
    deliverables: [
      'Local-first Android & Flutter apps',
      'EdTech learning & course player portals',
      'Clean offline state & booking flows',
    ],
    fitFor: 'Founders & coaching institutes launching a real daily-use app',
    icon: Smartphone,
  },
  {
    id: 'web',
    num: '02',
    title: 'Fast Websites & Brand Overhauls',
    tagline: 'NEXT.JS · SEO · STORY-LED UI',
    summary:
      'High-contrast storytelling websites that explain your value in five seconds, rank cleanly on search, and convert visitors on phones and desktops.',
    deliverables: [
      'Next.js static & SSR web systems',
      'Structured SEO schema & metadata',
      'Clear product stories with zero template bloat',
    ],
    fitFor: 'Indian startups, creators & local businesses ready to digitize properly',
    icon: Globe,
  },
  {
    id: 'motion',
    num: '03',
    title: 'M3 Expressive Kits & Launch Motion',
    tagline: 'MATERIAL 3 · GSAP · VIDEO REELS',
    summary:
      'Reusable Material 3 Expressive component systems, custom mascots, scroll-linked SVG path tracing, and bespoke brand launch videos.',
    deliverables: [
      'Multi-variant vector mascots & brand marks',
      'GSAP ScrollTrigger narrative websites',
      'Launch films, 9:16 social reels & stingers',
    ],
    fitFor: 'Teams wanting an unmistakable signature system across web and video',
    icon: Sparkles,
  },
  {
    id: 'ai',
    num: '04',
    title: 'Backend APIs & Practical AI',
    tagline: 'PYTHON · FASTAPI · POSTGRESQL · AGENTS',
    summary:
      'Clean server architecture, database pipelines, and evaluated AI workflows wired directly into real business operations.',
    deliverables: [
      'FastAPI / PostgreSQL reliable APIs',
      'Retrieval & structured AI tooling',
      'Open-source & CI engineering discipline',
    ],
    fitFor: 'Products automating manual workflows with predictable accuracy',
    icon: Cpu,
  },
];

interface ServicesShowcaseSectionProps {
  mascotStyle: MascotStyleVariant;
}

export default function ServicesShowcaseSection({
  mascotStyle,
}: ServicesShowcaseSectionProps) {
  const secRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState<string>('mobile');

  const active = SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const root = secRef.current;
      if (!root) return;

      const line = root.querySelector<SVGPathElement>('[data-svc-trace]');
      if (!line) return;
      const len = line.getTotalLength();

      if (reduced) {
        gsap.set(line, { strokeDashoffset: 0 });
        return;
      }

      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(line, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top 75%',
          end: 'top 25%',
          scrub: 0.7,
        },
      });
    },
    { scope: secRef }
  );

  return (
    <section
      id="services"
      ref={secRef}
      className="relative py-24 md:py-32 px-6 md:px-10 bg-[#2329A8] bg-jaali-indigo text-[#F2E7E1]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Row + Scrubbed Wave Divider */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center font-mono text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-[#FF9B29] text-[#2329A8]">
              02 &middot; Capabilities &amp; Services
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mt-4 leading-[1.06]">
              What Rythamo Studio builds.
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start md:self-end">
            <PushpaMascot
              styleVariant={mascotStyle}
              expression="focused"
              hoverExpression="excited"
              surface="indigo"
              size={84}
              label="Pushpa-CLI guiding studio services"
            />
            <p className="font-mono text-xs text-[#F2E7E1]/80 max-w-[26ch]">
              Select any capability card to inspect what ships in every sprint.
            </p>
          </div>
        </div>

        <svg
          viewBox="0 0 1120 26"
          className="w-full h-6 my-8 overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M 4,13 Q 44,3 84,13 T 164,13 T 244,13 L 1116,13"
            fill="none"
            stroke="rgba(242,231,225,0.18)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            data-svc-trace="1"
            d="M 4,13 Q 44,3 84,13 T 164,13 T 244,13 L 1116,13"
            fill="none"
            stroke="#FF9B29"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Asymmetric M3 Expressive Interactive Services Bench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Interactive Staggered Service Selector Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              const isSelected = svc.id === selectedId;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setSelectedId(svc.id)}
                  className={`ry-interactive text-left p-6 border-2 flex flex-col justify-between gap-5 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FF9B29] text-[#2329A8] border-[#F2E7E1] rounded-[2rem] shadow-2xl'
                      : 'bg-[#161968] text-[#F2E7E1] border-[#F2E7E1]/20 rounded-2xl hover:border-[#FF9B29]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold px-3 py-1 rounded-full ${
                        isSelected
                          ? 'bg-[#2329A8] text-[#F2E7E1]'
                          : 'bg-[#2329A8] text-[#FF9B29]'
                      }`}
                    >
                      {svc.num}
                    </span>
                    <Icon
                      className={`w-5 h-5 ${
                        isSelected ? 'text-[#2329A8]' : 'text-[#FF9B29]'
                      }`}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold leading-snug">
                      {svc.title}
                    </h3>
                    <p
                      className={`font-mono text-[11px] uppercase tracking-wider mt-2 font-bold ${
                        isSelected ? 'text-[#2329A8]/80' : 'text-[#F2E7E1]/65'
                      }`}
                    >
                      {svc.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 5 Cols: Active Deliverable Detail Frame (Khadi Paper Surface) */}
          <div className="lg:col-span-5 rounded-[2.2rem] bg-[#F2E7E1] text-[#2329A8] p-7 sm:p-8 border-2 border-[#2329A8] shadow-2xl flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#2329A8]/15 pb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  ACTIVE SCOPE &middot; {active.num}
                </span>
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#FF9B29] text-[#2329A8]">
                  PRODUCTION READY
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold mt-5 leading-tight">
                {active.title}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-[#2329A8]/88 mt-3">
                {active.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {active.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2.5 text-sm font-bold text-[#2329A8]"
                  >
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#FF9B29] border border-[#2329A8] flex-shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#2329A8]/15 flex flex-col gap-4">
              <div className="font-mono text-xs text-[#2329A8]/80">
                <strong className="uppercase">Built for:</strong> {active.fitFor}
              </div>
              <a
                href="#contact-cta"
                className="ry-interactive min-h-[48px] px-6 rounded-full bg-[#2329A8] text-[#F2E7E1] hover:bg-[#FF9B29] hover:text-[#2329A8] font-bold text-sm inline-flex items-center justify-between"
              >
                <span>Start a Project Scope</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
