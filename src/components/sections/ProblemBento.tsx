import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ClassCall, MonthBooks, Portrait, PracticeSchedule, ProgressWindow } from "@/components/art/BentoArt";
import { LOOKS } from "@/components/art/Person";
import { PersonTile } from "@/components/ui/PersonTile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site, type Photo } from "@/content/site";

function Cell({ i, wide, children }: { i: number; wide?: boolean; children: ReactNode }) {
  return (
    <li
      data-reveal
      style={{ "--i": i } as CSSProperties}
      className={`h-[350px] lg:shrink lg:basis-0 ${wide ? "min-[480px]:col-span-2 lg:min-w-[calc((100%-36px)*0.4045)] lg:grow-[394]" : "lg:min-w-[calc((100%-36px)*0.2977)] lg:grow-[290]"}`}
    >
      {children}
    </li>
  );
}

const tile = "group relative h-full overflow-hidden rounded-tile bg-tile";

/** Photo or illustration that melts into the grey tile */
function Melt({ photo, className, sizes, children }: { photo: Photo; className: string; sizes: string; children: ReactNode }) {
  return (
    <div className={`absolute inset-x-0 overflow-hidden ${className}`}>
      <div className="zoom relative h-full">
        {photo ? <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" /> : children}
      </div>
    </div>
  );
}

export function ProblemBento() {
  const { problem, photos } = site;
  const { classes, teacher, progress, daily, months, groups } = problem.tiles;
  return (
    <section className="wrap pt-16">
      <SectionHeading body={problem.body}>
        <span className="relative inline-block">
          <svg viewBox="0 0 26 26" className="absolute -top-4 -left-5 size-5 lg:-top-5 lg:-left-6 lg:size-6" aria-hidden="true">
            <path d="M22 11 20 2M13 14 7 5M8 21l-7-3" stroke="var(--color-accent-ink)" strokeWidth="2.400" strokeLinecap="round" />
          </svg>
          Do
        </span>
        {problem.title.slice(2)}
      </SectionHeading>

      <ul className="col-wide mt-7 grid grid-flow-dense gap-3 min-[480px]:grid-cols-2 lg:mt-9 lg:flex lg:flex-wrap lg:gap-[18px]">
        <Cell i={0}>
          <div className={tile}>
            <Melt photo={photos.liveClass} className="top-[126px] bottom-0 mask-t-from-60% mask-t-to-100%" sizes="(min-width: 1024px) 290px, 50vw">
              <ClassCall />
            </Melt>
            <div className="relative p-6 lg:p-[29px]">
              <p className="text-stat-md text-ink">{classes.stat}</p>
              <p className="mt-1.5 text-[19px] leading-6 tracking-[-0.01em]">{classes.text}</p>
            </div>
          </div>
        </Cell>
        <Cell i={1}>
          <PersonTile {...teacher} photo={photos.teacher} tone="cool"><Portrait look={LOOKS.teacher} /></PersonTile>
        </Cell>
        <Cell i={2} wide>
          <div className={tile}>
            <h3 className="px-4 pt-[30px] text-center text-[21px] leading-7 font-semibold tracking-[-0.015em] lg:text-[23px]">{progress.title}</h3>
            <ProgressWindow title={progress.chart} note={progress.note} />
          </div>
        </Cell>
        <Cell i={0}>
          <div className={tile}>
            <PracticeSchedule />
            <p className="absolute inset-x-4 bottom-6 text-center text-title font-normal">
              <strong className="block font-semibold text-ink">{daily.strong}</strong>
              {daily.text}
            </p>
          </div>
        </Cell>
        <Cell i={1} wide>
          <div className={tile}>
            <Melt photo={photos.learners} className="top-0 h-[200px] mask-b-from-62% mask-b-to-100%" sizes="(min-width: 1024px) 394px, 100vw">
              <MonthBooks />
            </Melt>
            <div className="absolute inset-x-6 bottom-8 lg:left-9">
              <p className="text-stat-lg text-ink">{months.stat}</p>
              <p className="mt-2 text-[20px] leading-7 tracking-[-0.01em] lg:text-[23px]">{months.text}</p>
            </div>
          </div>
        </Cell>
        <Cell i={2}>
          <PersonTile {...groups} photo={photos.second} tone="warm"><Portrait look={LOOKS.second} /></PersonTile>
        </Cell>
      </ul>
    </section>
  );
}
