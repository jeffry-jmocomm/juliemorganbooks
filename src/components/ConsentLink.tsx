"use client";

import { openConsentManager, type ConsentMode } from "@/lib/consent";

export default function ConsentLink({
  mode,
  children,
  className = "",
}: {
  mode: ConsentMode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button type="button" onClick={() => openConsentManager(mode)} className={className}>
      {children}
    </button>
  );
}
