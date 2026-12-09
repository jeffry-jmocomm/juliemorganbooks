"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  CONSENT_EVENT,
  OPEN_EVENT,
  effectiveConsent,
  gpcEnabled,
  readConsent,
  writeConsent,
  type ConsentMode,
  type ConsentState,
} from "@/lib/consent";
import { TRACKERS } from "@/lib/trackers";

type Choice = Pick<ConsentState, "functional" | "analytics" | "marketing">;

const loaded = new Set<string>();

/** Load allowed trackers, unload disallowed ones. Returns true if a reload is needed. */
function syncTrackers(): boolean {
  const c = effectiveConsent();
  let needsReload = false;
  for (const t of TRACKERS) {
    const allowed = c[t.category];
    if (allowed && !loaded.has(t.id)) {
      t.load();
      loaded.add(t.id);
    } else if (!allowed && loaded.has(t.id)) {
      t.unload?.();
      loaded.delete(t.id);
      needsReload = true;
    }
  }
  return needsReload;
}

function Switch({
  checked,
  onChange,
  disabled,
  label,
}: {
  checked: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative h-7 w-12 flex-shrink-0 rounded-full border transition-colors ${
        checked
          ? "border-[var(--color-brand-purple)] bg-[var(--color-brand-purple)]"
          : "border-white/20 bg-white/10"
      } ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
          checked ? "left-6" : "left-0.5"
        }`}
      />
    </button>
  );
}

function subscribe(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  return () => window.removeEventListener(CONSENT_EVENT, cb);
}

export default function ConsentManager() {
  // Server snapshots keep the banner hidden until the browser can read the real values.
  const hasChoice = useSyncExternalStore(subscribe, () => readConsent() !== null, () => true);
  const gpc = useSyncExternalStore(subscribe, gpcEnabled, () => false);
  const [mode, setMode] = useState<ConsentMode | null>(null);
  const [draft, setDraft] = useState<Choice>({ functional: false, analytics: false, marketing: false });
  const dialogRef = useRef<HTMLDivElement>(null);

  const openModal = useCallback((m: ConsentMode) => {
    const c = effectiveConsent();
    setDraft({ functional: c.functional, analytics: c.analytics, marketing: c.marketing });
    setMode(m);
  }, []);

  // Initial load
  useEffect(() => {
    syncTrackers();

    const onOpen = (e: Event) => openModal(((e as CustomEvent).detail?.mode as ConsentMode) || "preferences");
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, [openModal]);

  // Esc to close, lock scroll, focus dialog
  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMode(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [mode]);

  const commit = (choice: Choice, source: ConsentState["source"]) => {
    writeConsent(choice, source);
    setMode(null);
    if (syncTrackers()) window.location.reload();
  };

  const acceptAll = (source: ConsentState["source"]) =>
    commit({ functional: true, analytics: true, marketing: !gpc }, source);
  const rejectAll = (source: ConsentState["source"]) =>
    commit({ functional: false, analytics: false, marketing: false }, source);

  const btnPrimary = "btn-gradient rounded-full px-6 py-3 text-sm font-semibold text-white";
  const btnGhost =
    "rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10";

  return (
    <>
      {!hasChoice && !mode && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-[#0b0b16]/95 p-4 backdrop-blur-md md:p-6"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm leading-relaxed text-slate-300 lg:max-w-3xl">
              We use cookies and similar technologies to run this site, remember your choices,
              understand how it is used, and, only with your permission, support marketing.
              {gpc && " We detected a Global Privacy Control signal, so advertising and sharing stay off."}{" "}
              Read our{" "}
              <Link href="/privacy#section-xiii" className="underline underline-offset-4 hover:text-white">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" className={btnGhost} onClick={() => openModal("preferences")}>
                Customize
              </button>
              <button type="button" className={btnGhost} onClick={() => rejectAll("banner")}>
                Reject Non-Essential
              </button>
              <button type="button" className={btnPrimary} onClick={() => acceptAll("banner")}>
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {mode && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-4 sm:items-center"
          onMouseDown={(e) => e.target === e.currentTarget && setMode(null)}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="consent-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0d0d1b] p-6 text-slate-300 shadow-2xl outline-none md:p-8"
          >
            {mode === "preferences" ? (
              <>
                <h2 id="consent-title" className="mb-2 text-2xl font-bold text-white">
                  Cookie Preferences
                </h2>
                <p className="mb-6 text-sm leading-relaxed">
                  Choose which categories you allow. Essential cookies are always on because the
                  site cannot work without them. You can change your choices at any time from the
                  footer.
                </p>
                <div className="space-y-4">
                  {[
                    { k: "essential", t: "Essential", d: "Security, page loading, and remembering your cookie choices.", locked: true },
                    { k: "functional", t: "Functional", d: "Features such as embedded forms and signup tools." },
                    { k: "analytics", t: "Analytics", d: "Helps us understand which pages are used so we can improve the site." },
                    {
                      k: "marketing",
                      t: "Advertising and Marketing",
                      d: "Email marketing tools, pixels, and targeted advertising.",
                      gpcLocked: true,
                    },
                  ].map((row) => {
                    const locked = row.locked || (row.gpcLocked && gpc);
                    const checked = row.locked ? true : draft[row.k as keyof Choice] && !(row.gpcLocked && gpc);
                    return (
                      <div key={row.k} className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                        <div>
                          <p className="font-semibold text-white">{row.t}</p>
                          <p className="mt-1 text-sm text-slate-400">{row.d}</p>
                          {row.gpcLocked && gpc && (
                            <p className="mt-2 text-xs text-[var(--color-brand-purple-light)]">
                              Off because your browser sent a Global Privacy Control signal.
                            </p>
                          )}
                        </div>
                        <Switch
                          label={row.t}
                          checked={checked}
                          disabled={locked}
                          onChange={(v) => setDraft((d) => ({ ...d, [row.k]: v }))}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <button type="button" className={btnGhost} onClick={() => rejectAll("preferences")}>
                    Reject Non-Essential
                  </button>
                  <button type="button" className={btnGhost} onClick={() => acceptAll("preferences")}>
                    Accept All
                  </button>
                  <button type="button" className={btnPrimary} onClick={() => commit(draft, "preferences")}>
                    Save Preferences
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 id="consent-title" className="mb-2 text-2xl font-bold text-white">
                  Your Privacy Choices
                </h2>
                <p className="mb-4 text-sm leading-relaxed">
                  Depending on where you live, you may have the right to opt out of the sale or
                  sharing of personal information and of targeted advertising. Use the control
                  below to opt out. Your choice is saved on this device.
                </p>
                <div
                  className={`mb-4 rounded-xl border p-4 text-sm ${
                    gpc
                      ? "border-[var(--color-brand-purple)]/50 bg-[var(--color-brand-purple)]/10 text-white"
                      : "border-white/10 bg-white/[0.03] text-slate-400"
                  }`}
                >
                  {gpc
                    ? "Global Privacy Control signal detected. We treat it as a request to opt out of targeted advertising and the sharing of personal information."
                    : "No Global Privacy Control signal detected from your browser."}
                </div>
                <div className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div>
                    <p className="font-semibold text-white">Targeted advertising and sharing</p>
                    <p className="mt-1 text-sm text-slate-400">
                      Turn off to opt out of the sale or sharing of your personal information.
                    </p>
                  </div>
                  <Switch
                    label="Targeted advertising and sharing"
                    checked={draft.marketing && !gpc}
                    disabled={gpc}
                    onChange={(v) => setDraft((d) => ({ ...d, marketing: v }))}
                  />
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <button type="button" className={btnGhost} onClick={() => openModal("preferences")}>
                    All Cookie Preferences
                  </button>
                  <button
                    type="button"
                    className={btnGhost}
                    onClick={() => commit({ ...draft, marketing: false }, "privacy-choices")}
                  >
                    Opt Out Now
                  </button>
                  <button type="button" className={btnPrimary} onClick={() => commit(draft, "privacy-choices")}>
                    Save Choices
                  </button>
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  Learn more in our{" "}
                  <Link href="/privacy#section-xv" onClick={() => setMode(null)} className="underline underline-offset-4 hover:text-white">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </>
            )}
            <button
              type="button"
              onClick={() => setMode(null)}
              className="mt-6 text-sm text-slate-500 underline underline-offset-4 hover:text-white"
            >
              Close without saving
            </button>
          </div>
        </div>
      )}
    </>
  );
}
