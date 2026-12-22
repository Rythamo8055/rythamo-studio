import React from "react";

export interface AnswerItem {
  question: string;
  answer: string;
}

interface AnswerBlocksProps {
  id: string;
  eyebrow?: string;
  title: string;
  lede: string;
  items: AnswerItem[];
}

export default function AnswerBlocks({
  id,
  eyebrow = "Straight answers",
  title,
  lede,
  items,
}: AnswerBlocksProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-[#2329A8] text-[#F2E7E1] px-5 sm:px-8 lg:px-14 xl:px-16 pb-14 md:pb-20"
    >
      <div className="mx-auto max-w-6xl border-t border-[#F2E7E1]/18 pt-10 md:pt-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF9B29]">
              <span className="h-3 w-3 bg-[#FF9B29]" aria-hidden="true" />
              {eyebrow}
            </div>
            <h2
              id={`${id}-heading`}
              className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.02]"
            >
              {title}
            </h2>
            <p className="mt-4 max-w-sm text-sm sm:text-base leading-relaxed text-[#F2E7E1]/78">
              {lede}
            </p>
          </div>

          <dl className="lg:col-span-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {items.map((item, index) => (
              <div key={item.question} className="border-t border-[#F2E7E1]/22 pt-5">
                <dt className="flex gap-3">
                  <span className="pt-1.5 font-mono text-[11px] font-bold tracking-[0.1em] text-[#FF9B29]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg sm:text-xl font-extrabold leading-snug tracking-tight">
                    {item.question}
                  </span>
                </dt>
                <dd className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#F2E7E1]/84 sm:pl-8">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
