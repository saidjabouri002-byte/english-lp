import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

/** Hidden until real testimonials are added to the content file. */
export function Testimonials() {
  const { title, items } = site.testimonials;
  if (items.length === 0) return null;
  return (
    <section className="wrap section">
      <SectionHeading>{title}</SectionHeading>
      <ul className="col-wide mt-7 grid gap-3 md:grid-cols-2 lg:mt-11 lg:grid-cols-3">
        {items.map(({ name, quote, photo }) => (
          <li key={name} data-reveal className="rounded-card bg-surface p-7 shadow-card">
            <figure>
              <blockquote className="text-body">{quote}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 font-semibold text-ink">
                {photo && <Image src={photo.src} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />}
                {name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
