"use client";

import AssetImage from "./AssetImage";
import { MEDIA } from "@/lib/mercy-config";

/** Flat key art for the story column. Falls back to the book cover if the file is missing. */
export default function StoryArt() {
  const alt = "Jace and Arielle in the rain, a forbidden kiss moments away";
  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[var(--m-gold)]/40 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
      <AssetImage
        src={MEDIA.storyArt}
        alt={alt}
        className="block h-auto w-full"
        fallback={
          // eslint-disable-next-line @next/next/no-img-element
          <img src={MEDIA.coverFallback} alt={alt} className="block h-auto w-full" />
        }
      />
    </div>
  );
}
