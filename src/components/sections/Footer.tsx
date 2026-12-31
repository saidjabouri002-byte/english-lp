import { ready, site } from "@/content/site";

export function Footer() {
  const { brand, links, footer } = site;
  const email = ready(links.email);
  const items = [
    { label: email ?? links.email, href: email && `mailto:${email}` },
    { label: "Privacy", href: ready(links.privacy) },
    { label: "Terms", href: ready(links.terms) },
  ];
  return (
    <footer className="wrap py-12">
      <div className="col-cards flex flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
        <p className="text-[18px] font-bold tracking-[-0.03em] text-ink">{brand.name}</p>
        <ul className="flex flex-wrap justify-center gap-x-6 text-[15px]">
          {items.map(({ label, href }) => (
            <li key={label} className="flex min-h-11 items-center">
              {href ? <a href={href} className="inline-flex min-h-11 items-center hover:text-accent-ink hover:underline">{label}</a> : label}
            </li>
          ))}
        </ul>
      </div>
      <div className="col-cards mt-5 flex flex-col gap-2 text-center text-caption text-ink-muted lg:flex-row-reverse lg:justify-between">
        <p>{footer.disclaimer}</p>
        <p>© {footer.copyrightYear} {brand.name}</p>
      </div>
    </footer>
  );
}
