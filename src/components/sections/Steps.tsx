import { STEP_ART } from "@/components/art/StepArt";
import { BookingButton } from "@/components/ui/BookingButton";
import { FeatureCard, FeatureGrid } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

export function Steps() {
  const { steps, cta } = site;
  return (
    <section className="wrap section">
      <SectionHeading>{steps.title}</SectionHeading>
      <div className="mt-7 lg:mt-11">
        <FeatureGrid>
          {steps.items.map((item, i) => (
            <FeatureCard key={item.title} {...item} index={i}>{STEP_ART[i]}</FeatureCard>
          ))}
        </FeatureGrid>
      </div>
      <div className="mt-8 text-center lg:mt-12">
        <BookingButton label={cta.label} />
        <p className="mt-3.5 text-caption text-ink-muted">{cta.note}</p>
      </div>
    </section>
  );
}
