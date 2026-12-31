import type { ReactNode } from "react";

type Props = { children: ReactNode; body?: readonly string[]; className?: string };

export function SectionHeading({ children, body, className = "" }: Props) {
  return (
    <div data-reveal className={`mx-auto text-center ${className}`}>
      <h2 className="mx-auto max-w-[740px] text-h2">{children}</h2>
      {body && (
        <div className="mx-auto mt-[18px] max-w-[800px] space-y-5 text-body lg:mt-6 lg:space-y-[26px]">
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}
    </div>
  );
}
