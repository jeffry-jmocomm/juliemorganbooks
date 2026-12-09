import Link from "next/link";
import ConsentLink from "./ConsentLink";

const linkClass = "text-slate-400 hover:text-white transition-colors text-left";

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/[0.06] bg-[#08080f] px-6 pt-14">
      {/* Subtle glow on top border */}
      <div className="absolute left-1/2 top-0 h-[1px] w-[600px] -translate-x-1/2 bg-gradient-to-r from-transparent via-[var(--color-brand-purple)]/40 to-transparent" />

      <div className="mx-auto grid max-w-6xl gap-10 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
        {/* Brand block */}
        <div>
          <p className="text-lg font-bold tracking-wider text-white/90">JULIE MORGAN BOOKS</p>
          <p className="mt-2 text-sm text-slate-500">Dark. Dirty. Dangerous. Romance.</p>
        </div>

        {/* Explore */}
        <nav aria-label="Explore">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Explore</h2>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/books" className={linkClass}>
                Books
              </Link>
            </li>
            <li>
              <Link href="/mercy" className={linkClass}>
                Mercy In Fire
              </Link>
            </li>
            <li>
              <Link href="/mercy#activation" className={linkClass}>
                The Forbidden Kiss
              </Link>
            </li>
            <li>
              <Link href="/newsletter" className={linkClass}>
                Newsletter
              </Link>
            </li>
            <li>
              <Link href="/about" className={linkClass}>
                About Julie Morgan
              </Link>
            </li>
          </ul>
        </nav>

        {/* Legal and privacy */}
        <nav aria-label="Legal and privacy">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            Legal &amp; Privacy
          </h2>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/privacy" className={linkClass}>
                Terms of Use
              </Link>
            </li>
            <li>
              <Link href="/mercy#terms" className={linkClass}>
                Official Contest Rules
              </Link>
            </li>
            <li>
              <ConsentLink mode="preferences" className={linkClass}>
                Cookie Preferences
              </ConsentLink>
            </li>
            <li>
              <ConsentLink mode="privacy" className={linkClass}>
                Your Privacy Choices
              </ConsentLink>
            </li>
            <li>
              <Link href="/privacy#section-xxxii" className={linkClass}>
                Accessibility
              </Link>
            </li>
            <li>
              <Link href="/privacy#section-xxxiii" className={linkClass}>
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/[0.06] py-6 text-xs text-slate-500 md:flex-row">
        <p>© 2026 Julie Morgan. All rights reserved.</p>
        <p>
          Proudly represented by{" "}
          <a
            href="https://www.jmocomm.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-white"
          >
            JMO Communications LLC
          </a>
        </p>
      </div>
    </footer>
  );
}
