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

  const otherStudies = CASE_STUDIES.filter((c) => c.id !== study.id);

  return (
    <div className="overflow-x-clip">
      {/* Photographic Hero */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-20 pt-28 text-white sm:pb-28 sm:pt-36">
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

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#FF5500] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              {study.metric}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              {study.category}
            </span>
          </div>

          <h1 className="font-display mt-5 text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl">
            {study.brand}
          </h1>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {study.headline}
          </p>

          <HandwrittenNote className="mt-4" rotate={-1}>
            {study.accentNote}
          </HandwrittenNote>
        </div>
      </section>

      {/* Key Results Strip */}
      <section className="border-y border-white/10 bg-[#111111] py-10 text-white">
        <div className="mx-auto grid max-w-5xl gap-6 px-6 sm:grid-cols-3 sm:px-8">
          {study.fullStory.results.map((item) => (
            <div key={item.label}>
              <p className="font-display text-3xl font-bold text-[#FF5500] sm:text-4xl">
                {item.stat}
              </p>
              <p className="mt-1 text-sm text-white/75">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Storytelling Section */}
      <section className="bg-[#F8F7F4] py-20 text-[#0A0A0A] sm:py-28">
        <div className="mx-auto max-w-4xl space-y-12 px-6 sm:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5500]">
              THE STORY
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.02em] text-[#0A0A0A] sm:text-4xl">
              {study.fullStory.contextTitle}
            </h2>
            <div className="mt-5 space-y-5 text-base leading-[1.85] text-[#2E2E2E] sm:text-lg">
              {study.fullStory.contextParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#0A0A0A]/10 bg-white p-7 shadow-sm sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5500]">
              WHAT WE BUILT
            </p>
            <h2 className="font-display mt-3 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              {study.fullStory.solutionTitle}
            </h2>
            <div className="mt-5 space-y-5 text-base leading-[1.85] text-[#333333] sm:text-lg">
              {study.fullStory.solutionParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 border-t border-[#0A0A0A]/10 pt-7 sm:grid-cols-3">
              {study.whatWeBuilt.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl bg-[#F8F7F4] p-4 text-xs font-medium leading-relaxed text-[#262626]"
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
      <section className="bg-[#0A0A0A] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
            HOW THE SYSTEM WORKS
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            Step-by-step architecture behind {study.brand}.
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {study.fullStory.architectureSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-white/12 bg-[#121212] p-7"
              >
                <span className="font-display text-3xl font-bold text-[#FF5500]">
                  {item.step}
                </span>
                <h3 className="font-display mt-4 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-white/15 bg-white/[0.04] p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Want to build a system like this for your brand?
              </h3>
              <p className="mt-2 text-sm text-white/70 sm:text-base">
                Apply for a 60-minute Paid Growth Audit with Ajirenike. 100%
                credited if we work together.
              </p>
            </div>
            <MagneticButton href="/book" variant="primary">
              Apply for Growth Audit
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
          </div>

          {/* Other Projects */}
          <div className="mt-16">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
              READ MORE CASE STUDIES
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {otherStudies.map((other) => (
                <Link
                  key={other.id}
                  href={`/work/${other.id}`}
                  className="group flex items-center justify-between rounded-2xl border border-white/12 bg-[#121212] p-6 transition-colors hover:border-[#FF5500]"
                >
                  <div>
                    <p className="font-display text-xl font-bold text-white group-hover:text-[#FF5500]">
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
