import { notFound } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { CASE_STUDIES, SERVICES } from "@/lib/content";
import { SERVICE_SALES_STORIES } from "@/lib/service-stories";
import { SERVICE_SLUGS, type ServiceSlug } from "@/lib/config";
import { MagneticButton } from "@/components/MagneticButton";
import { SalesDoodleExplainer } from "@/components/SalesDoodleExplainer";
import {
  SalesImpactChart,
  SalesReviewsStrip,
} from "@/components/SalesImpactVisual";
import { OfferFaqAccordion } from "@/components/OfferFaqAccordion";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
} from "@/lib/seo";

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
  return buildMetadata({
    title: `${service.title} in Nigeria | Ajirenike`,
    description: `${service.tagline} ${service.summary}`.slice(0, 300),
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES[slug as ServiceSlug];
  const story = SERVICE_SALES_STORIES[slug as ServiceSlug];
  if (!service || !story) notFound();

  const otherServices = SERVICE_SLUGS.filter((s) => s !== service.slug).map(
    (s) => SERVICES[s]
  );

  const featuredBrands = CASE_STUDIES.slice(0, 3);

  const ninetyDayBreakdown = [
    {
      period: "MONTH 01 · DAYS 1 TO 30",
      title: "Fix the Foundation, Offer & Conversion Engine",
      story:
        "Before pouring fuel on ads, we plug every leak. I study your buyers, sharpen your two core offers, clean up your tracking pixels, and build your conversion destination (website or AI WhatsApp flow) so incoming attention actually turns into paid orders.",
      milestones: [
        "1-on-1 90-Day Growth Strategy & Offer Audit complete",
        "2 irresistible offers & buyer messaging live",
        "Tracking, conversion flow & follow-up foundation tested",
      ],
    },
    {
      period: "MONTH 02 · DAYS 31 TO 60",
      title: "Launch Story-Led Acquisition & Fresh Creatives",
      story:
        "With your conversion engine ready, we turn on steady buyer flow. Your storytelling content, high-converting ad creatives, and structured Meta/Google/TikTok campaigns go live—bringing warm, ready-to-buy leads straight into your pipeline every week.",
      milestones: [
        "Cold acquisition + warm retargeting campaigns live",
        "Scroll-stopping video hooks & static creatives in market",
        "Real cost-per-buyer data tracked weekly",
      ],
    },
    {
      period: "MONTH 03 · DAYS 61 TO 90",
      title: "Scale Winners & Compound Repeat Revenue",
      story:
        "Now the numbers speak clearly. We cut anything underperforming, safely scale your winning ad angles, and let your automated CRM and WhatsApp retention loops bring past buyers back again and again so revenue compounds calmly.",
      milestones: [
        "Winning ad sets & offers scaled steadily",
        "Automated repeat-buyer & reactivation loops running 24/7",
        "Predictable monthly revenue system you can rely on",
      ],
    },
  ];

  return (
    <div className="overflow-x-clip">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${absoluteUrl(`/services/${service.slug}`)}#service`,
            name: service.title,
            serviceType: service.shortTitle,
            description: `${service.tagline} ${service.summary}`,
            url: absoluteUrl(`/services/${service.slug}`),
            image: absoluteUrl(service.image),
            provider: { "@id": `${SITE_URL}/#business` },
            areaServed: { "@type": "Country", name: "Nigeria" },
          },
          faqSchema(story.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: service.shortTitle, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      {/* 1. THE PROMISE HERO */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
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

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            {service.eyebrow}
          </p>

          <h1 className="font-display mt-2 max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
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
            <a
              href="#what-you-get"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/[0.05] px-5 py-3 text-sm font-bold text-white transition-colors hover:border-[#FF5500]"
            >
              See What You Get
            </a>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/12 pt-5 sm:gap-6">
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

      {/* 2. THE DETAILED STORY & PAIN MIRROR + 3. ROOT CAUSE + 4. COST OF WAITING */}
      <section className="bg-[#F8F7F4] py-12 text-[#0A0A0A] sm:py-16">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          {/* Unique Opening Story */}
          <h2 className="font-display text-2xl font-bold leading-snug text-[#0A0A0A] sm:text-4xl">
            {story.openingHeadline}
          </h2>

          <div className="mt-5 space-y-4 text-[15px] leading-[1.85] text-[#2A2A2A] sm:text-base">
            {story.openingParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Relatable Everyday Questions */}
          <div className="mt-8 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
              IF THIS SOUNDS FAMILIAR, KEEP READING
            </p>
            {story.painQuestions.map((q) => (
              <div
                key={q}
                className="flex items-start gap-3 rounded-xl border border-[#0A0A0A]/10 bg-white p-4 text-sm leading-relaxed text-[#222222]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                <span>{q}</span>
              </div>
            ))}
          </div>

          {/* 3. Root Cause */}
          <div className="mt-10 border-t border-[#0A0A0A]/10 pt-8">
            <h2 className="font-display text-2xl font-bold leading-snug text-[#0A0A0A] sm:text-3xl">
              {story.rootCauseHeadline}
            </h2>
            <div className="mt-4 space-y-4 text-[15px] leading-[1.85] text-[#2A2A2A] sm:text-base">
              {story.rootCauseParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* 4. Cost of Waiting */}
          <div className="mt-8 rounded-2xl border border-red-200 bg-white p-6">
            <h3 className="font-display text-lg font-bold text-[#0A0A0A] sm:text-xl">
              {story.costOfWaitingHeadline}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {story.costOfWaitingItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3A3A3A]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. THE SOLUTION REVEAL + HAND-DRAWN DOODLE */}
          <div className="mt-10">
            <SalesDoodleExplainer
              leftTop={story.doodle.leftTop}
              leftBottom={story.doodle.leftBottom}
              arrowLabel={story.doodle.arrowLabel}
              rightTop={story.doodle.rightTop}
              rightBottom={story.doodle.rightBottom}
              caption={story.doodle.caption}
            />
          </div>
        </div>
      </section>

      {/* 6. EXACTLY WHAT I BUILD FOR YOU + 7. TANGIBLE OUTCOMES */}
      <section
        id="what-you-get"
        className="bg-[#0A0A0A] py-12 text-white sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            EXACTLY WHAT YOU GET
          </p>
          <h2 className="font-display mt-2 max-w-3xl text-2xl font-bold leading-snug text-white sm:text-4xl">
            {story.deliverablesLeadIn}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            {story.deliverablesIntro}
          </p>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {service.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#111111] p-6"
              >
                <div>
                  <span className="inline-flex rounded-lg bg-[#FF5500] px-2.5 py-1 text-xs font-bold text-white">
                    {pillar.number}
                  </span>
                  <h3 className="font-display mt-3.5 text-lg font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {pillar.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {pillar.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-2 text-xs text-white/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5500]" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 7. What Your Business Looks Like 60-90 Days From Now */}
          <div className="mt-10 rounded-2xl border border-[#FF5500]/35 bg-[#141110] p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-white sm:text-3xl">
              {story.outcomesHeadline}
            </h3>
            <p className="mt-2 text-sm text-white/75 sm:text-base">
              {story.outcomesLeadIn}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {story.outcomesList.map((outcome) => (
                <div
                  key={outcome}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/90"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Clean Before vs After Numbers Comparison */}
          <div className="mt-8">
            <SalesImpactChart
              title={`What actually changes in your numbers with ${service.shortTitle}`}
            />
          </div>

          {/* Mid-Page CTA */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#FF5500] p-6 text-white sm:flex-row sm:items-center sm:p-7">
            <div>
              <p className="font-display text-xl font-bold">
                Want me to build this directly for your business?
              </p>
              <p className="mt-1 text-xs text-white/90 sm:text-sm">
                I only work with 5 brands every month so I can stay close to
                your results.
              </p>
            </div>
            <Link
              href={`/book?service=${service.slug}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#0A0A0A] px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-[#0A0A0A]"
            >
              Work With Me
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. REAL PROOF & REVIEWS + 9. HOW TO GET STARTED + 10. WHO IT IS FOR + 11. FAQ + 12. FINAL CTA */}
      <section className="bg-[#F8F7F4] py-12 text-[#0A0A0A] sm:py-16">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          {/* 8. Proof, Uncompressed Brand Stories & Reviews */}
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            {service.proofHighlight.label}
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-4xl">
            {service.proofHighlight.stat}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#444444] sm:text-base">
            {service.proofHighlight.story}
          </p>

          {/* Uncompressed Featured Brand Story Cards */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {featuredBrands.map((b) => (
              <Link
                key={b.id}
                href={`/work/${b.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#0A0A0A]/12 bg-white shadow-sm transition-all hover:border-[#FF5500] hover:shadow-lg"
              >
                <div className="relative h-40 overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={b.image}
                    alt={b.brand}
                    className="h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-[#FF5500] px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                    {b.metric}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
                      {b.category}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-bold text-[#0A0A0A] group-hover:text-[#FF5500]">
                      {b.brand}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A4A4A]">
                      {b.headline}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-bold text-[#FF5500]">
                    Read full brand story →
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-7">
            <SalesReviewsStrip variant="service" />
          </div>

          {/* 90-Day Program Breakdown (Month 1, Month 2, Month 3 Story) */}
          <div className="mt-12 border-t border-[#0A0A0A]/10 pt-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              THE 90-DAY PROGRAM BREAKDOWN
            </p>
            <h2 className="font-display mt-2 max-w-2xl text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Exactly how we build and scale this together over 90 days.
            </h2>

            <div className="mt-6 space-y-4">
              {ninetyDayBreakdown.map((phase) => (
                <div
                  key={phase.period}
                  className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 shadow-sm sm:p-7"
                >
                  <span className="inline-block rounded-lg bg-[#FF5500]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5500]">
                    {phase.period}
                  </span>
                  <h3 className="font-display mt-2.5 text-xl font-bold text-[#0A0A0A]">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3A3A3A] sm:text-base">
                    {phase.story}
                  </p>
                  <div className="mt-4 grid gap-2 border-t border-[#0A0A0A]/8 pt-4 sm:grid-cols-3">
                    {phase.milestones.map((ms) => (
                      <div
                        key={ms}
                        className="flex items-start gap-2 text-xs font-medium text-[#222222]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5500]" />
                        <span>{ms}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 9. How to Get Started (Onboarding Roadmap) */}
          <div className="mt-12 border-t border-[#0A0A0A]/10 pt-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              HOW TO GET STARTED
            </p>
            <h2 className="font-display mt-2 max-w-2xl text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              {story.howToStartLeadIn}
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {story.howToStartSteps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-5 shadow-sm"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0A0A] text-xs font-bold text-[#FF5500]">
                    {s.step}
                  </span>
                  <h3 className="font-display mt-3 text-base font-bold text-[#0A0A0A]">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A4A4A]">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 10. Who This Is For / Who Should Wait */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[#FF5500]/35 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                THIS IS MADE FOR YOU IF
              </p>
              <ul className="mt-4 space-y-2.5">
                {service.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#222222]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
                HOLD OFF FOR NOW IF
              </p>
              <ul className="mt-4 space-y-2.5">
                {story.notForList.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#555555]"
                  >
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#999999]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 11. Offer-Specific FAQ */}
          <div className="mt-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              QUESTIONS ABOUT {service.shortTitle.toUpperCase()}
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Quick answers before you apply.
            </h2>
            <div className="mt-5">
              <OfferFaqAccordion faqs={story.faqs} />
            </div>
          </div>

          {/* 12. Clarity Promise + Final Call to Action */}
          <div className="mt-10 rounded-2xl bg-[#0A0A0A] p-7 text-white sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 text-[#FF5500]">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em]">
                    START WITH COMPLETE CLARITY
                  </span>
                </div>
                <h2 className="font-display mt-2.5 text-2xl font-bold text-white sm:text-3xl">
                  Ready to build {service.shortTitle} for your brand?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  We always start with a 1-on-1 90-Day Growth Strategy Session.
                  Even if you decide to run the plan on your own afterward, you
                  still keep your full Custom 90-Day Growth Map PDF and
                  Do-It-Yourself Execution Guide.
                </p>
              </div>

              <MagneticButton
                href={`/book?service=${service.slug}`}
                variant="primary"
              >
                Work With Me
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </div>

          {/* Explore Other Services */}
          <div className="mt-10 border-t border-[#0A0A0A]/10 pt-8 pb-14 md:pb-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
              OTHER SERVICES
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="rounded-xl border border-[#0A0A0A]/12 bg-white px-4 py-2 text-xs font-bold text-[#0A0A0A] hover:border-[#FF5500] hover:text-[#FF5500]"
                >
                  {other.shortTitle} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StickyMobileCta
        label={service.shortTitle}
        sublabel="Only 5 brands accepted / month"
        ctaText="Work With Me"
        href={`/book?service=${service.slug}`}
      />
    </div>
  );
}
