// Cookie consent storage, Global Privacy Control handling, and open/close events.

export type ConsentCategory = "functional" | "analytics" | "marketing";

export interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  /** ISO timestamp of the last choice */
  updatedAt: string;
  /** Bump to ask everyone for consent again */
  version: number;
  source: "banner" | "preferences" | "privacy-choices";
}

export const CONSENT_VERSION = 1;
export const CONSENT_KEY = "jm_consent";
export const CONSENT_EVENT = "jm:consent-change";
export const OPEN_EVENT = "jm:open-consent";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180; // 180 days

export type ConsentMode = "preferences" | "privacy";

/** True when the browser sends the Global Privacy Control signal. */
export function gpcEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

/** GPC always wins for advertising and sharing: marketing stays off. */
export function applyGpc(state: ConsentState): ConsentState {
  return gpcEnabled() ? { ...state, marketing: false } : state;
}

function parse(raw: string | null): ConsentState | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw);
    if (v && v.version === CONSENT_VERSION) {
      return {
        essential: true,
        functional: !!v.functional,
        analytics: !!v.analytics,
        marketing: !!v.marketing,
        updatedAt: String(v.updatedAt || ""),
        version: CONSENT_VERSION,
        source: v.source || "banner",
      };
    }
  } catch {
    /* ignore corrupt value */
  }
  return null;
}

function readCookie(): string | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp("(?:^|; )" + CONSENT_KEY + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : null;
}

/** Stored choice (with GPC applied), or null if the visitor has not chosen yet. */
export function readConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(CONSENT_KEY);
  } catch {
    /* storage blocked */
  }
  const state = parse(raw) ?? parse(readCookie());
  return state ? applyGpc(state) : null;
}

/** What is actually allowed right now. No stored choice means essential only. */
export function effectiveConsent(): ConsentState {
  return (
    readConsent() ??
    applyGpc({
      essential: true,
      functional: false,
      analytics: false,
      marketing: false,
      updatedAt: "",
      version: CONSENT_VERSION,
      source: "banner",
    })
  );
}

export function writeConsent(
  choice: Pick<ConsentState, "functional" | "analytics" | "marketing">,
  source: ConsentState["source"]
): ConsentState {
  const state = applyGpc({
    essential: true,
    functional: choice.functional,
    analytics: choice.analytics,
    marketing: choice.marketing,
    updatedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
    source,
  });
  const raw = JSON.stringify(state);
  try {
    window.localStorage.setItem(CONSENT_KEY, raw);
  } catch {
    /* storage blocked, cookie below still works */
  }
  document.cookie = `${CONSENT_KEY}=${encodeURIComponent(raw)}; max-age=${COOKIE_MAX_AGE}; path=/; SameSite=Lax`;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }));
  return state;
}

export function hasConsent(category: ConsentCategory): boolean {
  return effectiveConsent()[category];
}

export function openConsentManager(mode: ConsentMode = "preferences") {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { mode } }));
}
