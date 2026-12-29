import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Star } from "lucide-react";
import { CASE_STUDIES } from "@/lib/content";
import { MagneticButton } from "@/components/MagneticButton";
import { SalesDoodleExplainer } from "@/components/SalesDoodleExplainer";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
} from "@/lib/seo";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ id: study.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const study = CASE_STUDIES.find((c) => c.id === id);
  if (!study) return { title: "Brand Story | Ajirenike" };
  return buildMetadata({
    title: `${study.brand} Case Study (${study.metric}) | Ajirenike`,
    description: study.headline,
    path: `/work/${study.id}`,
    image: study.image,
    type: "article",
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const study = CASE_STUDIES.find((c) => c.id === id);
  if (!study) notFound();

  const otherStudies = CASE_STUDIES.filter((c) => c.id !== study.id).slice(
    0,
    3
  );

  return (
    <div className="overflow-x-clip">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `How we built ${study.brand} into ${study.metric}`,
            description: study.headline,
            image: absoluteUrl(study.image),
            author: { "@id": `${SITE_URL}/#person` },
            publisher: { "@id": `${SITE_URL}/#business` },
            mainEntityOfPage: absoluteUrl(`/work/${study.id}`),
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work & Results", path: "/work" },
            { name: study.brand, path: `/work/${study.id}` },
          ]),
        ]}
      />
      {/* 1. BRAND STORY HERO */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-10 pt-24 text-white sm:pb-14 sm:pt-32">
        <img
          src={study.image}
          alt={study.brand}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/60" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-[#FF5500]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Brand Stories
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="whitespace-nowrap rounded-lg bg-[#FF5500] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {study.metric}
            </span>
            <span className="text-xs font-semibold text-white/70">
              {study.category}
            </span>
          </div>

          <h1 className="font-display mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            How we built {study.brand} into {study.metric}.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {study.headline}
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/12 pt-5 sm:gap-5">
            {study.fullStory.results.map((item) => (
              <div key={item.label}>
                <p className="font-display text-xl font-bold text-[#FF5500] sm:text-3xl">
                  {item.stat}
                </p>
                <p className="mt-0.5 text-[11px] text-white/70 sm:text-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. COMPLETE STORYTELLING BREAKDOWN (PROBLEM -> WHAT I BUILT -> RESULT -> REVIEW) */}
      <section className="bg-[#F8F7F4] py-10 text-[#0A0A0A] sm:py-14">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          {/* Where They Started */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              WHERE THEY STARTED
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              {study.fullStory.contextTitle}
            </h2>
            {study.fullStory.contextParagraphs.map((para, i) => (
              <p
                key={i}
                className="text-[15px] leading-[1.8] text-[#2A2A2A] sm:text-base"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Visual Shift Doodle */}
          <div className="my-8">
            <SalesDoodleExplainer
              leftTop="Before"
              leftBottom="Scattered Growth"
              arrowLabel="The 8FS Build"
              rightTop={study.brand}
              rightBottom={study.metric}
              caption={`How ${study.brand} turned attention into measurable revenue.`}
            />
          </div>

          {/* What I Built Step by Step */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              WHAT I BUILT STEP BY STEP
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              {study.fullStory.solutionTitle}
            </h2>
            {study.fullStory.solutionParagraphs.map((para, i) => (
              <p
                key={i}
                className="text-[15px] leading-[1.8] text-[#2A2A2A] sm:text-base"
              >
                {para}
              </p>
            ))}

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {study.fullStory.architectureSteps.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-5 shadow-sm"
                >
                  <span className="text-xs font-bold text-[#FF5500]">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-1 text-base font-bold text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Client Review / Takeaway Card */}
          <div className="mt-8 rounded-2xl border border-[#FF5500]/30 bg-white p-6 shadow-sm sm:p-7">
            <div className="flex items-center gap-1 text-[#FF5500]">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="font-display mt-3 text-lg font-bold leading-relaxed text-[#0A0A0A] sm:text-xl">
              &ldquo;{study.story}&rdquo;
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#0A0A0A]/8 pt-3 text-xs text-[#555555]">
              <span className="font-bold text-[#0A0A0A]">{study.brand}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#FF5500]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified Result: {study.metric}
              </span>
            </div>
          </div>

          {/* Direct CTA */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0A0A0A] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold sm:text-2xl">
                Want a similar system built for your brand?
              </h2>
              <p className="mt-1 text-xs text-white/75 sm:text-sm">
                I only work with 5 brands every month so I can work with you
                directly.
              </p>
            </div>
            <MagneticButton href="/book" variant="primary">
              Work With Me
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
          </div>

          {/* More Brand Stories — Uncompressed Full Visual Cards */}
          <div className="mt-12 border-t border-[#0A0A0A]/10 pt-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              MORE BRANDS I HAVE WORKED WITH
            </p>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {otherStudies.map((other) => (
                <Link
                  key={other.id}
                  href={`/work/${other.id}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#0A0A0A]/12 bg-white shadow-sm transition-all hover:border-[#FF5500] hover:shadow-lg"
                >
                  <div className="relative h-36 overflow-hidden bg-[#0A0A0A]">
                    <img
                      src={other.image}
                      alt={other.brand}
                      className="h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-[#FF5500] px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                      {other.metric}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0A0A0A] group-hover:text-[#FF5500]">
                        {other.brand}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A]">
                        {other.headline}
                      </p>
                    </div>
                    <p className="mt-3 text-xs font-bold text-[#FF5500]">
                      Read full story →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
