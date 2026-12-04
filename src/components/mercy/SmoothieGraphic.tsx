"use client";

import AssetImage from "./AssetImage";
import { MEDIA } from "@/lib/mercy-config";

function CupArt() {
  return (
    <svg
      viewBox="0 0 240 300"
      role="img"
      aria-label="The Forbidden Kiss smoothie in a clear cup with a lime wedge"
      className="mx-auto h-full w-auto"
    >
      <defs>
        <linearGradient id="fk-blend" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#8B1E24" />
          <stop offset="0.45" stopColor="#C7352F" />
          <stop offset="0.72" stopColor="#E8A93A" />
          <stop offset="1" stopColor="#F4C95D" />
        </linearGradient>
        <linearGradient id="fk-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="0.35" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.14" />
        </linearGradient>
        <clipPath id="fk-cup">
          <path d="M52 78 L188 78 L170 270 Q169 280 158 280 L82 280 Q71 280 70 270 Z" />
        </clipPath>
      </defs>
      {/* straw */}
      <rect x="128" y="14" width="10" height="120" rx="5" fill="#D4AF37" transform="rotate(8 133 74)" />
      {/* smoothie */}
      <g clipPath="url(#fk-cup)">
        <rect x="40" y="96" width="160" height="190" fill="url(#fk-blend)" />
        <path d="M40 96 Q70 80 100 96 T160 96 T200 96 L200 70 L40 70 Z" fill="#F7E2A6" opacity="0.95" />
        <circle cx="96" cy="170" r="5" fill="#fff" opacity="0.18" />
        <circle cx="140" cy="210" r="7" fill="#fff" opacity="0.14" />
        <circle cx="116" cy="240" r="4" fill="#fff" opacity="0.2" />
      </g>
      {/* cup glass */}
      <path d="M52 78 L188 78 L170 270 Q169 280 158 280 L82 280 Q71 280 70 270 Z" fill="url(#fk-glass)" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" />
      <rect x="46" y="70" width="148" height="12" rx="6" fill="#ffffff" fillOpacity="0.22" stroke="#ffffff" strokeOpacity="0.35" />
      {/* lime wedge */}
      <g transform="translate(150 62) rotate(-18)">
        <path d="M0 0 A30 30 0 0 1 60 0 Z" fill="#8FB339" />
        <path d="M6 -2 A24 24 0 0 1 54 -2 Z" fill="#C7E36B" />
        <g stroke="#8FB339" strokeWidth="1.5">
          <line x1="30" y1="-2" x2="30" y2="-22" />
          <line x1="30" y1="-2" x2="14" y2="-17" />
          <line x1="30" y1="-2" x2="46" y2="-17" />
        </g>
      </g>
    </svg>
  );
}

export default function SmoothieGraphic() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--m-gold)]/30 bg-gradient-to-br from-[#2a1424] via-[var(--m-surface)] to-[#1f2a12] p-6">
      <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-[#E8A93A]/20 blur-3xl" />
      <div className="absolute -bottom-12 -left-8 h-48 w-48 rounded-full bg-[var(--m-crimson)]/30 blur-3xl" />
      <div className="relative flex h-full min-h-[260px] flex-col items-center justify-between gap-4">
        <div className="h-[220px] sm:h-[240px]">
          <AssetImage
            src={MEDIA.smoothie}
            alt="The Forbidden Kiss signature smoothie"
            className="mx-auto h-full w-auto object-contain"
            fallback={<CupArt />}
          />
        </div>
        <p className="mercy-eyebrow text-center text-[var(--m-gold)]">
          Strawberry, mango, pomegranate, lime
        </p>
      </div>
    </div>
  );
}
