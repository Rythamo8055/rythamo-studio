'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PushpaMascot from '@/components/PushpaMascot';
import { Marquee } from '@/components/ui/marquee';
import { RY_CENTERED_PATHS } from '@/lib/brandVectors';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import { Check, Copy, Mail } from 'lucide-react';

interface FooterSectionProps {
  mascotStyle: MascotStyleVariant;
}

export default function FooterSection({ mascotStyle }: FooterSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText('rythamolinux@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact-cta"
      className="relative bg-[#2329A8] bg-jaali-indigo text-[#F2E7E1] pt-24 pb-12 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Reference Slide 7 Inspired Closing Stage */}
        <div className="relative rounded-[2.5rem] bg-[#161968] border-2 border-[#FF9B29]/60 p-8 sm:p-14 text-center flex flex-col items-center gap-7 shadow-2xl">
          {/* Playful Top-Left Peeking Mascot */}
          <div className="hidden sm:block absolute -top-10 left-8 -rotate-12">
            <PushpaMascot
              styleVariant={mascotStyle}
              expression="delight"
              hoverExpression="wink"
              surface="indigo"
              size={92}
              label="Rythamo Studio mascot waving at closing section"
            />
          </div>

          {/* Playful Bottom-Right Peeking Mascot */}
          <div className="hidden sm:block absolute -bottom-8 right-8 rotate-12">
            <PushpaMascot
              styleVariant={mascotStyle}
              expression="happy"
              hoverExpression="excited"
              surface="indigo"
              size={88}
              label="Rythamo Studio mascot inviting project inquiry"
            />
          </div>

          <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF9B29]">
            LET&apos;S BUILD SOMETHING ACCESSIBLE
          </span>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight uppercase leading-[0.98] max-w-3xl">
            Bring your product <span className="text-[#FF9B29]">into rhythm.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#F2E7E1]/85 max-w-xl leading-relaxed">
            Ready to launch a mobile app, modernize a sluggish company website, or build a custom digital platform with direct engineering focus?
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="mailto:rythamolinux@gmail.com"
              className="ry-interactive min-h-[50px] px-7 py-3 rounded-full bg-[#FF9B29] text-[#2329A8] font-bold text-sm inline-flex items-center gap-2.5 shadow-xl"
            >
              <Mail className="w-4 h-4" />
              <span>Email Studio Desk</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="ry-interactive min-h-[50px] px-6 py-3 rounded-full border-2 border-[#F2E7E1]/35 text-[#F2E7E1] hover:border-[#FF9B29] hover:text-[#FF9B29] font-mono text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#FF9B29]" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied: rythamolinux@gmail.com' : 'Copy rythamolinux@gmail.com'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Brand Marquee */}
      <div className="mt-16 border-y border-[#F2E7E1]/12">
        <Marquee
          text="RYTHAMO STUDIO · SOFTWARE IN RHYTHM WITH YOUR CUSTOMERS ·"
          fontSize="xl"
          duration={28}
        />
      </div>

      {/* Clean SEO Footer Links */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 text-xs font-mono">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 440 440" className="w-8 h-8" aria-hidden="true">
            {RY_CENTERED_PATHS.map((d, i) => (
              <path key={i} d={d} fill="#F2E7E1" />
            ))}
          </svg>
          <div>
            <div className="font-bold text-sm text-[#F2E7E1]">RYTHAMO STUDIO</div>
            <div className="text-[#F2E7E1]/70">
              [ SOFTWARE &amp; APP ENGINEERING ] &middot; INDIA &rarr; GLOBAL
            </div>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 font-bold uppercase tracking-wider">
          <Link href="/#story" className="hover:text-[#FF9B29] transition-colors">
            Story
          </Link>
          <Link href="/#services" className="hover:text-[#FF9B29] transition-colors">
            Services
          </Link>
          <Link href="/services/#plans" className="hover:text-[#FF9B29] transition-colors">
            Plans
          </Link>
          <Link href="/guides/" className="hover:text-[#FF9B29] transition-colors">
            Guides
          </Link>
          <Link href="/press/" className="hover:text-[#FF9B29] transition-colors">
            Press
          </Link>
          <Link href="/team" className="hover:text-[#FF9B29] transition-colors">
            Team
          </Link>
          <Link href="/#work" className="hover:text-[#FF9B29] transition-colors">
            Work
          </Link>
          <Link href="/facts/" className="hover:text-[#FF9B29] transition-colors">
            Facts
          </Link>
          <a
            href="https://github.com/Rythamo8055"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF9B29] transition-colors"
          >
            GitHub
          </a>
          <Link href="/privacy/" className="hover:text-[#FF9B29] transition-colors">
            Privacy
          </Link>
          <Link href="/terms/" className="hover:text-[#FF9B29] transition-colors">
            Terms
          </Link>
        </nav>

        <div className="text-[#F2E7E1]/65">
          {`© ${new Date().getFullYear()} Rythamo Studio · Built in Rhythm`}
        </div>
      </div>
    </footer>
  );
}
