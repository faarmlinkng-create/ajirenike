import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/content";
import { SERVICE_SLUGS, type ServiceSlug } from "@/lib/config";
import { MagneticButton } from "@/components/MagneticButton";
import { SalesDoodleExplainer } from "@/components/SalesDoodleExplainer";
import {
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

  return (
    <div className="overflow-x-clip">
      {/* 1. TIGHT, DIRECT HERO */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-10 pt-24 text-white sm:pb-14 sm:pt-32">
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/60" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/65 transition-colors hover:text-[#FF5500]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>

          <h1 className="font-display mt-4 max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            {service.title}
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {service.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <MagneticButton
              href={`/book?service=${service.slug}`}
              variant="primary"
            >
              Work With Me
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/12 pt-5 sm:gap-5">
            {service.metrics.map((m) => (
              <div key={m.label}>
                <p className="font-display text-xl font-bold text-[#FF5500] sm:text-3xl">
                  {m.stat}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-white/70 sm:text-xs">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CONVERSATIONAL STORY -> HAND-DRAWN DOODLE -> WHAT YOU GET */}
      <section className="bg-[#F8F7F4] py-10 text-[#0A0A0A] sm:py-14">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          {/* Opening Story in Ajirenike's Exact Voice */}
          <div className="space-y-4 text-[15px] leading-[1.8] text-[#2A2A2A] sm:text-lg">
            <p className="font-display text-2xl font-bold leading-snug text-[#0A0A0A] sm:text-3xl">
              Let me tell you something I noticed after helping brands drive
              over ₦2 billion in revenue.
            </p>
            <p>{service.heroStory[0]}</p>
            <p>{service.heroStory[1]}</p>
          </div>

          {/* Hand-Drawn Doodle Right Inside the Story */}
          <div className="my-8">
            <SalesDoodleExplainer
              leftTop="Guessing Daily"
              leftBottom="Slow Manual Replies"
              arrowLabel={service.shortTitle}
              rightTop="Clear Psychology"
              rightBottom="Consistent Sales"
              caption="This is the exact shift I build for your business."
            />
          </div>

          {/* Story Continues Into What They Actually Get */}
          <div className="space-y-4 text-[15px] leading-[1.8] text-[#2A2A2A] sm:text-lg">
            <p className="font-display text-xl font-bold text-[#0A0A0A] sm:text-2xl">
              And because of that, here is what I actually build for you:
            </p>
            <p>{service.heroStory[2]}</p>
          </div>

          {/* Compact, Scannable Deliverable Cards (No Walls of Text) */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {service.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-5 shadow-sm"
              >
                <span className="text-xs font-bold text-[#FF5500]">
                  {pillar.number}
                </span>
                <h3 className="font-display mt-1 text-base font-bold text-[#0A0A0A]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A4A4A]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Visual Benchmark Chart */}
          <div className="mt-8">
            <SalesImpactChart
              title={`What changes after ${service.shortTitle} is live`}
            />
          </div>

          {/* Direct Mid-Page CTA */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#FF5500] p-6 text-white sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-xl font-bold">
                Want me to build this for your brand?
              </p>
              <p className="mt-1 text-xs text-white/90 sm:text-sm">
                I only take on 5 brands every month so I can actually focus on
                your numbers.
              </p>
            </div>
            <Link
              href={`/book?service=${service.slug}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#0A0A0A] px-5 py-3 text-sm font-bold text-white hover:bg-white hover:text-[#0A0A0A]"
            >
              Work With Me
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. PROOF, REVIEWS & SIMPLE CLOSE */}
      <section className="bg-[#0A0A0A] py-10 text-white sm:py-14">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            WHO I HAVE HELPED
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-4xl">
            {service.proofHighlight.stat}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            {service.proofHighlight.story}
          </p>

          <div className="mt-6">
            <SalesReviewsStrip variant="service" />
          </div>

          {/* Who It Is For + Final CTA */}
          <div className="mt-8 grid gap-5 rounded-2xl border border-white/12 bg-[#111111] p-6 sm:grid-cols-12 sm:items-center sm:p-8">
            <div className="sm:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                THIS IS FOR YOU IF
              </p>
              <ul className="mt-3 space-y-2.5">
                {service.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-white/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-4">
              <MagneticButton
                href={`/book?service=${service.slug}`}
                variant="primary"
                className="w-full"
              >
                Work With Me
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </div>

          {/* Other Services */}
          <div className="mt-8 flex flex-wrap gap-2">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-white/80 hover:border-[#FF5500] hover:text-white"
              >
                {other.shortTitle} →
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
