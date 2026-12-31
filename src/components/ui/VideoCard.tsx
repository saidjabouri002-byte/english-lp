"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Photo } from "@/content/site";

type Props = { url?: string; poster: Photo; title: string; soundLabel: string; fallback: ReactNode };

/** "muted": started by itself, silently (browsers block autoplay with sound). "sound": the visitor asked for it. */
type Mode = "idle" | "muted" | "sound";

function embedUrl(url: string, muted: boolean) {
  const youtube = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&mute=${muted ? 1 : 0}&playsinline=1&rel=0&enablejsapi=1`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&muted=${muted ? 1 : 0}`;
  return null;
}

export function VideoCard({ url, poster, title, soundLabel, fallback }: Props) {
  const [mode, setMode] = useState<Mode>("idle");
  /** Fixed when the player starts, so turning the sound on does not reload it */
  const [startMuted, setStartMuted] = useState(true);
  const [ready, setReady] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const file = useRef<HTMLVideoElement>(null);
  const embed = url ? embedUrl(url, startMuted) : null;

  // Start as soon as the page has loaded, unless the visitor asked their device for less motion
  useEffect(() => {
    if (!url || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setMode((now) => (now === "idle" ? "muted" : now));
    if (document.readyState === "complete") {
      const timer = setTimeout(start);
      return () => clearTimeout(timer);
    }
    addEventListener("load", start, { once: true });
    return () => removeEventListener("load", start);
  }, [url]);

  function play() {
    setStartMuted(false);
    setMode("sound");
  }

  /** Turns the sound on and goes back to the beginning, so nothing is missed */
  function unmute() {
    setMode("sound");
    if (file.current) {
      file.current.muted = false;
      file.current.currentTime = 0;
      void file.current.play();
    }
    const player = frame.current?.contentWindow;
    if (!player || !embed) return;
    const origin = new URL(embed).origin;
    const send = (message: object) => player.postMessage(JSON.stringify(message), origin);
    if (origin.includes("vimeo")) {
      send({ method: "setMuted", value: false });
      send({ method: "setCurrentTime", value: 0 });
      send({ method: "play" });
    } else {
      const run = (func: string, args: unknown[] = []) => send({ event: "command", func, args });
      run("unMute");
      run("setVolume", [100]);
      run("seekTo", [0, true]);
      run("playVideo");
    }
  }

  return (
    <div className="rounded-[24px] bg-white/55 p-1.5 md:rounded-[44px] md:p-2.5">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-ink md:aspect-[988/585] md:rounded-[34px]">
        {/* The poster stays underneath until the player has loaded */}
        {poster ? (
          <Image src={poster.src} alt={poster.alt} fill preload sizes="(min-width: 1074px) 988px, 100vw" className="object-cover" />
        ) : (
          fallback
        )}
        {url && mode === "idle" && (
          <button
            type="button"
            onClick={play}
            aria-label="Play the introduction video"
            className="absolute top-[58%] left-1/2 grid size-16 -translate-1/2 cursor-pointer place-items-center rounded-full border border-white bg-white/65 backdrop-blur-md transition-transform duration-200 ease-soft hover:scale-106 md:top-1/2 md:size-24"
          >
            <svg viewBox="0 0 40 40" className="ml-[6%] w-[42%]" aria-hidden="true">
              <path d="M10 7v26l22-13Z" fill="var(--color-accent-ink)" stroke="#fff" strokeWidth="9" strokeLinejoin="round" />
              <path d="M10 7v26l22-13Z" fill="var(--color-accent-ink)" stroke="var(--color-accent-ink)" strokeWidth="4" strokeLinejoin="round" />
            </svg>
          </button>
        )}
        {url && mode !== "idle" && (
          embed ? (
            <iframe
              ref={frame}
              src={embed}
              title={title}
              onLoad={() => setReady(true)}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${ready ? "" : "opacity-0"}`}
            />
          ) : (
            <video ref={file} src={url} controls autoPlay muted={startMuted} playsInline className="absolute inset-0 h-full w-full object-cover" />
          )
        )}
        {mode === "muted" && (ready || !embed) && (
          <button
            type="button"
            onClick={unmute}
            className="absolute bottom-[22%] left-1/2 flex min-h-11 -translate-x-1/2 cursor-pointer items-center gap-2.5 rounded-full border border-white bg-white/90 px-5 py-2.5 text-[15px] font-semibold whitespace-nowrap text-ink shadow-raised backdrop-blur-md transition-transform duration-200 ease-soft hover:scale-104 md:min-h-14 md:px-7 md:text-[18px]"
          >
            <svg viewBox="0 0 24 24" className="size-5 md:size-6" fill="none" stroke="var(--color-accent-ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM16 9.500l5 5M21 9.500l-5 5" />
            </svg>
            {soundLabel}
          </button>
        )}
      </div>
    </div>
  );
}
