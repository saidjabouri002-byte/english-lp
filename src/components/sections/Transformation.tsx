import { PixelIcon, type PixelName } from "@/components/art/PixelIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

const BEFORE_ICONS: PixelName[] = ["cross", "swap", "cards", "question", "globe", "lock"];
const AFTER_ICONS: PixelName[] = ["mic", "bulb", "chat", "flag", "plane", "case"];

type CardProps = { tone: "before" | "after"; title: string; face: PixelName; items: string[]; icons: PixelName[] };

function MoodCard({ tone, title, face, items, icons }: CardProps) {
  return (
    <div data-reveal className={`mood mood-${tone} rounded-[28px] p-6 md:p-7 lg:p-9`}>
      <div className="flex items-center gap-3.5">
        <span className="mood-badge grid size-[52px] shrink-0 place-items-center rounded-[15px] lg:size-14">
          <PixelIcon name={face} className="size-[26px]" />
        </span>
        <h3 className="mood-title text-[23px] leading-[1.2] font-medium tracking-[-0.015em] lg:text-[27px]">{title}</h3>
      </div>
      <ul className="mt-7 space-y-[18px] lg:mt-8 lg:space-y-[22px]">
        {items.map((item, i) => (
          <li key={item} className="flex items-start gap-4 text-[17px] leading-[1.55] lg:text-[18px]">
            <PixelIcon name={icons[i]} className="mood-icon size-[26px] shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Transformation() {
  const { title, before, after, pairs } = site.transformation;
  return (
    <section className="wrap section">
      <SectionHeading>{title}</SectionHeading>
      <div className="col-wide mt-7 grid gap-3 md:grid-cols-2 md:gap-[18px] lg:mt-11 lg:gap-6">
        <MoodCard tone="before" title={before} face="sad" items={pairs.map(([from]) => from)} icons={BEFORE_ICONS} />
        <MoodCard tone="after" title={after} face="happy" items={pairs.map(([, to]) => to)} icons={AFTER_ICONS} />
      </div>
    </section>
  );
}
