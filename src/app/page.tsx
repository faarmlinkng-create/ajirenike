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
import { EightFigureSystemSection } from "@/components/EightFigureSystemSection";
import { GrowthChartsSection } from "@/components/GrowthChartsSection";
import { ClientReviewsSection } from "@/components/ClientReviewsSection";
import { LeadMagnetPopup } from "@/components/LeadMagnetPopup";

const SERVICE_CARDS = [
  SERVICES["growth-system"],
  SERVICES["campaigns"],
  SERVICES["creatives"],
  SERVICES["whatsapp-ai"],
  SERVICES["web-and-apps"],
];

export default function HomePage() {
  const priceNGN = formatCurrency(SITE_CONFIG.auditPricing.NGN, "NGN");
  const priceUSD = formatCurrency(SITE_CONFIG.auditPricing.USD, "USD");

  return (
    <div className="overflow-x-clip">
      <LeadMagnetPopup />
      {/* =========================================================
          SECTION 1: BRIGHT WARM-WHITE EDITORIAL HERO (TIGHT & CLOSE-UP)
         ========================================================= */}
      <section className="relative overflow-hidden bg-[#F8F7F4] pb-12 pt-24 text-[#0A0A0A] sm:pb-16 sm:pt-32">
        {/* Subtle Warm Editorial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-12 h-[420px] w-[420px] rounded-full bg-[#FF5500]/10 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Crisp Editorial Typography */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#0A0A0A]/12 bg-white px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] shadow-sm sm:px-4 sm:text-xs sm:tracking-[0.2em]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF5500]" />
                Marketing Strategy &amp; Growth Systems
              </div>

              <h1 className="font-display mt-6 text-[2.35rem] font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] sm:text-6xl lg:text-[4.15rem]">
                Build a business that keeps{" "}
                <HandwrittenUnderline className="text-[#0A0A0A]">
                  selling
                </HandwrittenUnderline>
                , even when you step away.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-[1.7] text-[#3A3A3A] sm:text-lg">
                I help brands connect human psychology and everyday lifestyle
                into what they sell so customers genuinely love them, buy
                consistently, and keep coming back even when you step away.
              </p>

              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#FF5500]">
                I only work with 5 brands every month so I can work with you 1-on-1.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton href="/book" variant="primary">
                  Work With Me
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </MagneticButton>
                <MagneticButton href="#growth-system" variant="outline-dark">
                  See How 8FS Works
                  <ArrowDown className="h-4 w-4 shrink-0" />
                </MagneticButton>
              </div>

              {/* Clean Horizontal Proof Strip */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#0A0A0A]/10 pt-7">
                <div>
                  <p className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                    ₦2B<span className="text-[#FF5500]">+</span>
                  </p>
                  <p className="mt-1 text-xs text-[#525252]">Revenue driven</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                    70k<span className="text-[#FF5500]">+</span>
                  </p>
                  <p className="mt-1 text-xs text-[#525252]">
                    Customers acquired
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                    ₦500M<span className="text-[#FF5500]">+</span>
                  </p>
                  <p className="mt-1 text-xs text-[#525252]">
                    LeadDyamond win
                  </p>
                </div>
              </div>
            </div>

            {/* Right Clean Founder Portrait / 60-Second Intro Video Focal Frame */}
            <div className="lg:col-span-5">
              <div className="relative flex aspect-[4/4.8] flex-col justify-between overflow-hidden rounded-2xl border border-[#0A0A0A]/12 bg-[#111111] p-6 text-white shadow-2xl">
                <img
                  src="/images/hero-city.jpg"
                  alt="Ajirenike brand backdrop"
                  className="absolute inset-0 h-full w-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent" />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="glass-dark whitespace-nowrap rounded-lg px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/85">
                    Founder Portrait / Video
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF5500] text-white shadow-lg">
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                </div>

                <div className="relative z-10 my-auto text-center">
                  <p className="font-hand text-3xl text-[#FF5500]">
                    .ajirenike
                  </p>
                  <p className="mt-2 text-xs text-white/60">
                    Drop your portrait or 60s intro video in
                    <br />
                    <code className="text-white/85">
                      public/brand-media/ajirenike-portrait.jpg
                    </code>
                  </p>
                </div>

                <div className="relative z-10 rounded-2xl bg-white/95 p-5 text-left shadow-lg backdrop-blur-md">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5500]">
                    THE TRUTH
                  </p>
                  <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#0A0A0A]">
                    Trust me, the best products sometimes do not win.
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#333333]">
                    Most of the time, it is the business with the clearest
                    system that actually wins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: BRANDS WORKED WITH (SLEEK DARK MARQUEE)
         ========================================================= */}
      <BrandLogoStrip />

      {/* =========================================================
          SECTION 3: 8FS CRISP 4-STEP INTERACTIVE STORYBOARD
         ========================================================= */}
      <EightFigureSystemSection />

      {/* =========================================================
          SECTION 5: CLIENT RESULTS & FOUNDER REVIEWS (WHITE)
         ========================================================= */}
      <ClientReviewsSection />

      {/* =========================================================
          SECTION 6: STRATEGY IN NUMBERS CHARTS (DARK)
         ========================================================= */}
      <GrowthChartsSection />

      {/* =========================================================
          SECTION 7: OUR OFFERS (WHITE SWIPEABLE DECK / 4-COL)
         ========================================================= */}
      <section className="relative bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
                HOW I CAN HELP YOU
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
                Five ways you can work directly with me.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#525252] sm:text-base">
              Tap any option to see how I build it and whether it fits where
              your business is right now.
            </p>
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#FF5500] lg:hidden">
            Swipe across offers →
          </p>

          <div className="-mx-6 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 no-scrollbar lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
            {SERVICE_CARDS.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative flex min-h-[360px] w-[82vw] max-w-[320px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-2xl bg-[#0A0A0A] p-6 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1.5 lg:min-h-[390px] lg:w-auto lg:max-w-none"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-black/25 transition-opacity duration-300 group-hover:via-[#0A0A0A]/65" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="glass-dark rounded-lg px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white/90">
                    0{index + 1}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-md transition-colors group-hover:bg-[#FF5500]">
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
                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                    {service.summary}
                  </p>
                  <p className="mt-3 inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#FF5500]">
                    {service.metrics[0].stat} {service.metrics[0].label}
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
      <section className="relative overflow-hidden bg-[#0A0A0A] py-14 text-white sm:py-20">
        <img
          src="/images/cta-banner.jpg"
          alt="Strategy session workspace"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/85" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
          <div className="glass-dark rounded-2xl p-7 sm:p-10 lg:p-14">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <HandwrittenNote rotate={-1}>
                Your first step with Ajirenike...
              </HandwrittenNote>
              <span className="whitespace-nowrap rounded-lg bg-[#FF5500] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                {priceNGN} ({priceUSD}) | 100% Credited
              </span>
            </div>

            <h2 className="font-display mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
              The 90-Day Growth Strategy Session.
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-[1.8] text-white/80 sm:text-lg">
              Not a rushed sales pitch. You and I sit down 1-on-1 for 60 minutes
              focused completely on your business, and you leave with the exact
              blueprint to run it yourself or have me build it with you.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <Video className="h-5 w-5 text-[#FF5500]" />
                <p className="font-display mt-3 text-lg font-bold text-white">
                  60-Min 1-on-1 Call With Me
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  I dissect your current marketing, sales bottlenecks, and
                  fastest path to steady growth live with you.
                </p>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <FileText className="h-5 w-5 text-[#FF5500]" />
                <p className="font-display mt-3 text-lg font-bold text-white">
                  Custom 90-Day Growth Map (PDF)
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  A tailored 90-day roadmap I write specifically from our
                  conversation about your brand.
                </p>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <ShieldCheck className="h-5 w-5 text-[#FF5500]" />
                <p className="font-display mt-3 text-lg font-bold text-white">
                  Do-It-Yourself Execution Guide
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  A step-by-step PDF guide you can run on your own, or credit
                  100% of {priceNGN} toward working with me.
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
