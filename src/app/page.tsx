import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, formatCurrency } from "@/lib/config";
import { SERVICES } from "@/lib/content";
import { MagneticButton } from "@/components/MagneticButton";
import {
  HandwrittenNote,
  HandwrittenUnderline,
} from "@/components/HandwrittenNote";
import { ScrollytellingSystem } from "@/components/ScrollytellingSystem";
import { InteractiveProofSection } from "@/components/InteractiveProofSection";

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
          SECTION 1: FULL-BLEED CINEMATIC PHOTOGRAPHIC HERO
         ========================================================= */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-[#0A0A0A] pb-14 pt-28 sm:items-center sm:pb-20 sm:pt-32">
        {/* Full-bleed Architectural Photography Background */}
        <img
          src="/images/hero-city.jpg"
          alt="Modern city skyline representing scalable business systems"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        {/* Cinematic Dark + Warm Orange Depth Gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[#FF5500]/20 blur-[140px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            {/* Main Left Hero Content */}
            <div className="lg:col-span-8">
              <div className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
                <span className="h-2 w-2 rounded-full bg-[#FF5500]" />
                Marketing Strategy &amp; Growth Systems
              </div>

              <h1 className="font-display mt-6 text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.25rem]">
                Your product is good. Now let us build the{" "}
                <HandwrittenUnderline className="text-white">
                  system
                </HandwrittenUnderline>{" "}
                that scales it.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                I partner with ambitious brands to connect their content, paid
                ads, automated chatbots, websites, and CRM into one clear engine
                that brings in buyers and keeps them coming back.
              </p>

              <div className="mt-4">
                <HandwrittenNote rotate={-1}>
                  Built from real operator experience, not slides.
                </HandwrittenNote>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <MagneticButton href="/book" variant="primary">
                  Book Growth Audit
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </MagneticButton>
                <MagneticButton href="#growth-system" variant="outline-light">
                  See How It Works
                  <ArrowDown className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            {/* Right Floating Glass Proof Stack */}
            <div className="grid grid-cols-3 gap-3 lg:col-span-4 lg:grid-cols-1 lg:gap-4">
              <div className="glass-dark rounded-2xl p-4 sm:p-5">
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  ₦2B<span className="text-[#FF5500]">+</span>
                </p>
                <p className="mt-1 text-[11px] leading-snug text-white/65 sm:text-xs">
                  Client revenue driven across real industries
                </p>
              </div>
              <div className="glass-dark rounded-2xl p-4 sm:p-5">
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  70k<span className="text-[#FF5500]">+</span>
                </p>
                <p className="mt-1 text-[11px] leading-snug text-white/65 sm:text-xs">
                  Customers acquired through ads and stories
                </p>
              </div>
              <div className="glass-dark rounded-2xl p-4 sm:p-5">
                <p className="font-display text-lg font-bold text-white sm:text-2xl">
                  Locari <span className="text-[#FF5500]">.</span> Chatty{" "}
                  <span className="text-[#FF5500]">.</span> Sarah
                </p>
                <p className="mt-1 text-[11px] leading-snug text-white/65 sm:text-xs">
                  Platforms and conversion systems built firsthand
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: VISUAL EDITORIAL STORY SPLIT (WARM PAPER WHITE)
         ========================================================= */}
      <section className="relative bg-[#F8F7F4] py-20 text-[#0A0A0A] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Real Editorial Photograph */}
            <div className="relative lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#141414] shadow-2xl">
                <img
                  src="/images/story-studio.jpg"
                  alt="Strategy session mapping out a brand growth system"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 p-4 backdrop-blur-md">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF5500]">
                    THE PHILOSOPHY
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-snug text-[#0A0A0A]">
                    Trust me, the best products sometimes do not win. Most of
                    the time, it is the business with the clearest system that
                    actually wins.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Spoken Storytelling Copy */}
            <div className="lg:col-span-7 lg:pl-6">
              <HandwrittenNote rotate={-1}>
                Let me tell you how real growth actually feels...
              </HandwrittenNote>

              <h2 className="font-display mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
                Imagine every post, every ad, and every message working together
                for you.
              </h2>

              <div className="mt-7 space-y-5 text-base leading-[1.8] text-[#2E2E2E] sm:text-lg">
                <p>
                  When you pour your heart into building a business, you want to
                  see the work pay off every single month without wondering
                  where the next wave of customers is coming from.
                </p>
                <p>
                  And this is what I noticed while helping brands across
                  different industries drive over 2 billion naira in revenue.
                  Once you connect how people discover you, how quickly they get
                  helped when they show interest, and how you stay in touch with
                  them afterward, everything becomes calmer and far more
                  predictable.
                </p>
                <p>
                  Instead of chasing every lead manually from morning to night,
                  your content brings the right people in, your chatbot and
                  website guide them cleanly, and your CRM follows up naturally
                  until they are ready to pay.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton href="/about" variant="dark">
                  Read My Story
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <Link
                  href="#growth-system"
                  className="text-sm font-semibold text-[#0A0A0A] underline decoration-[#FF5500] decoration-2 underline-offset-4 hover:text-[#FF5500]"
                >
                  Walk through the 3 stages ↓
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: PHOTOGRAPHIC 3-STAGE SCROLLYTELLING SHOWCASE
         ========================================================= */}
      <ScrollytellingSystem />

      {/* =========================================================
          SECTION 4: 4-COLUMN PHOTOGRAPHIC SERVICES SHOWCASE
         ========================================================= */}
      <section className="relative bg-[#F8F7F4] py-20 text-[#0A0A0A] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
                SERVICES &amp; PRODUCTS
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
                Four ways we help your brand grow.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#525252] sm:text-base">
              Tap into any offer below to read the full story, see real examples
              like Locari and The City, and explore what we build together.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_CARDS.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[#0A0A0A] p-6 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1.5"
              >
                {/* Background Photo with Smooth Hover Zoom */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-black/25 transition-opacity duration-300 group-hover:via-[#0A0A0A]/65" />

                {/* Top Row */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="glass-dark rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider text-white/90">
                    0{index + 1}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors group-hover:bg-[#FF5500]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                    {service.eyebrow}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-bold leading-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-white/75">
                    {service.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5: PHOTOGRAPHIC CASE STUDIES & OPERATOR PROOF
         ========================================================= */}
      <InteractiveProofSection />

      {/* =========================================================
          SECTION 6: FULL-BLEED PHOTOGRAPHIC PAID GROWTH AUDIT CTA
         ========================================================= */}
      <section className="relative overflow-hidden bg-[#0A0A0A] py-24 text-white sm:py-32">
        <img
          src="/images/cta-banner.jpg"
          alt="Modern creative studio workspace"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]/80" />

        <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
          <div className="glass-dark rounded-[2rem] p-8 sm:p-12 lg:p-16">
            <HandwrittenNote rotate={-1}>
              Here is how we start working together...
            </HandwrittenNote>

            <h2 className="font-display mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              Book your 60-Minute Paid Growth Audit.
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
              Rather than rushing through a quick chat, we sit down for a full
              60-minute working session dedicated to your brand. We map out your
              Acquisition, Conversion, and Retention plan together so you walk
              away with real clarity you can act on immediately.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <p className="font-display text-xl font-bold text-[#FF5500]">
                  01. Quick Application
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Share your goals and monthly marketing budget (minimum ₦500k
                  per month to qualify).
                </p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <p className="font-display text-xl font-bold text-[#FF5500]">
                  02. Lock Your Session
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Qualified brands unlock the calendar for{" "}
                  <strong className="text-white">
                    {priceNGN} ({priceUSD})
                  </strong>{" "}
                  via Paystack or Stripe.
                </p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <p className="font-display text-xl font-bold text-[#FF5500]">
                  03. 100% Credited
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Work with us within {SITE_CONFIG.auditPricing.creditWindowDays}{" "}
                  days and 100% of your audit fee goes straight toward your
                  project.
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-8 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 text-sm text-white/80">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#FF5500]" />
                <span>
                  Pay in Naira (Paystack) or USD (Stripe). Calendar unlocks
                  right after payment.
                </span>
              </div>
              <MagneticButton href="/book" variant="primary">
                Apply for Growth Audit
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
