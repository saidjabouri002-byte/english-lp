import { BookingButton } from "@/components/ui/BookingButton";
import { Check } from "@/components/ui/Check";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

export function Pricing() {
  const { title, inclusions, plans, cta, note, guarantee } = site.pricing;
  return (
    <section className="wrap section">
      <SectionHeading>{title}</SectionHeading>

      <div data-reveal className="col-wide mt-7 grid gap-8 rounded-card bg-surface p-5 shadow-card min-[900px]:grid-cols-[1fr_400px] min-[900px]:gap-12 md:p-10 lg:mt-11">
        <ul className="space-y-4 self-center px-1 text-body text-ink">
          {inclusions.map((item) => <li key={item} className="flex gap-3"><Check />{item}</li>)}
        </ul>
        <div className="grid gap-3">
          {plans.map((plan) => (
            <div key={plan.label} className={`rounded-tile border-2 bg-tile px-7 py-6 ${plan.highlight ? "border-accent" : "border-transparent"}`}>
              <h3 className="text-body font-medium">{plan.label}</h3>
              <p className="mt-1 text-stat-md text-ink">
                {plan.price}
                {plan.unit && <span className="ml-1.5 text-[20px] font-medium tracking-[-0.01em]">{plan.unit}</span>}
              </p>
              <p className={`mt-1.5 text-copy ${plan.highlight ? "font-semibold text-accent-ink" : ""}`}>{plan.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center lg:mt-12">
        <BookingButton label={cta} />
        <p className="mx-auto mt-3.5 max-w-[420px] text-caption text-ink-muted">{note}</p>
      </div>

      <div data-reveal className="col-wide mt-10 flex flex-col items-center gap-5 rounded-card bg-surface p-7 text-center shadow-card md:flex-row md:gap-8 md:px-10 md:text-left lg:mt-12">
        <svg viewBox="0 0 80 92" className="w-[72px] shrink-0 md:w-20" aria-hidden="true">
          <defs>
            <linearGradient id="shield" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="var(--color-sky-300)" /><stop offset="1" stopColor="var(--color-accent-ink)" />
            </linearGradient>
          </defs>
          <path d="M40 3c11 8 22 11 34 12v29c0 22-14 37-34 45C20 81 6 66 6 44V15C18 14 29 11 40 3Z" fill="url(#shield)" />
          <path d="M40 11c9 6 18 9 27 10v23c0 18-11 30-27 37Z" fill="#fff" opacity=".16" />
          <path d="m26 45 10 10 19-21" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <h3 className="text-title">{guarantee.title}</h3>
          <p className="mt-2 max-w-[680px] text-body">{guarantee.text}</p>
        </div>
      </div>
    </section>
  );
}
