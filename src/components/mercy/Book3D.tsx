"use client";

import AssetImage from "./AssetImage";
import { MEDIA } from "@/lib/mercy-config";

/** CSS 3D hardcover built from the flat cover file. No mockup image needed. */
export default function Book3D() {
  return (
    <div className="mercy-book-scene mx-auto w-[min(70vw,300px)]">
      <div className="mercy-book">
        <div className="mercy-book-front">
          <AssetImage
            src={MEDIA.cover}
            alt="Mercy in Fire, Book 1 of The Mercybound Saga by Julie Morgan"
            className="h-full w-full object-cover"
            fallback={
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={MEDIA.coverFallback}
                alt="Mercy in Fire, Book 1 of The Mercybound Saga by Julie Morgan"
                className="h-full w-full object-cover"
              />
            }
          />
          <div className="mercy-book-sheen" />
        </div>
        <div className="mercy-book-spine" />
      </div>
      <div className="mercy-book-shadow" />
    </div>
  );
}
