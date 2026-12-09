import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, MapPin } from "lucide-react";
import FloatingParticles from "@/components/FloatingParticles";
import AssetImage from "@/components/mercy/AssetImage";
import Reveal from "@/components/mercy/Reveal";
import TrailerPlayer from "@/components/mercy/TrailerPlayer";
import StoryArt from "@/components/mercy/StoryArt";
import SmoothieGraphic from "@/components/mercy/SmoothieGraphic";
import CastingPoster from "@/components/mercy/CastingPoster";
import JaceVisual from "@/components/mercy/JaceVisual";
import SponsorshipForm from "@/components/mercy/SponsorshipForm";
import {
  REGISTRATION_URL,
  PREORDER_URL,
  PARTNERSHIP_TAGLINE,
  PHASE_TWO_PILL,
  LOCATIONS,
  MEDIA,
} from "@/lib/mercy-config";

export const metadata: Metadata = {
  title: "The Forbidden Kiss | Mercy in Fire & The $1,000 Search for Arielle",
  description:
    "Sweet temptation. Dangerous secrets. Watch the Mercy in Fire trailer, explore our Tropical Smoothie Cafe Orlando partnership, and enter the $1,000 Search for Arielle.",
  openGraph: {
    title: "The Forbidden Kiss | Mercy in Fire & The $1,000 Search for Arielle",
    description:
      "Sweet temptation. Dangerous secrets. Watch the Mercy in Fire trailer, explore our Tropical Smoothie Cafe Orlando partnership, and enter the $1,000 Search for Arielle.",
    url: "https://www.juliemorganbooks.com/mercy",
    images: [
      {
        url: "https://www.juliemorganbooks.com/mercy/mercy-in-fire-cover.webp",
        width: 900,
        height: 1189,
        alt: "Mercy in Fire by Julie Morgan",
      },
    ],
  },
};

const EYEBROW = "USA TODAY BESTSELLING AUTHOR JULIE MORGAN | THE MERCYBOUND SAGA";

function RegisterButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href={REGISTRATION_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mercy-btn"
    >
      {children}
    </a>
  );
}

