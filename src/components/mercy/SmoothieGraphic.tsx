"use client";

import AssetImage from "./AssetImage";
import { MEDIA } from "@/lib/mercy-config";

/** Flat smoothie photo. Renders nothing if the file has not been uploaded yet. */
export default function SmoothieGraphic() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--m-gold)]/40 shadow-[0_25px_70px_rgba(0,0,0,0.5)]">
      <AssetImage
        src={MEDIA.smoothie}
        alt="The Forbidden Kiss smoothie in a tall glass with a lime wedge, surrounded by mango, strawberries and pomegranate on a tropical beach table"
        className="block h-auto w-full"
      />
    </div>
  );
}
