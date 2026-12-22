'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import PushpaMascot from '@/components/PushpaMascot';
import { RY_CENTERED_PATHS } from '@/lib/brandVectors';
import { Check, Copy, Mail } from 'lucide-react';

const Dither = dynamic(() => import('@/components/Dither'), { ssr: false });
const SlideCommit = dynamic(() => import('@/components/SlideCommit'), { ssr: false });
const TechText = dynamic(() => import('@/components/TechText'), { ssr: false });

export default function ClosingSlideContent({ isActive = true }: { isActive?: boolean }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText('rythamolinux@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSlideEmail = async () => {
    navigator.clipboard?.writeText('rythamolinux@gmail.com');
    window.location.href = 'mailto:rythamolinux@gmail.com';
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden text-[#F2E7E1]">
      {/* Full-Bleed Interactive React Bits <Dither /> Canvas in Rythamo Palette (Active Slide Only) */}
      <div className="absolute inset-0 z-0 bg-[#161968]">
        {isActive && (
          <Dither
            palette={['#161968', '#2329A8', '#FF9B29', '#F2E7E1']}
            backgroundColor="#161968"
            ditherMode="bayer"
            colorNum={4}
            pixelSize={3}
            waveSpeed={0.045}
            waveFrequency={2.6}
            waveAmplitude={0.32}
            contrast={1.12}
            brightness={-0.02}
            enableMouseInteraction={true}
            mouseEffect="reveal"
            mouseRadius={0.28}
            mouseStrength={0.95}
            clickRipple={true}
            intro={false}
            dpr={1.25}
            paused={!isActive}
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#161968]/72 via-[#161968]/52 to-[#161968]/82 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Monumental Centered Winking Mascot Flower Backdrop framing MaskedHeading */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="w-[240px] h-[240px] sm:w-[520px] sm:h-[520px] lg:w-[640px] lg:h-[640px] flex items-center justify-center opacity-[0.17]">
          <PushpaMascot
            ghostWhite={true}
            expression="wink"
            alive={false}
            size={640}
            label="Rythamo closing mascot backdrop silhouette"
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Top-Right Guiding Mascot Waypoint tucked cleanly below navbar */}
      <div
        data-mascot-marker="6"
        className="flex absolute top-[62px] right-4 sm:top-20 sm:right-10 lg:right-14 w-16 h-16 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-2xl pointer-events-none z-20"
        aria-hidden="true"
      />

      {/* Main Open-Canvas Closing CTA Content */}
      <div className="relative z-10 w-full mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 my-auto pt-[64px] pb-3 sm:pt-24 sm:pb-10 text-center flex flex-col justify-center items-center gap-2.5 sm:gap-5 lg:gap-6">
        <div className="w-full max-w-5xl h-[82px] sm:h-[210px] lg:h-[250px] relative mx-auto">
          {isActive ? (
            <TechText
              text="IN RHYTHM."
              fontWeight={800}
              fontSize={165}
              letterSpacing={-0.04}
              color="#F2E7E1"
              accentColor="#FF9B29"
              reveal="letter"
              dashLength={5}
              dashGap={3}
              strokeWidth={2}
              specks={16}
              intro="none"
              clickKick={true}
              draggable={true}
              guides={false}
              paused={!isActive}
            />
          ) : (
            <h2 className="text-4xl sm:text-7xl font-black tracking-tight text-[#F2E7E1] h-full flex items-center justify-center">
              IN RHYTHM.
            </h2>
          )}
        </div>

        <p className="text-[13px] sm:text-lg lg:text-xl text-[#F2E7E1]/92 max-w-2xl leading-snug sm:leading-relaxed drop-shadow-sm">
          Bring your product into rhythm — reach out directly for a custom app, high-speed Next.js site, or sprint.
        </p>

        <div className="mx-auto w-full max-w-2xl rounded-2xl border border-[#F2E7E1]/25 bg-[#161968]/60 px-4 py-3 text-left backdrop-blur-[2px] sm:px-5 sm:py-4">
          <h2 className="font-mono text-[9.5px] font-bold uppercase tracking-[0.15em] text-[#FF9B29] sm:text-[11px]">
            What Rythamo Studio builds
          </h2>
          <p className="mt-1 text-[11px] leading-snug text-[#F2E7E1]/88 sm:text-sm sm:leading-relaxed">
            Rythamo Studio builds custom mobile apps and web platforms for growing businesses — one
            core workflow, one launch, fixed price in the Blueprint. Website Launch starts from
            ₹1,00,000; Custom Build from ₹2,00,000; Rhythm Care from ₹12,000/mo.
          </p>
        </div>

        {/* High-Contrast Radiant Saffron <SlideCommit /> CTA + Copy Action */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3.5 pt-1 w-full">
          <SlideCommit
            label="Slide to Email Studio"
            doneLabel="Opening Mail"
            trackColor="#FF9B29"
            handleColor="#FFFFFF"
            labelColor="#161968"
            successColor="#22c55e"
            width={300}
            height={52}
            radius={26}
            icon={<Mail className="w-5 h-5" />}
            onConfirm={handleSlideEmail}
            holdMs={1500}
            className="shadow-[0_14px_38px_rgba(255,155,41,0.36)] ring-2 ring-[#F2E7E1]/85 rounded-full"
          />

          <button
            type="button"
            onClick={handleCopy}
            className="m3-btn-outlined min-h-[48px] sm:min-h-[58px] px-5 sm:px-6 py-2 border-2 border-[#F2E7E1]/60 bg-[#161968]/88 text-[#F2E7E1] hover:border-[#FF9B29] hover:text-[#FF9B29] font-mono text-[11px] sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer backdrop-blur-[2px] shadow-lg"
          >
            {copied ? <Check className="w-4 h-4 text-[#FF9B29]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy rythamolinux@gmail.com'}</span>
          </button>
        </div>
      </div>

      {/* Minimal Footer Strip */}
      <footer className="relative z-10 w-full px-5 sm:px-8 lg:px-14 xl:px-16 pb-3 pt-2.5 sm:pb-5 sm:pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 border-t border-[#F2E7E1]/20 text-[11px] sm:text-xs font-mono text-[#F2E7E1]/85">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 440 440" className="w-6 h-6" aria-hidden="true">
            {RY_CENTERED_PATHS.map((d, i) => (
              <path key={i} d={d} fill="#F2E7E1" />
            ))}
          </svg>
          <span>RYTHAMO STUDIO &middot; INDIA &rarr; GLOBAL</span>
        </div>
        <nav aria-label="Footer links" className="flex flex-wrap gap-5 sm:gap-6 font-bold">
          <Link href="/services/" className="hover:text-[#FF9B29]">
            Services
          </Link>
          <Link href="/services/#plans" className="hover:text-[#FF9B29]">
            Plans
          </Link>
          <Link href="/guides/" className="hover:text-[#FF9B29]">
            Guides
          </Link>
          <Link href="/press/" className="hover:text-[#FF9B29]">
            Press
          </Link>
          <Link href="/work/" className="hover:text-[#FF9B29]">
            Work
          </Link>
          <Link href="/facts/" className="hover:text-[#FF9B29]">
            Facts
          </Link>
          <Link href="/team/" className="hover:text-[#FF9B29]">
            Team
          </Link>
          <a
            href="https://github.com/Rythamo8055"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF9B29]"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/vishnu-vardhan8055"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF9B29]"
          >
            LinkedIn
          </a>
          <Link href="/privacy/" className="hover:text-[#FF9B29]">
            Privacy
          </Link>
          <Link href="/terms/" className="hover:text-[#FF9B29]">
            Terms
          </Link>
        </nav>
      </footer>
    </div>
  );
}
