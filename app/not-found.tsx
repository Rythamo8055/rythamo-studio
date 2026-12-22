'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PushpaMascot from '@/components/PushpaMascot';
import type { MascotExpression } from '@/lib/mascotTypes';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  const [exp, setExp] = useState<MascotExpression>('delight');

  return (
    <main
      id="main-content"
      className="min-h-screen w-full bg-[#2329A8] text-[#F2E7E1] flex flex-col justify-between py-5 lg:py-7 overflow-x-hidden"
    >
      <header className="w-full px-5 sm:px-8 lg:px-14 flex items-center justify-between border-b border-[#F2E7E1]/20 pb-4">
        <Link
          href="/"
          className="font-mono text-sm font-bold tracking-wider text-[#F2E7E1] hover:text-[#FF9B29] flex items-center gap-2"
        >
          <span>Rythamo</span>
          <span className="text-[#FF9B29]">&gt;_</span>
          <span>STUDIO</span>
        </Link>
        <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#FF9B29]">
          ERROR 404 &middot; NO SITE HERE
        </span>
      </header>

      <section className="w-full px-5 sm:px-8 lg:px-14 my-auto py-4 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        {/* Free-floating lively mascot without container box */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <PushpaMascot
            styleVariant="outline"
            expression={exp}
            hoverExpression="wink"
            surface="indigo"
            alive={true}
            size={295}
            className="w-52 h-52 sm:w-64 sm:h-64 lg:w-[295px] lg:h-[295px]"
            label="Rythamo 404 mascot"
            onClick={() =>
              setExp((prev) =>
                prev === 'delight'
                  ? 'wink'
                  : prev === 'wink'
                    ? 'excited'
                    : prev === 'excited'
                      ? 'happy'
                      : prev === 'happy'
                        ? 'rhythm'
                        : 'delight'
              )
            }
          />
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4 lg:gap-5">
          {/* Custom Architectural 404 Display Numeral */}
          <div className="flex items-center gap-4 select-none" aria-label="404">
            <svg
              viewBox="0 0 420 132"
              className="w-60 sm:w-80 lg:w-[360px] h-auto"
              role="img"
              aria-label="Custom 404 Numeral"
            >
              {/* '4' */}
              <path
                d="M 78 16 L 20 84 L 94 84 M 78 16 L 78 116"
                fill="none"
                stroke="#FF9B29"
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* '0' framed as M3 squircle ring with terminal prompt */}
              <rect
                x="146"
                y="16"
                width="102"
                height="100"
                rx="32"
                fill="none"
                stroke="#F2E7E1"
                strokeWidth="20"
              />
              <path
                d="M 183 54 L 198 66 L 183 78 M 204 82 L 222 82"
                fill="none"
                stroke="#FF9B29"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* '4' */}
              <path
                d="M 358 16 L 300 84 L 374 84 M 358 16 L 358 116"
                fill="none"
                stroke="#FF9B29"
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.03]">
            404 — No site or page here.
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-[#F2E7E1]/88 max-w-2xl leading-relaxed">
            There is no page at this address. Check the URL or return to the main Rythamo Studio website.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/"
              onMouseEnter={() => setExp('happy')}
              onMouseLeave={() => setExp('delight')}
              className="m3-btn-primary inline-flex items-center gap-2.5 px-7 py-4 bg-[#FF9B29] text-[#2329A8] font-bold text-sm lg:text-base"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/team"
              className="m3-btn-outlined inline-flex items-center gap-2 px-7 py-4 border-2 border-[#F2E7E1]/35 text-[#F2E7E1] hover:border-[#FF9B29] font-bold text-sm lg:text-base"
            >
              <span>Studio Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="w-full px-5 sm:px-8 lg:px-14 border-t border-[#F2E7E1]/15 pt-4 flex flex-wrap justify-between gap-4 font-mono text-xs text-[#F2E7E1]/75">
        <span>RYTHAMO STUDIO &middot; 404</span>
        <span>RYTHAMO.QZZ.IO</span>
      </footer>
    </main>
  );
}
