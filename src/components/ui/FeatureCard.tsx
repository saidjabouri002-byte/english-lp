import type { CSSProperties, ReactNode } from "react";

type Props = { title: string; text: string; index: number; children: ReactNode };

export function FeatureCard({ title, text, index, children }: Props) {
  return (
    <li data-reveal style={{ "--i": index } as CSSProperties} className="h-full">
      <div className="lift flex h-full min-h-[326px] flex-col rounded-card bg-surface p-2 shadow-card">
        <div className="relative h-[180px] overflow-hidden rounded-media bg-media md:h-[160px]">{children}</div>
        <div className="px-3 pt-5 pb-5 text-center">
          <h3 className="text-card">{title}</h3>
          <p className="mt-2.5 text-copy">{text}</p>
        </div>
      </div>
    </li>
  );
}

export function FeatureGrid({ children }: { children: ReactNode }) {
  return <ul className="col-cards grid gap-3 md:grid-cols-2 lg:grid-cols-4">{children}</ul>;
}
