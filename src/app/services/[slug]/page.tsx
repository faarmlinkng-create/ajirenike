import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SERVICES } from "@/lib/content";
import { SERVICE_SLUGS, type ServiceSlug } from "@/lib/config";
import { HandwrittenNote } from "@/components/HandwrittenNote";
import { MagneticButton } from "@/components/MagneticButton";
import {
  BeforeAfterCostCards,
  SalesImpactChart,
  SalesReviewsStrip,
} from "@/components/SalesImpactVisual";

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES[slug as ServiceSlug];
  if (!service) return { title: "Service Not Found | Ajirenike" };
  return {
    title: `${service.title} | Ajirenike`,
    description: service.tagline,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES[slug as ServiceSlug];
  if (!service) notFound();

  const otherServices = SERVICE_SLUGS.filter((s) => s !== service.slug).map(
    (s) => SERVICES[s]
  );

  const pains = [
    "Good product, but sales still feel unpredictable from week to week.",
    "Spending money on ads or content that brings random 'how much?' DMs instead of ready buyers.",
    "Losing hot buyers at night or during busy days because everything depends on you replying manually.",
  ];

  const gains = service.pillars.map((p) => `${p.title}: ${p.deliverables[0]}.`);

  return (
    <div className="overflow-x-clip">
      {/* 1. PUNCHY ABOVE-THE-FOLD SALES HERO */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-14 pt-28 text-white sm:pb-20 sm:pt-36">
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/60" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/65 transition-colors hover:text-[#FF5500]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-[#FF5500]">
            {service.eyebrow}
          </p>

          <h1 className="font-display mt-2 max-w-4xl text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl">
            {service.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-xl">
            {service.tagline}
          </p>

          <HandwrittenNote className="mt-3" rotate={-1}>
            {service.handwrittenAside}
          </HandwrittenNote>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              href={`/book?service=${service.slug}`}
              variant="primary"
            >
              Apply for {service.shortTitle}
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
            <MagneticButton href="#proof" variant="outline-light">
              See Real Results
            </MagneticButton>
          </div>

          {/* 3 Bold Metric Proof Tiles */}
          <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/12 pt-7 sm:gap-6">
            {service.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 sm:p-5"
              >
                <p className="font-display text-2xl font-bold text-[#FF5500] sm:text-4xl">
                  {m.stat}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-white/75 sm:text-xs">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. THE REAL PROBLEM & COST OF STAYING STUCK (VISUAL, NOT A WALL OF TEXT) */}
      <section className="bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              BE HONEST WITH YOURSELF
            </p>
            <h2 className="font-display mt-2.5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
              {service.heroStory[0]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3A3A3A] sm:text-lg">
              {service.heroStory[1]}
            </p>
          </div>

          <div className="mt-8">
            <BeforeAfterCostCards pains={pains} gains={gains} />
          </div>

          {/* Animated Visual Impact Chart */}
          <div className="mt-8">
            <SalesImpactChart
              title={`What changes when ${service.shortTitle} goes live`}
            />
          </div>

          {/* Mid-Page Call to Action */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#FF5500] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-xl font-bold sm:text-2xl">
                Ready to stop guessing and build this properly?
              </p>
              <p className="mt-1 text-xs text-white/90 sm:text-sm">
                I only work with 5 brands every month so I can stay hands-on
                with your results.
              </p>
            </div>
            <Link
              href={`/book?service=${service.slug}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#0A0A0A] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#0A0A0A]"
            >
              Work With Me
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. SCANNABLE VISUAL BREAKDOWN OF WHAT I BUILD FOR YOU */}
      <section id="how-it-works" className="bg-[#0A0A0A] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              WHAT YOU ACTUALLY GET
            </p>
            <h2 className="font-display mt-2.5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
              {service.visionTitle}
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {service.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#111111] p-6"
              >
                <div>
                  <span className="inline-flex rounded-lg bg-[#FF5500] px-2.5 py-1 text-xs font-bold text-white">
                    PART {pillar.number}
                  </span>
                  <h3 className="font-display mt-4 text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {pillar.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/80"
                    >
                      ✓ {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REAL CLIENT PROOF & REVIEWS */}
      <section id="proof" className="bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
                {service.proofHighlight.label}
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
                {service.proofHighlight.stat}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#444444] sm:text-base">
                {service.proofHighlight.story}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <SalesReviewsStrip variant="service" />
          </div>

          {/* Who It Is Built For + Risk-Free Clarity */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 sm:p-8 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                WHO THIS IS BUILT FOR
              </p>
              <ul className="mt-4 space-y-3">
                {service.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#222222] sm:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5500]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#0A0A0A] p-6 text-white sm:p-8 lg:col-span-5">
              <div>
                <ShieldCheck className="h-7 w-7 text-[#FF5500]" />
                <h3 className="font-display mt-3 text-2xl font-bold">
                  Start With Full Clarity.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  We begin with a 1-on-1 90-Day Growth Strategy Session. Even if
                  we do not move into a monthly retainer, you walk away with
                  your custom 90-Day Growth Map PDF and DIY Execution Guide.
                </p>
              </div>
              <div className="mt-6">
                <MagneticButton
                  href={`/book?service=${service.slug}`}
                  variant="primary"
                  className="w-full"
                >
                  Apply to Work With Me
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Explore Other Services */}
          <div className="mt-12 border-t border-[#0A0A0A]/10 pt-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
              OTHER WAYS I CAN HELP YOUR BRAND
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="rounded-xl border border-[#0A0A0A]/12 bg-white px-4 py-2.5 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
                >
                  {other.shortTitle} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
