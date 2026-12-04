"use client";

import { useEffect, useRef, useState } from "react";

interface AssetImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Rendered when the file is missing, so the page still looks finished. */
  fallback?: React.ReactNode;
  loading?: "lazy" | "eager";
}

/**
 * Image that gracefully falls back when the file has not been uploaded yet.
 * Handles the case where the 404 happens before React hydrates.
 */
export default function AssetImage({
  src,
  alt,
  className = "",
  fallback = null,
  loading = "lazy",
}: AssetImageProps) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src]);

  if (failed) return <>{fallback}</>;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
