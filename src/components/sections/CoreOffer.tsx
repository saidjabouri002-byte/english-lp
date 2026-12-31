import { Fragment, type CSSProperties, type ReactNode } from "react";
import {
  AssessmentArt, CommunityArt, ConversationArt, LiveClassesArt, PronunciationArt, RoadmapArt, TimerArt,
} from "@/components/art/OfferArt";
import { BONUS_ART } from "@/components/art/StepArt";
import { FeatureCard, FeatureGrid } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

type Cell = { art: ReactNode; span: string; wash?: string; featured?: boolean };

/** Rows on a 30-column track: 18 + 12, then 10 + 10 + 10, then 12 + 18 */
const CELLS: Cell[] = [
  { art: <RoadmapArt />, span: "md:col-span-2 lg:col-span-18", featured: true },
  { art: <LiveClassesArt />, span: "lg:col-span-12", wash: "to-portrait-cool-1/70" },
  { art: <TimerArt />, span: "lg:col-span-10", wash: "to-mist-2" },
  { art: <ConversationArt />, span: "lg:col-span-10", wash: "to-portrait-warm-1" },
  { art: <PronunciationArt />, span: "lg:col-span-10", wash: "to-cloud-shade/70" },
  { art: <AssessmentArt />, span: "md:max-lg:col-span-2 lg:col-span-12", wash: "to-mist-2" },
  { art: <CommunityArt />, span: "md:col-span-2 lg:col-span-18", wash: "to-portrait-cool-1/70" },
];

/** Stops lines breaking inside words such as "Step-by-Step" */
const keepHyphens = (text: string) =>
  text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      {word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
    </Fragment>
  ));

export function CoreOffer() {
  const { offer } = site;
  return (
    <section className="wrap section">
      <SectionHeading>{offer.title}</SectionHeading>
      <ul className="col-wide mt-7 grid gap-3 md:grid-cols-2 lg:mt-11 lg:grid-cols-30 lg:gap-[18px]">
        {offer.items.map((item, i) => {
          const { art, span, wash, featured } = CELLS[i];
          return (
            <li key={item.title} data-reveal style={{ "--i": i % 3 } as CSSProperties} className={span}>
              <div
                className={`lift flex h-full flex-col overflow-hidden rounded-card shadow-card ${
                  featured ? "sky-tile text-white" : `bg-surface bg-linear-to-b from-white from-45% ${wash}`
                }`}
              >
                <div className="px-6 pt-6 lg:px-7 lg:pt-7">
                  <h3 className={featured ? "max-w-[420px] text-title text-white lg:text-[28px]" : "text-[21px] leading-[1.22] font-semibold tracking-[-0.015em]"}>
                    {keepHyphens(item.title)}
                  </h3>
                  <p className={`mt-2.5 ${featured ? "max-w-[430px] text-body" : "text-copy"}`}>{item.text}</p>
                </div>
                <div className={`shift relative mt-auto pt-4 ${span.includes("18") ? "h-[166px] md:h-[190px]" : "h-[190px]"}`}>{art}</div>
              </div>
            </li>
          );
        })}
      </ul>

      <p data-reveal className="mt-14 text-center font-mono text-label text-ink uppercase lg:mt-[72px]">{offer.bonusLabel}</p>
      <div className="mt-6 lg:mt-7">
        <FeatureGrid>
          {offer.bonuses.map((bonus, i) => (
            <FeatureCard key={bonus.title} {...bonus} index={i}>{BONUS_ART[i]}</FeatureCard>
          ))}
        </FeatureGrid>
      </div>
    </section>
  );
}
