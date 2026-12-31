import { site } from "@/content/site";

const muted = "text-white/60";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-[7px] text-[12px] text-white/75">
      <span>{label}</span>
      <span className="font-medium text-white">{value}</span>
    </div>
  );
}

/** Decorative dashboard that dissolves into the page */
export function Dashboard() {
  const { short, tabs, stats, mockupAlt } = site.system;
  return (
    <div role="img" aria-label={mockupAlt} className="mx-auto w-full max-w-[680px] lg:max-w-[730px]">
      <div
        aria-hidden="true"
        className="h-[360px] overflow-hidden rounded-t-card px-5 pt-5 text-white md:h-[435px] md:px-[34px] md:pt-6"
        style={{
          backgroundImage:
            "linear-gradient(180deg,#030507 0%,#0b0d0f 9%,#2b2c2c 24%,#474a4b 44%,rgb(110 114 118/.96) 60%,rgb(150 156 162/.78) 76%,rgb(176 186 196/.35) 90%,transparent 100%)",
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[19px] font-bold tracking-[-0.03em]">{short}</span>
          <div className="flex items-center gap-4 text-[12px]">
            <span className="font-medium">My learning plan</span>
            <span className={`hidden md:inline ${muted}`}>Month 1</span>
            <span className="grid size-[22px] place-items-center rounded-[5px] bg-white text-[10px] font-bold text-ink">Me</span>
          </div>
        </div>
        <div className="mt-4 flex justify-between text-[12px]">
          {tabs.map((tab, i) => (
            <span key={tab} className={`pb-2 ${i === 0 ? "border-b-2 border-white px-3 font-semibold" : muted} ${i > 2 ? "hidden md:inline" : ""}`}>
              {tab}
            </span>
          ))}
        </div>
        <div className="mt-3 hidden rounded-[8px] border border-white/8 px-4 py-2.5 text-[12px] font-medium md:block">
          Your next live class is ready to join.
        </div>
        <div className="mt-4 grid grid-cols-2 gap-y-4 md:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className="border-l border-white/10 pl-4 first:border-0 first:pl-0 max-md:odd:border-0 max-md:odd:pl-0">
              <p className="text-[11px] text-white/70">{label}</p>
              <p className="mt-1 font-mono text-[18px] font-medium">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 hidden grid-cols-2 gap-10 md:grid">
          <div>
            <p className="text-[13px] font-semibold">Today&apos;s Lesson</p>
            <p className="mt-0.5 mb-1 text-[11px] text-white/70">Introducing yourself with ease</p>
            <Row label="New expressions" value="8" />
            <Row label="Role-play" value="5 min" />
          </div>
          <div>
            <p className="text-[13px] font-semibold">Speaking Feedback</p>
            <p className="mt-0.5 mb-1 text-[11px] text-white/70">From your teacher</p>
            <Row label="Pronunciation" value="Reviewed" />
            <Row label="Sentence rhythm" value="Reviewed" />
          </div>
        </div>
      </div>
    </div>
  );
}

const ICONS = [
  { bg: "bg-spot-coral", path: "M7 9h18a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-9l-6 5v-5H7a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4Zm3 6h12M10 19h7", stroke: "#fff" },
  { bg: "bg-white", path: "M5 20v-3a11 11 0 0 1 22 0v3M5 19h4v8H7a2 2 0 0 1-2-2Zm22 0h-4v8h2a2 2 0 0 0 2-2Z", stroke: "var(--color-accent-ink)" },
  { bg: "bg-spot-lime", path: "M6 8h20a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Zm-2 6h24M11 5v5M21 5v5M12 20l3 3 6-6", stroke: "#fff" },
  { bg: "bg-linear-to-br from-spot-cyan to-spot-violet", path: "M16 4a4.500 4.500 0 0 1 4.500 4.500v7a4.500 4.500 0 0 1-9 0v-7A4.500 4.500 0 0 1 16 4ZM7 15a9 9 0 0 0 18 0M16 24v4M11 28h10", stroke: "#fff" },
];

const hop = "transition-transform duration-300 ease-soft hover:-translate-y-1.5";

function DockIcon({ index }: { index: number }) {
  const icon = ICONS[index];
  return (
    <span className={`grid size-11 place-items-center rounded-[11px] shadow-card md:size-[65px] md:rounded-[14px] ${icon.bg} ${hop}`}>
      <svg viewBox="0 0 32 32" className="w-[54%]" fill="none" stroke={icon.stroke} strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round">
        <path d={icon.path} />
      </svg>
    </span>
  );
}

export function Dock() {
  const blank = <span className="hidden size-[65px] rounded-[14px] bg-white/22 md:block" />;
  return (
    <div data-reveal aria-hidden="true" className="relative mx-auto -mt-10 flex h-[68px] w-fit max-w-full items-center justify-center gap-2 rounded-[22px] border border-white/25 bg-dock/92 px-3 shadow-dock md:mt-[21px] md:h-[95px] md:w-[625px] md:gap-[13px] md:rounded-[26px] md:px-0">
      {blank}
      <DockIcon index={0} />
      <DockIcon index={1} />
      <span className="relative h-full w-[72px] md:w-[110px]">
        <span className={`absolute inset-x-0 bottom-3 md:bottom-6 ${hop}`}>
          <span className="settle grid h-[72px] place-items-center rounded-[18px] bg-linear-to-b from-[#5db2f2] to-[#2a35ea] shadow-raised md:h-[110px] md:rounded-[26px]">
            <span className="text-[25px] font-bold tracking-[-0.03em] text-white md:text-[38px]">{site.system.short}</span>
          </span>
        </span>
        <span className="absolute bottom-[3px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-white" />
      </span>
      <DockIcon index={2} />
      <DockIcon index={3} />
      {blank}
    </div>
  );
}
