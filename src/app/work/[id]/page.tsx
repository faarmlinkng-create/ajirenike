import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { CASE_STUDIES } from "@/lib/content";
import { HandwrittenNote } from "@/components/HandwrittenNote";
import { MagneticButton } from "@/components/MagneticButton";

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
  if (!study) return { title: "Case Study Not Found | Ajirenike" };
  return {
    title: `${study.brand} | Ajirenike`,
    description: study.headline,
  };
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
    2
  );

  return (
    <div className="overflow-x-clip">
      {/* Photographic Hero */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-14 pt-24 text-white sm:pb-20 sm:pt-32">
        <img
          src={study.image}
          alt={study.brand}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]/55" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/75 transition-colors hover:text-[#FF5500]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Work &amp; Results
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="whitespace-nowrap rounded-lg bg-[#FF5500] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
              {study.metric}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
              {study.category}
            </span>
          </div>

          <h1 className="font-display mt-4 text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl">
            {study.brand}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/85 sm:text-xl">
            {study.headline}
          </p>

          <HandwrittenNote className="mt-3" rotate={-1}>
            {study.accentNote}
          </HandwrittenNote>
        </div>
      </section>

      {/* Key Results Strip */}
      <section className="border-y border-white/10 bg-[#111111] py-7 text-white">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-4 px-6 sm:px-8">
          {study.fullStory.results.map((item) => (
            <div key={item.label}>
              <p className="font-display text-2xl font-bold text-[#FF5500] sm:text-4xl">
                {item.stat}
              </p>
              <p className="mt-1 text-xs text-white/75 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Storytelling Section */}
      <section className="bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
        <div className="mx-auto max-w-4xl space-y-10 px-6 sm:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5500]">
              THE STORY
            </p>
            <h2 className="font-display mt-2.5 text-2xl font-bold tracking-[-0.02em] text-[#0A0A0A] sm:text-4xl">
              {study.fullStory.contextTitle}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-[1.8] text-[#2E2E2E] sm:text-lg">
              {study.fullStory.contextParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5500]">
              WHAT I BUILT
            </p>
            <h2 className="font-display mt-2.5 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              {study.fullStory.solutionTitle}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-[1.8] text-[#333333] sm:text-lg">
              {study.fullStory.solutionParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-6 grid gap-3 border-t border-[#0A0A0A]/10 pt-6 sm:grid-cols-3">
              {study.whatWeBuilt.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl bg-[#F8F7F4] p-3.5 text-xs font-medium leading-relaxed text-[#262626]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Step by Step */}
      <section className="bg-[#0A0A0A] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
            HOW IT WORKED
          </p>
          <h2 className="font-display mt-2.5 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            Step-by-step breakdown behind {study.brand}.
          </h2>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {study.fullStory.architectureSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/12 bg-[#121212] p-6"
              >
                <span className="font-display text-2xl font-bold text-[#FF5500]">
                  {item.step}
                </span>
                <h3 className="font-display mt-3 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/15 bg-white/[0.04] p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Want me to build something like this for your brand?
              </h3>
              <p className="mt-2 text-sm text-white/70 sm:text-base">
                Apply for a 1-on-1 90-Day Strategy Session with me. 100%
                credited if we work together.
              </p>
            </div>
            <MagneticButton href="/book" variant="primary">
              Work With Me
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
          </div>

          {/* Other Projects */}
          <div className="mt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
              READ MORE CASE STUDIES
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {otherStudies.map((other) => (
                <Link
                  key={other.id}
                  href={`/work/${other.id}`}
                  className="group flex items-center justify-between rounded-xl border border-white/12 bg-[#121212] p-5 transition-colors hover:border-[#FF5500]"
                >
                  <div>
                    <p className="font-display text-lg font-bold text-white group-hover:text-[#FF5500]">
                      {other.brand}
                    </p>
                    <p className="mt-1 text-xs text-white/60">{other.metric}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-[#FF5500]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
