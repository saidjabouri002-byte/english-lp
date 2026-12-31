import type { CSSProperties } from "react";
import { HeroClouds } from "@/components/art/Clouds";
import { StudioScene } from "@/components/art/StudioScene";
import { BookingButton } from "@/components/ui/BookingButton";
import { VideoCard } from "@/components/ui/VideoCard";
import { ready, site } from "@/content/site";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  const { hero, photos } = site;
  return (
    <section className="overflow-x-clip">
      <div className="on-sky relative">
        {/* The sky always ends a little below the middle of the video card */}
        <div aria-hidden="true" className="sky absolute inset-x-0 top-0" style={{ bottom: "calc(var(--wide) * 0.31)" }}>
          <HeroClouds />
        </div>
        <div className="wrap relative pt-[104px] text-center text-white md:pt-[129px]">
          <h1 className="rise relative z-1 mx-auto max-w-[960px] text-h1 text-white" style={order(1)}>{hero.title}</h1>
          <div className="relative mx-auto mt-4 max-w-[560px]">
            <div aria-hidden="true" className="sky-glow absolute -inset-x-[60%] -inset-y-[45%] lg:-inset-x-[90%] lg:-inset-y-[230%]" />
            <p className="rise relative text-lead" style={order(2)}>{hero.subtitle}</p>
          </div>
          <div className="rise col-wide relative mt-8 md:mt-10" style={order(3)}>
            <VideoCard url={ready(hero.video)} poster={photos.videoPoster} title={site.brand.name} soundLabel={hero.soundLabel} fallback={<StudioScene />} />
          </div>
        </div>
      </div>
      <div className="rise wrap mt-7 text-center md:mt-10" style={order(4)}>
        <BookingButton label={hero.cta} />
      </div>
    </section>
  );
}
