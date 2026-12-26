import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Play,
  ShieldCheck,
  Video,
} from "lucide-react";
import { SITE_CONFIG, formatCurrency } from "@/lib/config";
import { SERVICES } from "@/lib/content";
import { MagneticButton } from "@/components/MagneticButton";
import {
  HandwrittenNote,
  HandwrittenUnderline,
} from "@/components/HandwrittenNote";
import { BrandLogoStrip } from "@/components/BrandLogoStrip";
import { ScrollytellingSystem } from "@/components/ScrollytellingSystem";
import { GrowthChartsSection } from "@/components/GrowthChartsSection";
import { ClientReviewsSection } from "@/components/ClientReviewsSection";

const SERVICE_CARDS = [
  SERVICES["growth-system"],
  SERVICES["campaigns"],
  SERVICES["branded-media"],
  SERVICES["web-and-apps"],
];

export default function HomePage() {
  const priceNGN = formatCurrency(SITE_CONFIG.auditPricing.NGN, "NGN");
  const priceUSD = formatCurrency(SITE_CONFIG.auditPricing.USD, "USD");

  return (
    <div className="overflow-x-clip">
      {/* =========================================================
          SECTION 1: FULL-BLEED CINEMATIC HERO (LEAN & VISUAL)
         ========================================================= */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-[#0A0A0A] pb-14 pt-28 sm:items-center sm:pb-24 sm:pt-36">
        <img
          src="/images/hero-city.jpg"
          alt="Modern city skyline representing steady business growth"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/4 h-[380px] w-[380px] rounded-full bg-[#FF5500]/20 blur-[140px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="glass-dark inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85 sm:px-4 sm:text-xs sm:tracking-[0.2em]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF5500]" />
                Marketing Strategy &amp; Growth Systems
              </div>

              <h1 className="font-display mt-6 text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.25rem]">
                Build a business that keeps{" "}
                <HandwrittenUnderline className="text-white">
                  selling
                </HandwrittenUnderline>
                , even when you step away.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.75] text-white/80 sm:text-lg">
                Take a week off, focus on what is next, and grow calmly with a
                full marketing and conversion system built around how your
                customers actually buy.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton href="/book" variant="primary">
                  Book Strategy Session
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </MagneticButton>
                <MagneticButton href="#growth-system" variant="outline-light">
                  Explore 8FS
                  <ArrowDown className="h-4 w-4 shrink-0" />
                </MagneticButton>
              </div>
            </div>

            {/* Clean Bento Proof Numbers */}
            <div className="grid grid-cols-2 gap-3.5 lg:col-span-4 lg:grid-cols-1 lg:gap-4">
              <div className="glass-dark rounded-2xl p-5">
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  ₦2B<span className="text-[#FF5500]">+</span>
                </p>
                <p className="mt-1 text-xs text-white/65">
                  Client revenue driven across industries
                </p>
              </div>

              <div className="glass-dark rounded-2xl p-5">
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  70k<span className="text-[#FF5500]">+</span>
                </p>
                <p className="mt-1 text-xs text-white/65">
                  Paying customers acquired for brands
                </p>
              </div>

              <div className="glass-dark col-span-2 rounded-2xl p-5 lg:col-span-1">
                <p className="font-display text-xl font-bold text-white sm:text-2xl">
                  ₦500M+ <span className="text-[#FF5500]">|</span> ₦75M{" "}
                  <span className="text-[#FF5500]">|</span> 100k+
                </p>
                <p className="mt-1 text-xs text-white/65">
                  LeadDyamond, Adeyemi Homes &amp; Theecittii results
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: BRANDS WORKED WITH (INFINITE MARQUEE)
         ========================================================= */}
      <BrandLogoStrip />

      {/* =========================================================
          SECTION 3: VISUAL STORY & VACANT MEDIA SLOT (PORTRAIT/VIDEO)
         ========================================================= */}
      <section className="relative bg-[#F8F7F4] py-20 text-[#0A0A0A] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Designated Founder Portrait / 60-Second Video Slot */}
            <div className="relative lg:col-span-5">
              <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[2rem] border border-[#0A0A0A]/12 bg-[#111111] p-6 text-white shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/75">
                    Founder Portrait / Video Slot
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5500] text-white">
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                </div>

                <div className="my-auto text-center">
                  <p className="font-hand text-3xl text-[#FF5500]">
                    .ajirenike
                  </p>
                  <p className="mt-2 text-xs text-white/50">
                    Drop your portrait or 60s intro video in
                    <br />
                    <code className="text-white/75">
                      public/brand-media/ajirenike-portrait.jpg
                    </code>
                  </p>
                </div>

                <div className="rounded-2xl bg-white/95 p-5 text-left shadow-lg backdrop-blur-md">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5500]">
                    THE TRUTH
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-[#0A0A0A]">
                    Trust me, the best products sometimes do not win.
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#333333]">
                    Most of the time, it is the business with the clearest
                    system that actually wins.
                  </p>
                </div>
              </div>
            </div>

            {/* Lean, Punchy Founder Mirror Copy */}
            <div className="lg:col-span-7 lg:pl-8">
              <HandwrittenNote rotate={-1}>
                A full senior marketing department, without the payroll...
              </HandwrittenNote>

              <h2 className="font-display mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
                You built something people love. Now give it the engine it
                deserves.
              </h2>

              <div className="mt-7 space-y-5 text-base leading-[1.85] text-[#2E2E2E] sm:text-lg">
                <p>
                  Hiring a full in-house marketing team takes months, heavy
                  salaries, and endless management. Yet trying to run every ad,
                  reply to every buyer, and follow up on every lead yourself
                  keeps you trapped inside the business.
                </p>
                <p>
                  That is why we created{" "}
                  <strong className="font-bold text-[#0A0A0A]">
                    The Eight-Figure System (8FS)
                  </strong>
                  . You plug a battle-tested marketing and conversion department
                  straight into your brand so sales keep moving calmly, whether
                  you are in a meeting or away for the week.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <MagneticButton href="/about" variant="dark">
                  About Ajirenike
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </MagneticButton>
                <Link
                  href="/work"
                  className="text-sm font-semibold text-[#0A0A0A] underline decoration-[#FF5500] decoration-2 underline-offset-4 hover:text-[#FF5500]"
                >
                  See client results →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4: 8FS INTERACTIVE 3-PART VISUAL WALKTHROUGH
         ========================================================= */}
      <ScrollytellingSystem />

      {/* =========================================================
          SECTION 5: CLIENT RESULTS & FOUNDER REVIEWS (REAL WINS!)
         ========================================================= */}
      <ClientReviewsSection />

      {/* =========================================================
          SECTION 6: STRATEGY IN NUMBERS (ANIMATED CHARTS)
         ========================================================= */}
      <GrowthChartsSection />

      {/* =========================================================
          SECTION 7: OUR PRODUCTS (SWIPEABLE MOBILE DECK / 4-COL)
         ========================================================= */}
      <section className="relative bg-[#F8F7F4] py-20 text-[#0A0A0A] sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
                OUR OFFERS
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
                Four ways we partner with your brand.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#525252] sm:text-base">
              Tap any offer to explore how it works and whether it fits your
              current stage.
            </p>
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#FF5500] lg:hidden">
            Swipe across offers →
          </p>

          <div className="-mx-6 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 no-scrollbar lg:mx-0 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
            {SERVICE_CARDS.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative flex min-h-[360px] w-[82vw] max-w-[320px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[#0A0A0A] p-6 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1.5 lg:min-h-[390px] lg:w-auto lg:max-w-none"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-black/25 transition-opacity duration-300 group-hover:via-[#0A0A0A]/65" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="glass-dark rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider text-white/90">
                    0{index + 1}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors group-hover:bg-[#FF5500]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="relative z-10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                    {service.eyebrow}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-bold leading-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-white/75">
                    {service.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 8: MAJOR PRODUCT — THE ₦50,000 ($35) STRATEGY SESSION
         ========================================================= */}
      <section className="relative overflow-hidden bg-[#0A0A0A] py-20 text-white sm:py-32">
        <img
          src="/images/cta-banner.jpg"
          alt="Strategy session workspace"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/85" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
          <div className="glass-dark rounded-[2rem] p-7 sm:p-12 lg:p-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <HandwrittenNote rotate={-1}>
                Your first step with Ajirenike...
              </HandwrittenNote>
              <span className="rounded-full bg-[#FF5500] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                {priceNGN} ({priceUSD}) | 100% Credited
              </span>
            </div>

            <h2 className="font-display mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
              The 90-Day Growth Strategy Session.
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-[1.8] text-white/80 sm:text-lg">
              Not a rushed sales pitch. A full 1-on-1 working session designed
              to give you complete clarity, plus the exact blueprint to execute
              it yourself or with us.
            </p>

            {/* What You Walk Away With (The Major Offer Breakdown) */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <Video className="h-5 w-5 text-[#FF5500]" />
                <p className="font-display mt-3 text-lg font-bold text-white">
                  60-Min Live Strategy Call
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  We dissect your current marketing, sales bottlenecks, and
                  fastest path to steady growth live.
                </p>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <FileText className="h-5 w-5 text-[#FF5500]" />
                <p className="font-display mt-3 text-lg font-bold text-white">
                  Custom 90-Day Growth Map (PDF)
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  A tailored 90-day roadmap written specifically from our
                  conversation about your brand.
                </p>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <ShieldCheck className="h-5 w-5 text-[#FF5500]" />
                <p className="font-display mt-3 text-lg font-bold text-white">
                  Do-It-Yourself Execution Guide
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  A step-by-step PDF guide you can hand straight to your team,
                  or credit 100% of {priceNGN} toward working with us.
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-8 sm:flex-row sm:items-center">
              <p className="text-sm leading-relaxed text-white/75">
                Short qualification required (minimum ₦500k monthly marketing
                budget). Pay in Naira (Paystack) or USD (Stripe).
              </p>
              <MagneticButton href="/book" variant="primary">
                Apply for Strategy Session
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
