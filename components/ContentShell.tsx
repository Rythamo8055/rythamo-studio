import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export interface Crumb {
  label: string;
  href?: string;
}

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/guides/', label: 'Guides' },
  { href: '/work/', label: 'Work' },
  { href: '/press/', label: 'Press' },
  { href: '/facts/', label: 'Facts' },
  { href: '/team/', label: 'Team' },
];

const FOOTER_LINKS = [
  { href: '/services/#plans', label: 'Plans' },
  { href: '/guides/', label: 'Guides' },
  { href: '/press/', label: 'Press' },
  { href: '/privacy/', label: 'Privacy' },
  { href: '/terms/', label: 'Terms' },
  { href: '/sitemap.xml', label: 'Sitemap' },
];

interface ContentShellProps {
  children: ReactNode;
  breadcrumbs?: Crumb[];
}

export default function ContentShell({ children, breadcrumbs }: ContentShellProps) {
  return (
    <div className="min-h-screen bg-[#F2E7E1] text-[#2329A8]">
      <header className="border-b border-[#2329A8]/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" aria-label="Rythamo Studio home" className="inline-flex w-fit items-center">
            <Image
              src="/brand/lockup-v1-indigo.svg"
              alt="Rythamo Studio — Software & App Engineering. Software in rhythm with your customers."
              width={242}
              height={96}
              priority
              className="h-auto w-[220px] sm:w-[242px]"
            />
          </Link>
          <nav
            aria-label="Content page navigation"
            className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#2329A8]/72 transition-colors hover:text-[#2329A8]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/62"
          >
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-2">
                  {index > 0 ? (
                    <span aria-hidden="true" className="text-[#FF9B29]">
                      /
                    </span>
                  ) : null}
                  {crumb.href && !isLast ? (
                    <Link href={crumb.href} className="transition-colors hover:text-[#2329A8]">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current={isLast ? 'page' : undefined} className="text-[#2329A8]/85">
                      {crumb.label}
                    </span>
                  )}
                </span>
              );
            })}
          </nav>
        ) : null}

        {children}
      </main>

      <footer className="border-t border-[#2329A8]/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#2329A8]/65 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <span>© 2026 Rythamo Studio · Software &amp; App Engineering · India → Global</span>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[#2329A8]">
                {item.label}
              </Link>
            ))}
            <a href="mailto:rythamolinux@gmail.com" className="hover:text-[#2329A8]">
              rythamolinux@gmail.com
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
