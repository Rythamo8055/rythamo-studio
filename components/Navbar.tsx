'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import CardNav, { type CardNavCardItem, type CardNavLinkItem } from '@/components/CardNav';
import { RY_CENTERED_PATHS } from '@/lib/brandVectors';
import { MASCOT_STYLE_OPTIONS, type MascotStyleVariant } from '@/lib/mascotTypes';

const SlideCommit = dynamic(() => import('@/components/SlideCommit'), { ssr: false });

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
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastYRef = useRef(0);
  const menuOpenRef = useRef(false);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  const handleMenuOpenChange = useCallback((next: boolean) => {
    setMenuOpen(next);
    if (next) setIsHidden(false);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    lastYRef.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastYRef.current;
      lastYRef.current = y;

      if (menuOpenRef.current || y <= 52) {
        setIsHidden(false);
        return;
      }
      if (delta > 5) {
        setIsHidden(true);
      } else if (delta < -4) {
        setIsHidden(false);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.clientY <= 68) {
        setIsHidden(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  const cycleStyle = useCallback(() => {
    const idx = MASCOT_STYLE_OPTIONS.findIndex((o) => o.id === mascotStyle);
    const next = MASCOT_STYLE_OPTIONS[(idx + 1) % MASCOT_STYLE_OPTIONS.length];
    onChangeMascotStyle(next.id);
  }, [mascotStyle, onChangeMascotStyle]);

  const activeStyleLabel =
    MASCOT_STYLE_OPTIONS.find((o) => o.id === mascotStyle)?.label ?? 'Clay Saffron';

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
          { label: 'Services Page', href: '/services/' },
          { label: 'Plans & Pricing', href: '/services/#plans' },
          { label: 'Selected Work Page', href: '/work/' },
          { label: 'Guides & Case Studies', href: '/guides/' },
          { label: 'Press Kit', href: '/press/' },
        ],
      },
      {
        label: 'The Team',
        description: 'Direct collaboration with builders & M3 designers.',
        bgColor: '#FF9B29',
        textColor: '#161968',
        links: [
          { label: 'Team Overview', href: '/#team', slideIdx: 4 },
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

  const navHidden = isHidden && !menuOpen;

  return (
    <header
      data-nav-hidden={navHidden ? 'true' : 'false'}
      onFocusCapture={() => setIsHidden(false)}
      style={{
        transform: navHidden ? 'translate3d(0, -135%, 0)' : 'translate3d(0, 0, 0)',
        opacity: navHidden ? 0 : 1,
        pointerEvents: navHidden ? 'none' : 'auto',
      }}
      className="fixed top-2 inset-x-0 z-[90] px-2.5 sm:top-3.5 sm:px-6 lg:px-8 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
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
          label: 'Slide to Start',
          href: '/#contact-cta',
          onClick: (event) => {
            if (onJumpToSlide) {
              event.preventDefault();
              onJumpToSlide(6);
            }
          },
        }}
        ctaCustom={(narrow, closeMenu) => (
          <SlideCommit
            label={narrow ? 'Slide to Start Project' : 'Slide to Start'}
            doneLabel="Let's Go!"
            trackColor="#161968"
            handleColor="#FF9B29"
            labelColor="#F2E7E1"
            successColor="#22c55e"
            width={narrow ? 280 : 186}
            height={narrow ? 44 : 42}
            radius={21}
            holdMs={850}
            onConfirm={() => {
              closeMenu();
              if (onJumpToSlide) onJumpToSlide(6);
              else router.push('/#contact-cta');
            }}
          />
        )}
        theme="light"
        surface="solid"
        openOn="click"
        open={menuOpen}
        onOpenChange={handleMenuOpenChange}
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
