import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  ShieldCheck,
  Video,
} from "lucide-react";
import { SERVICES } from "@/lib/content";
import { MagneticButton } from "@/components/MagneticButton";
import { HandwrittenNote } from "@/components/HandwrittenNote";
import { HeroSection } from "@/components/HeroSection";
import { ProofStatsScroller } from "@/components/ProofStatsScroller";
import { BrandLogoStrip } from "@/components/BrandLogoStrip";
import { EightFigureSystemSection } from "@/components/EightFigureSystemSection";
import { GrowthChartsSection } from "@/components/GrowthChartsSection";
import { ClientReviewsSection } from "@/components/ClientReviewsSection";
import { ProofReceiptsSection } from "@/components/ProofReceiptsSection";
import { InstagramReelsSection } from "@/components/InstagramReelsSection";
import { FitFilterSection } from "@/components/FitFilterSection";
import { FaqSection } from "@/components/FaqSection";
import { LeadMagnetPopup } from "@/components/LeadMagnetPopup";
import { JsonLd } from "@/components/JsonLd";
import { HOME_FAQS } from "@/lib/home-faqs";
import { buildMetadata, faqSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Ajirenike | Marketing Strategist & Growth Systems for Founders in Nigeria",
  description:
    "Ajirenike helps founders get more customers, keep them, and grow revenue with clear offers, paid ads, AI WhatsApp sales, and websites. Over ₦2B in client revenue driven and 100,000+ customers acquired.",
  path: "/",
  image: "/images/ajirenike-portrait.jpg",
});

const SERVICE_CARDS = [
  SERVICES["growth-system"],
  SERVICES["ad-setup"],
  SERVICES["campaigns"],
  SERVICES["creatives"],
  SERVICES["whatsapp-ai"],
  SERVICES["web-and-apps"],
];

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      <JsonLd data={faqSchema(HOME_FAQS)} />
      <LeadMagnetPopup />

      {/* =========================================================
          SECTION 1: ANIMATED STORY-FIRST HERO + LIVE PROOF SCROLLER
         ========================================================= */}
      <HeroSection />
      <ProofStatsScroller />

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
          VERIFIED RESULTS SNAPSHOTS, FIT FILTER & FAQ
         ========================================================= */}
      <ProofReceiptsSection />
      <InstagramReelsSection />
      <FitFilterSection />
      <FaqSection />

      {/* =========================================================
          SECTION 8: THE 90-DAY GROWTH STRATEGY SESSION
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
            <HandwrittenNote rotate={-1}>
              Let us talk about your brand...
            </HandwrittenNote>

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
                  A clear step-by-step PDF guide you can take straight to your
                  team and run on your own right away.
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-8 sm:flex-row sm:items-center">
              <p className="text-sm leading-relaxed text-white/75">
                I only work with 5 brands every single month so I can actually
                give your business my full attention.
              </p>
              <MagneticButton href="/book" variant="primary">
                Apply to Work With Me
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
