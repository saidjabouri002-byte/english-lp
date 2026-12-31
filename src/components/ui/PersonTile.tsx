import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo } from "@/content/site";

type Props = { name: string; role: string; photo: Photo; tone: "cool" | "warm"; children: ReactNode };

const TONES = {
  cool: "from-portrait-cool-1 to-portrait-cool-2",
  warm: "from-portrait-warm-1 to-portrait-warm-2",
};

export function PersonTile({ name, role, photo, tone, children }: Props) {
  return (
    <div className={`group relative h-full overflow-hidden rounded-tile bg-linear-to-b ${TONES[tone]}`}>
      <div className="zoom absolute inset-0">
        {photo ? (
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 480px, (min-width: 480px) 65vw, 125vw" className={`object-cover ${photo.crop ?? ""}`} />
        ) : (
          children
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex min-h-[62px] flex-col justify-center bg-ink/62 px-[22px] py-2 text-white">
        <p className="text-[17px] leading-[1.25] font-semibold tracking-[-0.01em]">{name}</p>
        <p className="mt-0.5 text-caption text-white/85">{role}</p>
      </div>
    </div>
  );
}