function PreOrderButton() {
  return (
    <a
      href={PREORDER_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mercy-btn mercy-btn-outline"
    >
      Pre-Order Now
    </a>
  );
}

function TermsNote() {
  return (
    <p className="mt-3 text-xs text-[var(--m-muted)]">
      By entering you agree to the{" "}
      <a href="#terms" className="mercy-link">
        contest terms and privacy notice
      </a>{" "}
      below.
    </p>
  );
}

export default function MercyPage() {
  return (
    <div className="mercy -mb-20 overflow-x-clip">
      {/* 1. Hero and trailer */}
      <section className="relative overflow-hidden bg-[var(--m-bg)] px-6 pb-20 pt-28 md:pt-40">
        <div className="absolute inset-0 opacity-40">
          <AssetImage
            src={MEDIA.heroArt}
            alt=""
            loading="eager"
            className="h-full w-full object-cover"
            fallback={
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={MEDIA.coverFallback}
                alt=""
                aria-hidden="true"
                className="h-full w-full scale-110 object-cover object-top blur-[3px]"
              />
            }
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--m-bg)]/70 via-[var(--m-bg)]/60 to-[var(--m-bg)]" />
        <div className="mercy-rain" aria-hidden="true" />
        <FloatingParticles count={18} type="embers" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <Reveal>
            <p className="mercy-eyebrow mb-6 text-[var(--m-gold)]">{EYEBROW}</p>
            <h1 className="mercy-gold-text text-5xl font-black leading-tight sm:text-6xl md:text-8xl">
              THE FORBIDDEN KISS
            </h1>
            <p className="mt-5 font-serif text-xl italic text-[var(--m-muted)] md:text-2xl">
              Sweet temptation. Dangerous secrets.
            </p>
            <p className="mx-auto mt-8 max-w-3xl text-base leading-relaxed text-[var(--m-text)]/90 md:text-lg">
              Step into the tropical dark-romance world of <em>Mercy in Fire</em>, Book 1 in{" "}
              <em>The Mercybound Saga</em> (pre-orders are now open). Experience the story beyond
              the page in partnership with{" "}
              <strong>Tropical Smoothie Cafe</strong> at select Orlando locations, compete in the{" "}
              <strong>$1,000 Search for Arielle</strong>, and witness a forbidden love that
              threatens Heaven and Hell.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <RegisterButton>Enter the Search for Arielle</RegisterButton>
              <PreOrderButton />
            </div>
            <a
              href="#trailer"
              className="mercy-link mt-6 inline-flex items-center gap-2 text-sm font-semibold"
            >
              Watch the Official Trailer <ArrowDown size={16} />
            </a>
            <TermsNote />
          </Reveal>

          <Reveal delay={0.15} className="mx-auto mt-14 max-w-4xl scroll-mt-32">
            <TrailerPlayer />
          </Reveal>
        </div>
      </section>

      {/* 2. Book and Tropical Smoothie Cafe activation */}
      <section
        id="activation"
        className="scroll-mt-28 bg-[var(--m-surface)] px-6 py-20 md:py-28"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[45fr_55fr] lg:gap-16">
          <Reveal x={-30} className="space-y-8">
            <StoryArt />
            <div className="mx-auto max-w-sm">
              <SmoothieGraphic />
            </div>
          </Reveal>

          <Reveal x={30}>
            <p className="mercy-eyebrow mb-4 text-[var(--m-gold)]">{PARTNERSHIP_TAGLINE}</p>
            <h2 className="mb-6 text-3xl font-bold md:text-5xl">
              A Tropical Romance Brought to Life
            </h2>
            <p className="mb-8 text-base leading-relaxed text-[var(--m-muted)] md:text-lg">
              In <em>Mercy in Fire</em> (Book 1 of <em>The Mercybound Saga</em>), Arielle is a
              seasoned demon hunter trained to face the dark, until Jace, the demon sent to break
              her, abandons his prince&rsquo;s service out of desperate devotion. One kiss changes
              everything, sparking a forbidden love that threatens Heaven and Hell.
            </p>

            <div className="mb-8">
              <PreOrderButton />
            </div>

            <div className="mb-8 rounded-2xl border border-[var(--m-gold)]/40 bg-[var(--m-bg)] p-6">
              <h3 className="mb-1 text-2xl font-bold tracking-wide text-[var(--m-gold)]">
                FORBIDDEN KISS
              </h3>
              <p className="mb-4 font-serif text-lg italic text-[var(--m-muted)]">
                Sweet temptation. Dangerous secrets.
              </p>
              <p className="mb-4 leading-relaxed text-[var(--m-text)]/90">
                A seductive tropical blend of strawberries, ripe mango, tart pomegranate, and
                coconut cream, finished with a tantalizing kiss of lime.
              </p>
              <p className="italic text-[var(--m-text)]/90">Some kisses are worth the risk.</p>
            </div>

            <h3 className="mercy-eyebrow mb-4 text-[var(--m-muted)]">
              Orlando Campaign Activation Locations
            </h3>
            <ul className="mb-8 space-y-3">
              {LOCATIONS.map((l) => (
                <li
                  key={l.label}
                  className="flex gap-4 rounded-xl border border-white/10 bg-[var(--m-bg)]/70 p-4"
                >
                  <MapPin size={20} className="mt-1 flex-shrink-0 text-[var(--m-gold)]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--m-gold)]">
                      {l.label}
                    </p>
                    <p className="mt-1 font-semibold">{l.name}</p>
                    {l.address && <p className="text-sm text-[var(--m-muted)]">{l.address}</p>}
                    {l.note && (
                      <p className="mt-1 text-sm italic text-[var(--m-muted)]">{l.note}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-[var(--m-crimson)]/60 bg-[var(--m-crimson)]/10 p-6">
              <h3 className="mb-2 text-lg font-bold">
                Taste of Forbidden Love (Cinematic VIP Finale)
              </h3>
              <p className="leading-relaxed text-[var(--m-text)]/90">
                Both chosen character representatives meet on stage for a romantic,
                tropical-styled live reveal, an original <em>Mercy in Fire</em> scene, and a full
                celebration.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Phase One: Search for Arielle */}
      <section id="search-for-arielle" className="scroll-mt-28 bg-[var(--m-bg)] px-6 py-20 md:py-28">
        <Reveal className="mx-auto max-w-6xl border border-[var(--m-gold)] bg-[var(--m-surface)]/60 p-6 md:p-12">
          <div className="grid items-center gap-12 lg:grid-cols-[55fr_45fr]">
            <div>
              <p className="mercy-eyebrow mb-4 text-[var(--m-gold)]">
                Phase One | $1,000 Casting Challenge (Now Open)
              </p>
              <h2 className="mercy-gold-text mb-4 text-4xl font-black md:text-6xl">
                THE SEARCH FOR ARIELLE
              </h2>
              <p className="mb-6 font-serif text-xl italic text-[var(--m-text)]">
                &ldquo;Arielle Has a Secret. Do You Have What It Takes to Become Her?&rdquo;
              </p>
              <p className="mb-8 leading-relaxed text-[var(--m-muted)] md:text-lg">
                We are searching for the performer who can capture Arielle&rsquo;s fire and bring
                her to life on screen, on social media, and on Julie Morgan&rsquo;s upcoming book
                tour for a <strong className="text-[var(--m-text)]">$1,000 cash prize</strong>.
              </p>

              <h3 className="mercy-eyebrow mb-4 text-[var(--m-gold)]">How to Participate</h3>
              <ol className="mb-8 space-y-5">
                {[
                  [
                    "Watch the Trailer",
                    "Study Arielle\u2019s instincts, edge, and attitude in the official teaser at the top of this page.",
                  ],
                  [
                    "Complete the Registration Form",
                    "Submit your contact details and social handles using our official participant form.",
                  ],
                  [
                    "Post Your Audition Reel",
                    "Film your portrayal of Arielle, tag Julie Morgan, and include #JulieMorganBooks in your caption.",
                  ],
                ].map(([title, body], i) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[var(--m-gold)] font-bold text-[var(--m-gold)]">
                      {i + 1}
                    </span>
                    <p className="leading-relaxed text-[var(--m-muted)]">
                      <strong className="text-[var(--m-text)]">{title}:</strong> {body}
                    </p>
                  </li>
                ))}
              </ol>

              <RegisterButton>Register for the Search for Arielle</RegisterButton>
              <TermsNote />
            </div>
            <CastingPoster />
          </div>
        </Reveal>
      </section>

      {/* 4. Phase Two: Search for Jace */}
      <section id="search-for-jace" className="scroll-mt-28 bg-[var(--m-bg)] px-6 pb-20 md:pb-28">
        <Reveal className="mx-auto max-w-6xl overflow-hidden border border-[var(--m-steel)] bg-[var(--m-shadow)]">
          <div className="grid lg:grid-cols-[1fr_380px]">
            <div className="p-8 md:p-14">
              <p className="mercy-eyebrow mb-4 text-[var(--m-steel)]">
                Phase Two | Launching Soon
              </p>
              <h2 className="mb-4 text-4xl font-black text-[var(--m-text)] md:text-6xl">
                THE SEARCH FOR JACE
              </h2>
              <p className="mb-6 font-serif text-xl italic text-[var(--m-steel)]">
                The Man She Was Never Supposed to Love
              </p>
              <p className="mb-8 leading-relaxed text-[var(--m-muted)] md:text-lg">
                Every Arielle needs her Jace, the demon sent to break her who risked everything
                for love. Launching <strong className="text-[var(--m-text)]">soon</strong>,{" "}
                <em>The Search for Jace</em> opens the spotlight to male performers and creators
                through dramatic readings, character challenges, and supervised screen-chemistry
                scenes leading into our <em>Taste of Forbidden Love</em> VIP Finale.
              </p>
              <span className="inline-block rounded-full border border-[var(--m-steel)] px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--m-steel)]">
                {PHASE_TWO_PILL}
              </span>
            </div>
            <JaceVisual />
          </div>
        </Reveal>
      </section>

      {/* 5. Corporate sponsorship */}
      <section id="sponsorship" className="scroll-mt-28 bg-[var(--m-surface)] px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal x={-30}>
            <p className="mercy-eyebrow mb-4 text-[var(--m-gold)]">
              Brand Partnerships &amp; Sponsorships
            </p>
            <h2 className="mb-6 text-3xl font-bold md:text-5xl">Partner With the Story</h2>
            <p className="mb-6 leading-relaxed text-[var(--m-muted)] md:text-lg">
              <em>The Forbidden Kiss</em> brings together <em>USA Today</em> bestselling
              storytelling, live retail activations at select Orlando locations, interactive
              social casting, and live video broadcasts across Facebook, Instagram, and TikTok.
              Brands interested in Diamond Presenting Sponsorships, VIP finale placements, or
              custom promotional integrations can connect directly with our campaign management
              team at{" "}
              <a
                href="https://jmocomm.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mercy-link font-bold"
              >
                JMO Communications
              </a>
              .
            </p>
            <p className="text-sm italic leading-relaxed text-[var(--m-muted)]">
              Julie Morgan is a USA Today, Amazon, and international bestselling author of
              paranormal romance and urban fantasy, featured twice in USA Today and on Syfy Wire.
            </p>
          </Reveal>
          <Reveal x={30}>
            <SponsorshipForm />
          </Reveal>
        </div>
      </section>

      {/* 6. Contest terms, eligibility and privacy */}
      <section
        id="terms"
        className="scroll-mt-28 bg-[var(--m-foot)] px-6 pb-28 pt-16 md:pt-20"
        aria-labelledby="terms-heading"
      >
        <div className="mx-auto max-w-4xl">
          <h2 id="terms-heading" className="mercy-eyebrow mb-8 text-[var(--m-gold)]">
            Official Contest Terms &amp; Privacy Summary
          </h2>
          <dl className="space-y-6 text-sm leading-relaxed text-[var(--m-muted)]">
            <div>
              <dt className="mb-1 font-bold text-[var(--m-text)]">Eligibility &amp; Rules</dt>
              <dd>
                <em>The Search for Arielle</em> ($1,000 prize promotion) follows official
                published eligibility, selection, entry, publicity, and prize rules.{" "}
                <em>No purchase is required to enter where free entry pathways apply.</em>
              </dd>
            </div>
            <div>
              <dt className="mb-1 font-bold text-[var(--m-text)]">Character Casting</dt>
              <dd>
                Arielle and Jace are fictional characters from <em>Mercy in Fire</em>. Finalist
                selection is judged strictly on creative performance and character fit.
              </dd>
            </div>
            <div>
              <dt className="mb-1 font-bold text-[var(--m-text)]">Content &amp; Privacy</dt>
              <dd>
                By submitting registration details or tagging <strong>#JulieMorganBooks</strong>,
                participants allow our team to review and share their entries for campaign
                promotion under our{" "}
                <Link href="/privacy" className="mercy-link">
                  privacy policy
                </Link>
                . Contact details are used strictly for contest administration and official
                campaign updates.
              </dd>
            </div>
            <div>
              <dt className="mb-1 font-bold text-[var(--m-text)]">Partnership Disclaimer</dt>
              <dd>
                In partnership with Tropical Smoothie Cafe at select participating Orlando
                locations. Specific in-cafe promotions, menu rollouts, and event dates remain
                subject to final operational confirmation.
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
