import { Comparison } from "@/components/sections/Comparison";
import { CoreOffer } from "@/components/sections/CoreOffer";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { NavPill } from "@/components/sections/NavPill";
import { Pricing } from "@/components/sections/Pricing";
import { ProblemBento } from "@/components/sections/ProblemBento";
import { Steps } from "@/components/sections/Steps";
import { System } from "@/components/sections/System";
import { Testimonials } from "@/components/sections/Testimonials";
import { Transformation } from "@/components/sections/Transformation";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { MotionRoot } from "@/components/ui/MotionRoot";

export default function Page() {
  return (
    <div id="top" className="relative">
      <NavPill />
      <main>
        <Hero />
        <div className="bg-linear-to-b from-page to-white">
          <TrustStrip />
          <ProblemBento />
        </div>
        <div className="mist">
          <System />
          <Steps />
          <Transformation />
          <CoreOffer />
          <Comparison />
          <Testimonials />
          <Pricing />
          <FinalCta />
        </div>
      </main>
      <div className="bg-mist-3">
        <Footer />
      </div>
      <MotionRoot />
    </div>
  );
}
