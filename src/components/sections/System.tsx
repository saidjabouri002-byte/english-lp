import { LOOKS, Person } from "@/components/art/Person";
import { Dashboard, Dock } from "@/components/art/SystemArt";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

function Avatar({ look, bg }: { look: (typeof LOOKS)[keyof typeof LOOKS]; bg: string }) {
  return (
    <svg viewBox="0 0 36 36" className="size-9 rounded-full border-2 border-pill not-first:-ml-3" aria-hidden="true">
      <rect width="36" height="36" fill={bg} />
      <g transform="translate(18 29) scale(.15)">
        <Person look={look} />
      </g>
    </svg>
  );
}

export function System() {
  const { system } = site;
  return (
    <section className="wrap section">
      <div data-reveal className="mx-auto mb-[22px] flex min-h-14 w-full max-w-[350px] items-center justify-center gap-3 rounded-full bg-pill px-4 shadow-card">
        <span className="flex shrink-0">
          <Avatar look={LOOKS.fourth} bg="var(--color-portrait-cool-2)" />
          <Avatar look={LOOKS.second} bg="var(--color-portrait-warm-2)" />
        </span>
        <p className="max-w-[190px] text-caption text-ink">{system.pill}</p>
      </div>
      <SectionHeading body={system.body}>
        {system.titleStart}{" "}
        <span className="whitespace-nowrap">
          <svg viewBox="0 0 38 38" className="mr-1.5 inline-block size-[0.88em] -translate-y-[0.06em]" aria-hidden="true">
            <path d="M8 3h22a6 6 0 0 1 6 6v13a6 6 0 0 1-6 6H18l-9 8v-8H8a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6Z" fill="var(--color-accent)" />
            <path d="M11 12.500h16M11 19h10" stroke="#fff" strokeWidth="3.200" strokeLinecap="round" />
          </svg>
          {system.titleEnd}
        </span>
      </SectionHeading>
      <p data-reveal className="mt-10 mb-[30px] text-center font-serif text-serif text-ink italic">{system.name}</p>
      <div data-reveal>
        <Dashboard />
      </div>
      <Dock />
    </section>
  );
}
