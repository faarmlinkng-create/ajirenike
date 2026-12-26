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
import { GrowthChartsSection } from "@/components/GrowthChartsSection";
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
          SECTION 1: FULL-BLEED CINEMATIC HERO (MOBILE-APP POLISHED)
         ========================================================= */}
      <section className="relative flex min-h-[90vh] items-end overflow-hidden bg-[#0A0A0A] pb-14 pt-28 sm:items-center sm:pb-24 sm:pt-36">
        <img
          src="/images/hero-city.jpg"
          alt="Modern city skyline representing scalable business systems"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40"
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
            {/* Left Main Hero */}
            <div className="lg:col-span-8">
              <div className="glass-dark inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85 sm:px-4 sm:text-xs sm:tracking-[0.2em]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF5500]" />
                Marketing Strategy &amp; Growth Systems
              </div>

              <h1 className="font-display mt-6 text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.25rem]">
                Your product is good. Now let us build the{" "}
                <HandwrittenUnderline className="text-white">
                  system
                </HandwrittenUnderline>{" "}
                that scales it.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.75] text-white/80 sm:text-lg">
                I partner with ambitious brands to connect content, paid ads,
                AI-powered WhatsApp conversion, websites, and CRM into one clear
                engine.
              </p>

              <div className="mt-4">
                <HandwrittenNote rotate={-1}>
                  Built from real operator experience, not slides.
                </HandwrittenNote>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton href="/book" variant="primary">
                  Book Growth Audit
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </MagneticButton>
                <MagneticButton href="#growth-system" variant="outline-light">
                  See How It Works
                  <ArrowDown className="h-4 w-4 shrink-0" />
                </MagneticButton>
              </div>
            </div>

            {/* Right Mobile-Friendly Bento Proof Cards */}
            <div className="grid grid-cols-2 gap-3.5 lg:col-span-4 lg:grid-cols-1 lg:gap-4">
              <div className="glass-dark rounded-2xl p-5">
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  ₦2B<span className="text-[#FF5500]">+</span>
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                  Client revenue driven across real industries
                </p>
              </div>

              <div className="glass-dark rounded-2xl p-5">
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  70k<span className="text-[#FF5500]">+</span>
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                  Customers acquired through ads and stories
                </p>
              </div>

              <div className="glass-dark col-span-2 rounded-2xl p-5 lg:col-span-1">
                <p className="font-display text-xl font-bold text-white sm:text-2xl">
                  Locari <span className="text-[#FF5500]">.</span> Chatty{" "}
                  <span className="text-[#FF5500]">.</span> Sarah
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                  Platforms and AI WhatsApp conversion systems built firsthand
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: VISUAL EDITORIAL STORY SPLIT (AIRY PACING)
         ========================================================= */}
      <section className="relative bg-[#F8F7F4] py-20 text-[#0A0A0A] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Editorial Photograph + Spaced Philosophy Card */}
            <div className="relative lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#141414] shadow-2xl">
                <img
                  src="/images/story-studio.jpg"
                  alt="Strategy session mapping out a brand growth system"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-5 shadow-lg backdrop-blur-md">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5500]">
                    THE PHILOSOPHY
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-[#0A0A0A]">
                    Trust me, the best products sometimes do not win.
                  </p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#333333]">
                    Most of the time, it is the business with the clearest
                    system that actually wins.
                  </p>
                </div>
              </div>
            </div>

            {/* Spoken Storytelling Copy (Short, Clean, Well-Spaced Paragraphs) */}
            <div className="lg:col-span-7 lg:pl-8">
              <HandwrittenNote rotate={-1}>
                Let me tell you how real growth actually feels...
              </HandwrittenNote>

              <h2 className="font-display mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
                Imagine every post, every ad, and every message working together
                for you.
              </h2>

              <div className="mt-7 space-y-6 text-base leading-[1.8] text-[#2E2E2E] sm:text-lg">
                <p>
                  When you pour your heart into building a business, you want
                  your growth to feel calm and predictable every single month.
                </p>
                <p>
                  That is one of the biggest things I noticed while helping
                  brands across different industries drive over 2 billion naira
                  in revenue.
                </p>
                <p>
                  Once you connect how people discover you, how fast they get
                  helped when they message you, and how you follow up afterward,
                  sales stop feeling random.
                </p>
                <p>
                  Your content brings the right buyers in. Your AI WhatsApp
                  assistant and website guide them cleanly. Your CRM follows up
                  until they are ready to pay.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <MagneticButton href="/about" variant="dark">
                  Read My Story
                  <ArrowRight className="h-4 w-4 shrink-0" />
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
          SECTION 4: MARKETING STRATEGY CHARTS & TELEMETRY
         ========================================================= */}
      <GrowthChartsSection />

      {/* =========================================================
          SECTION 5: MOBILE-APP SWIPEABLE / 4-COL SERVICES SHOWCASE
         ========================================================= */}
      <section className="relative bg-[#F8F7F4] py-20 text-[#0A0A0A] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
                SERVICES &amp; PRODUCTS
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
                Four ways we help your brand grow.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#525252] sm:text-base">
              Tap into any offer to read the full story, see real examples like
              Locari, Chatty, and Sarah, and explore what we build together.
            </p>
          </div>

          {/* Mobile Swipe Hint */}
          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#FF5500] lg:hidden">
            Swipe across cards →
          </p>

          {/* Horizontal App Deck on Mobile, 4-Col Grid on Desktop */}
          <div className="-mx-6 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 no-scrollbar lg:mx-0 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
            {SERVICE_CARDS.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative flex min-h-[380px] w-[82vw] max-w-[320px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[#0A0A0A] p-6 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1.5 lg:min-h-[410px] lg:w-auto lg:max-w-none"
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
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/75">
                    {service.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 6: PHOTOGRAPHIC CASE STUDIES & OPERATOR PROOF
         ========================================================= */}
      <InteractiveProofSection />

      {/* =========================================================
          SECTION 7: FULL-BLEED PHOTOGRAPHIC PAID GROWTH AUDIT CTA
         ========================================================= */}
      <section className="relative overflow-hidden bg-[#0A0A0A] py-20 text-white sm:py-32">
        <img
          src="/images/cta-banner.jpg"
          alt="Modern creative studio workspace"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]/80" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
          <div className="glass-dark rounded-[2rem] p-7 sm:p-12 lg:p-16">
            <HandwrittenNote rotate={-1}>
              Here is how we start working together...
            </HandwrittenNote>

            <h2 className="font-display mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
              Book your 60-Minute Paid Growth Audit.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-[1.8] text-white/80 sm:text-lg">
              Rather than rushing through a quick chat, we sit down for a full
              60-minute working session dedicated to your brand. You walk away
              with a clear Acquisition, Conversion, and Retention plan you can
              act on immediately.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <p className="font-display text-lg font-bold text-[#FF5500]">
                  01. Quick Application
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Share your goals and monthly marketing budget. Minimum ₦500k
                  per month to qualify.
                </p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <p className="font-display text-lg font-bold text-[#FF5500]">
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
                <p className="font-display text-lg font-bold text-[#FF5500]">
                  03. 100% Credited
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Work with us within {SITE_CONFIG.auditPricing.creditWindowDays}{" "}
                  days and 100% of your fee goes straight toward your project.
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-8 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3 text-sm leading-relaxed text-white/80">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5500]" />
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
