import type { FaqItem } from '@/lib/guides';

interface FaqBlocksProps {
  items: FaqItem[];
  heading?: string;
  id?: string;
}

export default function FaqBlocks({ items, heading = 'Questions people ask first', id = 'faq' }: FaqBlocksProps) {
  if (!items.length) return null;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mt-14 border-t-2 border-[#2329A8] pt-8">
      <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/70">
        <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
        Straight answers
      </div>
      <h2 id={`${id}-heading`} className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
        {heading}
      </h2>
      <dl className="mt-6 grid gap-x-8 gap-y-7 md:grid-cols-2">
        {items.map((item, index) => (
          <div key={item.question} className="border-t border-[#2329A8]/18 pt-4">
            <dt className="flex gap-3">
              <span className="pt-0.5 font-mono text-[11px] font-bold tracking-[0.08em] text-[#FF9B29]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-lg font-extrabold leading-snug tracking-tight">
                {item.question}
              </span>
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-[#2329A8]/84 sm:pl-8">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
