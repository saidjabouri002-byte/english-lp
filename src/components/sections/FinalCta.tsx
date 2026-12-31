import { PanelClouds } from "@/components/art/Clouds";
import { BookingButton } from "@/components/ui/BookingButton";
import { site } from "@/content/site";

export function FinalCta() {
  const { title, text, cta, note } = site.final;
  return (
    <section id="book" className="wrap section scroll-mt-4">
      <div data-reveal className="on-sky sky-panel col-cards relative overflow-hidden rounded-card px-5 pt-14 pb-[150px] text-center text-white md:rounded-panel md:pt-[88px] md:pb-[210px]">
        <PanelClouds />
        <div className="relative">
          <h2 className="mx-auto max-w-[740px] text-h2 text-white">{title}</h2>
          <p className="mx-auto mt-[18px] max-w-[600px] text-body lg:mt-6">{text}</p>
          <div className="mt-8"><BookingButton label={cta} variant="light" /></div>
          <p className="mt-3.5 text-caption">{note}</p>
        </div>
      </div>
    </section>
  );
}
