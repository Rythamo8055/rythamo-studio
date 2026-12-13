'use client';

import React, { useCallback, useMemo } from 'react';
import Link from 'next/link';
import CardNav, { type CardNavCardItem, type CardNavLinkItem } from '@/components/CardNav';
import { RY_CENTERED_PATHS } from '@/lib/brandVectors';
import { MASCOT_STYLE_OPTIONS, type MascotStyleVariant } from '@/lib/mascotTypes';

interface NavbarProps {
  mascotStyle: MascotStyleVariant;
  onChangeMascotStyle: (next: MascotStyleVariant) => void;
  onJumpToSlide?: (slideIdx: number) => void;
}

export default function Navbar({
  mascotStyle,
  onChangeMascotStyle,
  onJumpToSlide,
}: NavbarProps) {
  const cycleStyle = useCallback(() => {
    const idx = MASCOT_STYLE_OPTIONS.findIndex((o) => o.id === mascotStyle);
    const next = MASCOT_STYLE_OPTIONS[(idx + 1) % MASCOT_STYLE_OPTIONS.length];
    onChangeMascotStyle(next.id);
  }, [mascotStyle, onChangeMascotStyle]);

  const activeStyleLabel =
    MASCOT_STYLE_OPTIONS.find((o) => o.id === mascotStyle)?.label ?? 'Sticker Rim';

  const items = useMemo<CardNavCardItem[]>(
    () => [
      {
        label: 'Studio & Craft',
        description: 'Digitizing Indian businesses with coherent rhythm.',
        bgColor: '#2329A8',
        textColor: '#F2E7E1',
        links: [
          { label: 'Tech & Ecosystem', href: '/#stack', slideIdx: 1 },
          { label: 'Why Rythamo', href: '/#story', slideIdx: 2 },
          { label: 'Capabilities', href: '/#services', slideIdx: 3 },
          { label: 'Selected Work', href: '/#work', slideIdx: 5 },
        ],
      },
      {
        label: 'The Team',
        description: 'Direct collaboration with builders & M3 designers.',
        bgColor: '#FF9B29',
        textColor: '#161968',
        links: [
          { label: 'Team Puzzle Overview', href: '/#team', slideIdx: 4 },
          { label: 'Dedicated Roster Page', href: '/team' },
        ],
      },
      {
        label: 'Connect & Mode',
        description: 'Start a sprint or switch companion finish.',
        bgColor: '#FFFFFF',
        textColor: '#161968',
        links: [
          { label: 'Start a Sprint', href: '/#contact-cta', slideIdx: 6 },
          {
            label: `Companion: ${activeStyleLabel}`,
            ariaLabel: 'Switch mascot style',
            onClick: cycleStyle,
          },
          {
            label: 'GitHub @Rythamo8055',
            href: 'https://github.com/Rythamo8055',
            external: true,
          },
        ],
      },
    ],
    [activeStyleLabel, cycleStyle]
  );

  const logoElement = (
    <span className="inline-flex h-7 items-center gap-2 text-[#2329A8]">
      <svg viewBox="0 0 440 440" className="w-6 h-6 flex-shrink-0" aria-hidden="true">
        {RY_CENTERED_PATHS.map((d, i) => (
          <path key={i} d={d} fill="#2329A8" />
        ))}
      </svg>
      <span className="font-mono text-xs sm:text-sm font-extrabold tracking-tight whitespace-nowrap">
        Rythamo <span className="text-[#FF9B29]">&gt;_</span> STUDIO
      </span>
    </span>
  );

  const handleLinkClick = (
    link: CardNavLinkItem,
    _card: CardNavCardItem,
    event: React.MouseEvent
  ) => {
    if (onJumpToSlide && typeof link.slideIdx === 'number') {
      event.preventDefault();
      onJumpToSlide(link.slideIdx);
    }
  };

  return (
    <header className="fixed top-2 inset-x-0 z-[90] px-2.5 sm:top-3.5 sm:px-6 lg:px-8">
      <CardNav
        logo={logoElement}
        logoAlt="Rythamo Studio Home"
        logoHref="/"
        onLogoClick={(event) => {
          if (onJumpToSlide) {
            event.preventDefault();
            onJumpToSlide(0);
          }
        }}
        items={items}
        cta={{
          label: 'Start a Project',
          href: '/#contact-cta',
          onClick: (event) => {
            if (onJumpToSlide) {
              event.preventDefault();
              onJumpToSlide(6);
            }
          },
        }}
        theme="light"
        surface="solid"
        openOn="click"
        cardEffect="rise"
        stagger={0.1}
        bounce={0.22}
        maxWidth={1280}
        cardHeight={164}
        accentColor="#2329A8"
        menuLabel={true}
        intro={false}
        linkComponent={Link}
        onLinkClick={handleLinkClick}
        ariaLabel="Primary Navigation"
      />
    </header>
  );
}
