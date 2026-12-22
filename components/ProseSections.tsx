import type { ContentSection } from '@/lib/guides';

export default function ProseSections({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="mt-12 space-y-12">
      {sections.map((section, index) => (
        <section
          key={section.heading}
          id={section.id ?? `section-${index + 1}`}
          className="scroll-mt-24"
        >
          <h2 className="max-w-3xl text-2xl font-extrabold leading-tight tracking-tight sm:text-[2rem]">
            {section.heading}
          </h2>

          {section.paragraphs?.map((paragraph) => (
            <p
              key={paragraph.slice(0, 48)}
              className="mt-4 max-w-3xl text-[15.5px] leading-relaxed text-[#2329A8]/86 sm:text-base"
            >
              {paragraph}
            </p>
          ))}

          {section.bullets ? (
            <ul className="mt-5 grid max-w-3xl gap-2.5">
              {section.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-[15.5px] font-medium leading-relaxed text-[#2329A8]/90"
                >
                  <span className="mt-[9px] h-1.5 w-1.5 flex-none bg-[#FF9B29]" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {section.steps ? (
            <ol className="mt-5 grid max-w-3xl gap-3.5">
              {section.steps.map((step, stepIndex) => (
                <li
                  key={step.slice(0, 48)}
                  className="flex items-start gap-3 text-[15.5px] font-medium leading-relaxed text-[#2329A8]/90"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-md bg-[#2329A8] font-mono text-[11px] font-bold text-[#F2E7E1]">
                    {String(stepIndex + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          ) : null}

          {section.table ? (
            <div className="mt-5 max-w-4xl overflow-x-auto rounded-2xl border-2 border-[#2329A8]/20">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                {section.table.caption ? (
                  <caption className="border-b border-[#2329A8]/15 bg-[#2329A8]/5 px-4 py-2 text-left font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#2329A8]/65">
                    {section.table.caption}
                  </caption>
                ) : null}
                <thead className="bg-[#2329A8] text-[#F2E7E1]">
                  <tr>
                    {section.table.headers.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="px-4 py-3 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em]"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row.join('|')} className="border-t border-[#2329A8]/15">
                      {row.map((cell, cellIndex) => (
                        <td
                          key={`${row[0]}-${cellIndex}`}
                          className={`px-4 py-3 align-top leading-snug text-[#2329A8]/88 ${
                            cellIndex === 0 ? 'font-bold' : ''
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {section.callout ? (
            <aside className="mt-5 max-w-3xl rounded-2xl border-l-4 border-[#FF9B29] bg-[#2329A8]/5 px-5 py-4">
              {section.callout.title ? (
                <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2329A8]/68">
                  {section.callout.title}
                </div>
              ) : null}
              <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#2329A8]/88">
                {section.callout.text}
              </p>
            </aside>
          ) : null}
        </section>
      ))}
    </div>
  );
}
