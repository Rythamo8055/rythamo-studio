'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Check } from 'lucide-react';
import ScrollHighlightText from '@/components/ScrollHighlightText';
import {
  ADDON_GROUPS,
  COMMON_BASELINE,
  OUT_OF_SCOPE_LINE,
  PLANS,
  PLAN_TERMS,
} from '@/lib/plans';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function PlansSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const cards = gsap.utils.toArray<HTMLElement>('[data-plan-card]', root);
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        { y: 30, opacity: 0.62, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          ease: 'power3.out',
          stagger: 0.09,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 70%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="plans"
      ref={sectionRef}
      aria-labelledby="plans-heading"
      className="relative scroll-mt-24 border-y-2 border-[#2329A8]/12 bg-[#F2E7E1] px-5 py-20 text-[#2329A8] sm:px-8 md:py-28 lg:px-14 xl:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2329A8]/75">
              <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
              Plans &amp; packages
            </div>
            <h2
              id="plans-heading"
              className="mt-4 text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl"
            >
              Three ways to work with Rythamo Studio.
            </h2>
          </div>
          <ScrollHighlightText
            block
            className="text-sm leading-relaxed text-[#2329A8]/82 sm:text-base lg:col-span-4"
            before="Default inclusions for any growing business, plus optional add-ons you negotiate per project. Prices below are starting anchors — your "
            highlight="final fixed price"
            after=" is written in the one-page Blueprint."
          />
        </div>

        {/* Common baseline */}
        <div className="mt-8 rounded-2xl border-2 border-[#2329A8]/15 bg-[#2329A8]/5 p-5 sm:p-6">
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2329A8]">
            <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
            Included in every plan
          </div>
          <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {COMMON_BASELINE.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[13.5px] font-semibold leading-snug text-[#2329A8]/90"
              >
                <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-[#2329A8] text-[#FF9B29]">
                  <Check className="h-2.5 w-2.5 stroke-[3.5]" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Plans */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {PLANS.map((plan) => {
            const [priceLead, ...priceRest] = plan.price.primary.split(' ');
            const priceMain = priceRest.join(' ');
            const flagship = Boolean(plan.flagship);

            return (
              <article
                key={plan.id}
                data-plan-card
                className={`flex flex-col rounded-[2rem] border-2 p-6 sm:p-7 ${
                  flagship
                    ? 'border-[#2329A8] bg-[#2329A8] text-[#F2E7E1] shadow-2xl'
                    : 'border-[#2329A8] bg-[#F2E7E1] text-[#2329A8] shadow-[0_10px_28px_rgba(35,41,168,0.07)]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-9 min-w-11 items-center justify-center rounded-lg bg-[#FF9B29] px-2.5 font-mono text-sm font-bold text-[#2329A8]">
                    {plan.num}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${
                      flagship ? 'text-[#F2E7E1]/68' : 'text-[#2329A8]/60'
                    }`}
                  >
                    {plan.tag}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-extrabold leading-none tracking-tight sm:text-[2rem]">
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 font-mono text-[10.5px] font-bold uppercase leading-relaxed tracking-[0.11em] ${
                    flagship ? 'text-[#F2E7E1]/66' : 'text-[#2329A8]/62'
                  }`}
                >
                  {plan.offer}
                </p>

                <p
                  className={`mt-4 border-t-2 pt-4 text-sm font-medium leading-relaxed ${
                    flagship
                      ? 'border-[#F2E7E1]/20 text-[#F2E7E1]/88'
                      : 'border-[#2329A8]/15 text-[#2329A8]/86'
                  }`}
                >
                  {plan.forWho}
                </p>

                {/* Anchor price */}
                <div
                  className={`mt-5 border-t-2 pt-5 ${
                    flagship ? 'border-[#FF9B29]/70' : 'border-[#2329A8]/20'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span
                      className={`text-base font-bold ${
                        flagship ? 'text-[#F2E7E1]/72' : 'text-[#2329A8]/68'
                      }`}
                    >
                      {priceLead}
                    </span>
                    <span className="text-[2.05rem] font-black leading-none tracking-[-0.03em] sm:text-[2.35rem]">
                      {priceMain}
                    </span>
                    {plan.price.suffix ? (
                      <span
                        className={`font-mono text-[11px] font-bold uppercase tracking-[0.12em] ${
                          flagship ? 'text-[#F2E7E1]/68' : 'text-[#2329A8]/62'
                        }`}
                      >
                        {plan.price.suffix}
                      </span>
                    ) : null}
                  </div>

                  {plan.price.secondary ? (
                    <div className="mt-2 text-sm font-extrabold tracking-tight">
                      {plan.price.secondary}
                    </div>
                  ) : null}

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span
                      className={`inline-flex rounded-md px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.09em] ${
                        flagship
                          ? 'bg-[#FF9B29] text-[#2329A8]'
                          : 'border border-[#2329A8]/25 text-[#2329A8]/80'
                      }`}
                    >
                      {plan.price.intl}
                    </span>
                  </div>

                  {plan.price.sub ? (
                    <p
                      className={`mt-3 font-mono text-[10.5px] font-bold uppercase leading-relaxed tracking-[0.08em] ${
                        flagship ? 'text-[#F2E7E1]/72' : 'text-[#2329A8]/68'
                      }`}
                    >
                      {plan.price.sub}
                    </p>
                  ) : null}
                </div>

                {/* Includes */}
                <div
                  className={`mt-5 border-t-2 pt-4 ${
                    flagship ? 'border-[#F2E7E1]/20' : 'border-[#2329A8]/15'
                  }`}
                >
                  <div
                    className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] ${
                      flagship ? 'text-[#FF9B29]' : 'text-[#2329A8]/64'
                    }`}
                  >
                    Default includes
                  </div>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {plan.includes.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-[13.5px] font-medium leading-snug ${
                          flagship ? 'text-[#F2E7E1]/92' : 'text-[#2329A8]/92'
                        }`}
                      >
                        <span
                          className="mt-[5px] h-1.5 w-1.5 flex-none bg-[#FF9B29]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer meta */}
                <div
                  className={`mt-auto pt-5 ${
                    flagship ? 'text-[#F2E7E1]/68' : 'text-[#2329A8]/66'
                  }`}
                >
                  <div
                    className={`border-t-2 pt-4 ${
                      flagship ? 'border-[#F2E7E1]/20' : 'border-[#2329A8]/15'
                    }`}
                  >
                    <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em]">
                      {plan.shape}
                    </div>
                    <div className="mt-1 text-xs font-semibold">{plan.priceNote}</div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Add-ons */}
        <div className="mt-6 rounded-[2rem] border-2 border-[#2329A8] p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
                Optional add-ons
              </div>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                Negotiate what you need. Nothing is added silently.
              </h3>
            </div>
            <p className="max-w-xs text-xs font-semibold leading-relaxed text-[#2329A8]/72 sm:text-right">
              Quoted separately. Only included when written into your Blueprint or Care scope.
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADDON_GROUPS.map((group) => (
              <div key={group.title}>
                <div className="border-b border-[#2329A8]/20 pb-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/75">
                  {group.title}
                </div>
                <ul className="mt-3 flex flex-col gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13.5px] font-medium leading-snug text-[#2329A8]/90"
                    >
                      <span
                        className="font-mono text-xs font-bold leading-5 text-[#FF9B29]"
                        aria-hidden="true"
                      >
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-[#2329A8]/20 pt-4 text-xs font-semibold leading-relaxed text-[#2329A8]/72 sm:flex-row sm:justify-between sm:gap-6">
            <span>
              <strong className="font-bold uppercase tracking-wider text-[#2329A8]">
                Out of scope until written in:
              </strong>{' '}
              {OUT_OF_SCOPE_LINE}
            </span>
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] sm:max-w-xs sm:text-right">
              Every add-on is quoted separately before work starts.
            </span>
          </div>
        </div>

        {/* Terms + CTA */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border-2 border-[#2329A8]/15 bg-[#2329A8]/5 p-6 lg:col-span-7">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
              How the quote works
            </div>
            <ul className="mt-4 grid gap-2.5">
              {PLAN_TERMS.map((term) => (
                <li
                  key={term}
                  className="flex items-start gap-2.5 text-[13px] font-medium leading-relaxed text-[#2329A8]/88"
                >
                  <span className="mt-[7px] h-1.5 w-1.5 flex-none bg-[#FF9B29]" aria-hidden="true" />
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl bg-[#2329A8] p-6 text-[#F2E7E1] lg:col-span-5">
            <div>
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF9B29]">
                Pick a starting point
              </div>
              <p className="mt-3 text-lg font-extrabold leading-snug tracking-tight">
                Not sure which plan fits? Start with a 20-minute Rhythm Call.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#F2E7E1]/78">
                We map the one workflow worth fixing first and send a one-page Blueprint with the
                fixed price.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href="/#contact-cta"
                className="m3-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#FF9B29] px-5 text-sm font-extrabold text-[#161968] hover:bg-[#FFFFFF]"
              >
                <span>Start a Rhythm Call</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="mailto:rythamolinux@gmail.com"
                className="m3-btn-outlined inline-flex min-h-[46px] items-center justify-center border-2 border-[#F2E7E1]/45 px-5 font-mono text-[11px] font-bold text-[#F2E7E1] hover:border-[#FF9B29] hover:text-[#FF9B29]"
              >
                rythamolinux@gmail.com
              </a>
            </div>
          </div>
        </div>

        <nav
          aria-label="Service details and guides"
          className="mt-6 flex flex-col gap-3 rounded-2xl border-2 border-[#2329A8]/15 bg-[#2329A8]/5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
            Go deeper
          </div>
          <div className="flex flex-wrap gap-2.5">
            {[
              { href: '/services/mobile-apps/', label: 'Custom Mobile Apps' },
              { href: '/services/web-platforms/', label: 'Next.js Web Platforms' },
              { href: '/services/rhythm-care/', label: 'Rhythm Care details' },
              { href: '/guides/', label: 'Guides & case studies' },
              { href: '/press/', label: 'Press kit' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#2329A8]/25 bg-[#F2E7E1] px-3 py-2 text-xs font-bold text-[#2329A8] transition-colors hover:border-[#2329A8] hover:bg-[#2329A8] hover:text-[#F2E7E1]"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#FF9B29]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
