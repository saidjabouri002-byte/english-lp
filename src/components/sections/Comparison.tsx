import { ColumnClouds } from "@/components/art/Clouds";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

function Minus() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="var(--color-tile)" />
      <path d="M8 12h8" stroke="var(--color-ink-muted)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function WhiteCheck() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#fff" />
      <path d="m7.300 12.400 3.200 3.200 6.200-6.800" fill="none" stroke="var(--color-accent-ink)" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Comparison() {
  const { title, columns, rows } = site.comparison;
  return (
    <section className="wrap section">
      <SectionHeading>{title}</SectionHeading>

      {/* The program column is a tall piece of sky standing in front of the white card */}
      <div data-reveal className="col-wide relative mt-16 mb-[72px] hidden rounded-card bg-surface shadow-card md:block">
        <div aria-hidden="true" className="sky-column absolute -top-6 right-4 -bottom-[72px] w-[37%] overflow-hidden rounded-card shadow-raised lg:right-6">
          <ColumnClouds id="column" />
        </div>
        <table className="relative w-full table-fixed text-left text-body">
          <caption className="sr-only">{title}</caption>
          <colgroup>
            <col className="w-[28%]" />
            <col />
            <col className="w-[37%]" />
            <col className="w-4 lg:w-6" />
          </colgroup>
          <thead>
            <tr className="h-[84px]">
              <td />
              <th scope="col" className="px-4 text-[18px] font-medium tracking-[-0.01em] text-ink-muted lg:px-6">{columns[0]}</th>
              <th scope="col" className="px-6 pb-3 text-title text-white lg:px-8">{columns[1]}</th>
              <td />
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, them, us]) => (
              <tr key={label} className="h-16">
                <th scope="row" className="border-t border-line pl-6 font-semibold text-ink lg:pl-9">{label}</th>
                <td className="border-t border-line px-4 text-ink-muted lg:px-6">
                  <span className="flex items-center gap-3"><Minus />{them}</span>
                </td>
                <td className="border-t border-white/20 px-6 text-[17px] leading-[1.25] font-semibold text-white lg:px-8 lg:text-[18px]">
                  <span className="flex items-center gap-3"><WhiteCheck />{us}</span>
                </td>
                <td className="border-t border-line" />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-7 space-y-3 md:hidden">
        {rows.map(([label, them, us]) => (
          <li key={label} data-reveal className="rounded-card bg-surface p-2 shadow-card">
            <h3 className="px-4 pt-3 text-[19px] leading-6 font-semibold tracking-[-0.015em]">{label}</h3>
            <div className="mt-3">
              <div className="flex items-center gap-3 px-4 pb-3.5">
                <Minus />
                <div>
                  <p className="text-caption text-ink-muted">{columns[0]}</p>
                  <p className="text-[16px] leading-[1.3] text-ink-muted">{them}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-media bg-linear-to-r from-sky-900 to-sky-700 px-4 py-3.5 text-white">
                <WhiteCheck />
                <div>
                  <p className="text-caption">{columns[1]}</p>
                  <p className="text-[17px] leading-[1.3] font-semibold">{us}</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
