"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { MEDIA } from "@/lib/mercy-config";

/**
 * 16:9 frame that works with portrait or landscape video.
 * Nothing downloads until the visitor presses play (preload="none"),
 * so the page stays fast on mobile data.
 */
export default function TrailerPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    setStarted(true);
    v.controls = true;
    v.play().catch(() => {
      /* user can press play on the native controls */
    });
  };

  return (
    <div
      className="relative w-full scroll-mt-32 aspect-video overflow-hidden rounded-2xl border border-[var(--m-gold)]/40 bg-[var(--m-foot)] shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
      id="trailer"
    >
      {/* blurred backdrop fills the sides when the video is portrait */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={MEDIA.trailerPoster}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-40"
      />
      <video
        ref={videoRef}
        className="relative z-10 w-full h-full object-contain"
        poster={MEDIA.trailerPoster}
        preload="none"
        playsInline
        onPlay={() => setStarted(true)}
        aria-label="Official Mercy in Fire promotional trailer"
      >
        {MEDIA.trailerSources.map((s) => (
          <source key={s.src} src={s.src} type={s.type} />
        ))}
        Your browser does not support the video tag.
      </video>

      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label="Play the official trailer"
          className="absolute inset-0 z-20 flex items-center justify-center bg-black/20 hover:bg-black/10 transition-colors group"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--m-gold)] bg-[var(--m-crimson)] text-white shadow-[0_0_40px_rgba(139,30,36,0.6)] transition-transform duration-300 group-hover:scale-110">
            <Play size={30} className="ml-1" fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  );
}
