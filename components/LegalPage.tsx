import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const topNav = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/guides/", label: "Guides" },
  { href: "/work/", label: "Work" },
  { href: "/press/", label: "Press" },
  { href: "/facts/", label: "Facts" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/terms/", label: "Terms" },
];

const documents = [
  { href: "/privacy/rythamo-day/", label: "Rythamo Day — Privacy Policy" },
  { href: "/privacy/newsgram/", label: "NewsGram · Ramannapalli — Privacy Policy" },
  { href: "/terms/", label: "Terms of Service" },
];

interface LegalPageProps {
  eyebrow: string;
  title: string;
  summary: string;
  updated: string;
  children: ReactNode;
  asideLinks?: { href: string; label: string }[];
}

export default function LegalPage({
  eyebrow,
  title,
  summary,
  updated,
  children,
  asideLinks,
}: LegalPageProps) {
  return (
    <div className="min-h-screen bg-[#F2E7E1] text-[#2329A8]">
      <header className="border-b border-[#2329A8]/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link href="/" aria-label="Rythamo Studio home" className="inline-flex w-fit items-center">
            <Image
              src="/brand/lockup-v1-indigo.svg"
              alt="Rythamo Studio — Software & App Engineering. Software in rhythm with your customers."
              width={242}
              height={96}
              priority
              className="h-auto w-[242px]"
            />
          </Link>
          <nav
            aria-label="Legal page navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em]"
          >
            {topNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#2329A8]/75 transition-colors hover:text-[#2329A8]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_286px]">
          <article className="min-w-0">
            <div className="flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#2329A8]/75">
              <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
              {eyebrow}
            </div>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[0.98] tracking-[-0.04em] sm:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#2329A8]/85">{summary}</p>
            <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/55">
              Last updated · {updated}
            </p>

            <div className="legal-doc mt-10 border-t-2 border-[#2329A8] pt-8">{children}</div>
          </article>

          <aside className="h-fit lg:sticky lg:top-6">
            <div className="rounded-2xl bg-[#2329A8] p-6 text-[#F2E7E1]">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF9B29]">
                Contact the studio
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#F2E7E1]/82">
                Privacy questions, data requests and account-deletion requests go to one inbox:
              </p>
              <a
                href="mailto:rythamolinux@gmail.com"
                className="mt-4 inline-block break-all rounded-xl border border-[#F2E7E1]/25 bg-[#161968] px-4 py-2.5 font-mono text-xs font-bold text-[#F2E7E1] transition-colors hover:border-[#FF9B29] hover:text-[#FF9B29]"
              >
                rythamolinux@gmail.com
              </a>
              {asideLinks && asideLinks.length > 0 && (
                <nav className="mt-5 flex flex-col gap-2 border-t border-[#F2E7E1]/20 pt-4">
                  {asideLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#F2E7E1]/80 underline decoration-[#FF9B29] underline-offset-4 hover:text-[#FF9B29]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              )}
            </div>

            <nav
              aria-label="Legal documents"
              className="mt-4 rounded-2xl border border-[#2329A8]/18 bg-[#E3D9D4]/65 p-6"
            >
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2329A8]/65">
                Documents
              </div>
              <div className="mt-4 flex flex-col gap-3 text-sm font-semibold">
                {documents.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-[#2329A8]/85 underline decoration-[#FF9B29] decoration-2 underline-offset-4 hover:text-[#2329A8]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </aside>
        </div>
      </main>

      <footer className="border-t border-[#2329A8]/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/65 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© 2026 Rythamo Studio · Software &amp; App Engineering · India → Global</span>
          <span className="flex flex-wrap gap-5">
            <Link href="/privacy/" className="hover:text-[#2329A8]">
              Privacy
            </Link>
            <Link href="/terms/" className="hover:text-[#2329A8]">
              Terms
            </Link>
            <a href="mailto:rythamolinux@gmail.com" className="hover:text-[#2329A8]">
              rythamolinux@gmail.com
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
