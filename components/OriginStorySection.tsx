'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import PushpaMascot from '@/components/PushpaMascot';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import { M3_COOKIE12_PATH } from '@/lib/brandVectors';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface OriginStorySectionProps {
  mascotStyle: MascotStyleVariant;
}

export default function OriginStorySection({ mascotStyle }: OriginStorySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const root = sectionRef.current;
      if (!root) return;

      const rhythmPath = root.querySelector<SVGPathElement>('[data-story-rhythm]');
      const chaosPath = root.querySelector<SVGPathElement>('[data-story-chaos]');
      const kolamNodes = root.querySelectorAll<SVGElement>('[data-story-node]');
      const companion = root.querySelector<HTMLElement>('[data-story-companion]');

      if (!rhythmPath || !chaosPath) return;

      const rLen = rhythmPath.getTotalLength();
      const cLen = chaosPath.getTotalLength();

      if (reduced) {
        gsap.set(rhythmPath, { strokeDashoffset: 0 });
        gsap.set(chaosPath, { strokeDashoffset: 0, opacity: 0.3 });
        gsap.set(kolamNodes, { scale: 1, opacity: 1 });
        return;
      }

      gsap.set(rhythmPath, { strokeDasharray: rLen, strokeDashoffset: rLen });
      gsap.set(chaosPath, { strokeDasharray: cLen, strokeDashoffset: 0 });
      gsap.set(kolamNodes, { scale: 0.7, opacity: 0.25, transformOrigin: 'center' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 68%',
          end: 'bottom 58%',
          scrub: 0.85,
        },
      });

      // As user scrolls through Chapter 01, chaotic fragmented ops fade & settle
      // while the continuous Saffron-to-Indigo digital rhythm path traces smoothly forward
      tl.to(chaosPath, { opacity: 0.22, duration: 0.35 }, 0)
        .to(rhythmPath, { strokeDashoffset: 0, duration: 0.9, ease: 'none' }, 0.05)
        .to(kolamNodes, { scale: 1, opacity: 1, stagger: 0.15, duration: 0.3 }, 0.2);

      if (companion) {
        tl.fromTo(
          companion,
          { x: -24, rotate: -6 },
          { x: 24, rotate: 6, duration: 1.0, ease: 'none' },
          0
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-6 md:px-10 bg-[#F2E7E1] bg-jaali-cotton text-[#2329A8] border-y-2 border-[#2329A8]/15"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Reference-Inspired Visual Stage (01. Card + Scroll Path Trace + Mascot) */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="relative rounded-[2.2rem] bg-[#2329A8] text-[#F2E7E1] p-7 sm:p-9 border-2 border-[#2329A8] shadow-[0_24px_56px_rgba(35,41,168,0.18)] overflow-hidden">
            {/* Mascot resting above the inner story stage like the lying cat in reference Slide 3 */}
            <div className="flex items-center justify-between mb-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#F2E7E1] text-[#2329A8]">
                <svg viewBox="0 0 100 100" className="w-5 h-5" aria-hidden="true">
                  <path d={M3_COOKIE12_PATH} fill="#FF9B29" />
                </svg>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em]">
                  01 &middot; Origin Rhythm
                </span>
              </div>

              <div data-story-companion="1">
                <PushpaMascot
                  styleVariant={mascotStyle}
                  expression="rhythm"
                  hoverExpression="delight"
                  surface="indigo"
                  size={84}
                  label="Rythamo Studio mascot illustrating rhythm synchronization"
                />
              </div>
            </div>

            {/* Interactive SVG Scroll Path-Trace Diagram */}
            <div className="rounded-3xl bg-[#161968] border border-[#F2E7E1]/20 p-5 sm:p-6">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#F2E7E1]/75 mb-4">
                <span>Disjointed Tools</span>
                <span className="text-[#FF9B29] font-bold">Coherent Rhythm Trace</span>
                <span>Happy Customers</span>
              </div>

              <svg
                viewBox="0 0 540 132"
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Scroll-traced waveform transforming disjointed business friction into a smooth customer rhythm line"
              >
                {/* Reference Jagged Friction Line */}
                <path
                  data-story-chaos="1"
                  d="M 18,74 L 62,38 L 96,98 L 138,32 L 176,102 L 218,46 L 260,84"
                  fill="none"
                  stroke="#F2E7E1"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />

                {/* Smooth Scrubbed Indian Rhythm Sine -> Direct Flow Path */}
                <path
                  data-story-rhythm="1"
                  d="M 18,66 Q 52,24 86,66 T 154,66 T 222,66 T 290,66 L 522,66"
                  fill="none"
                  stroke="#FF9B29"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Architectural Indian Kolam Diamond & Endpoint Nodes */}
                <g data-story-node="1">
                  <circle cx="18" cy="66" r="9" fill="#F2E7E1" stroke="#2329A8" strokeWidth="3" />
                  <text x="18" y="114" textAnchor="middle" fill="#F2E7E1" fontSize="11" fontFamily="monospace" fontWeight="700">
                    IDEA
                  </text>
                </g>

                <g data-story-node="2">
                  <polygon points="270,48 288,66 270,84 252,66" fill="#2329A8" stroke="#FF9B29" strokeWidth="3.5" />
                  <text x="270" y="114" textAnchor="middle" fill="#FF9B29" fontSize="11" fontFamily="monospace" fontWeight="700">
                    RYTHAMO ENGINEERING
                  </text>
                </g>

                <g data-story-node="3">
                  <circle cx="522" cy="66" r="10" fill="#FF9B29" stroke="#F2E7E1" strokeWidth="3" />
                  <text x="506" y="114" textAnchor="end" fill="#F2E7E1" fontSize="11" fontFamily="monospace" fontWeight="700">
                    CLIENT REACH
                  </text>
                </g>
              </svg>
            </div>

            <div className="mt-6 flex items-end justify-between gap-4">
              <div className="text-6xl sm:text-7xl font-black tracking-tighter text-[#F2E7E1]/90 leading-none">
                01.
              </div>
              <p className="font-mono text-xs text-[#F2E7E1]/80 text-right max-w-xs">
                Why the name Rythamo: aligning software engineering directly with how Indian businesses and their customers move.
              </p>
            </div>
          </div>
        </div>

        {/* Right Editorial Story Copy */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <span className="inline-flex self-start items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-[#FF9B29] text-[#2329A8]">
            Digitize India &middot; Global Standard
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Built to make accessible software move in harmony with your business.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-[#2329A8]/88">
            Great local founders and growing enterprises deserve better than slow templates or fragmented spreadsheets. Rythamo Studio was founded to bridge technical execution and everyday usability across India and international teams.
          </p>

          <p className="text-base sm:text-lg leading-relaxed text-[#2329A8]/88">
            When product speed, accessible interfaces, and clear customer journeys align, technology stops feeling heavy — businesses and customers move together in one coherent rhythm.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-3xl bg-white/80 border border-[#2329A8]/18">
              <div className="font-mono text-xs font-bold text-[#2329A8]/70 uppercase">Accessible Reach</div>
              <div className="text-lg font-extrabold mt-1">Clear interfaces on every screen</div>
            </div>
            <div className="p-5 rounded-3xl bg-[#2329A8] text-[#F2E7E1]">
              <div className="font-mono text-xs font-bold text-[#FF9B29] uppercase">Verified Shipping</div>
              <div className="text-lg font-extrabold mt-1">Google Play + Custom Platforms</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
