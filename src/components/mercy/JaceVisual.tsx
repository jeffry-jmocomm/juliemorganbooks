"use client";

import AssetImage from "./AssetImage";
import { MEDIA } from "@/lib/mercy-config";

export default function JaceVisual() {
  return (
    <div className="relative h-[440px] w-full overflow-hidden bg-[var(--m-foot)] lg:h-full lg:min-h-[520px]">
      <AssetImage
        src={MEDIA.jaceArt}
        alt="Jace walking along a tropical beach at sunset, seen from behind"
        className="h-full w-full object-cover object-[50%_40%]"
      />
      {/* blends the photo into the card */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--m-shadow)]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[var(--m-shadow)] lg:via-[var(--m-shadow)]/10" />
    </div>
  );
}
