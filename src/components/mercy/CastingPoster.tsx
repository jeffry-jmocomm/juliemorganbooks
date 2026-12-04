"use client";

import AssetImage from "./AssetImage";
import { MEDIA } from "@/lib/mercy-config";

export default function CastingPoster() {
  return (
    <div className="relative mx-auto aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-xl border border-[var(--m-gold)]/50 bg-gradient-to-b from-[#2a1020] to-[var(--m-shadow)] shadow-[0_25px_70px_rgba(0,0,0,0.5)]">
      <AssetImage
        src={MEDIA.castingPoster}
        alt="Silhouette of Arielle standing in a burning, smoke-filled forest"
        className="h-full w-full object-cover object-[50%_62%]"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-6 pb-6 pt-24 text-center">
        <p className="mercy-eyebrow text-[var(--m-gold)]">Casting Call</p>
        <p className="mt-2 font-serif text-2xl font-black tracking-wide text-white">
          THE SEARCH FOR ARIELLE
        </p>
        <p className="mt-1 text-sm italic text-[var(--m-muted)]">Arielle has a secret.</p>
      </div>
      <span className="absolute right-3 top-3 flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-[var(--m-gold)] bg-[var(--m-crimson)] text-white shadow-xl">
        <span className="text-xl font-black leading-none">$1,000</span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-widest">Prize</span>
      </span>
    </div>
  );
}
