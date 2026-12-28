import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/content";
import { SERVICE_SLUGS, type ServiceSlug } from "@/lib/config";
import { HandwrittenNote } from "@/components/HandwrittenNote";
import { MagneticButton } from "@/components/MagneticButton";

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
      {/* Photographic Hero */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-14 pt-24 text-white sm:pb-20 sm:pt-32">
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]/55" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/70 transition-colors hover:text-[#FF5500]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
            {service.eyebrow}
          </p>

          <h1 className="font-display mt-2.5 text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl">
            {service.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/80 sm:text-xl">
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
              Work With Me
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
            <MagneticButton href="#how-it-works" variant="outline-light">
              See How I Build It
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Key Results Strip */}
      <section className="border-y border-white/10 bg-[#111111] py-7 text-white">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-4 px-6 sm:px-8">
          {service.metrics.map((m) => (
            <div key={m.label}>
              <p className="font-display text-2xl font-bold text-[#FF5500] sm:text-4xl">
                {m.stat}
              </p>
              <p className="mt-1 text-xs text-white/70 sm:text-sm">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Story Section */}
      <section className="bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 text-base leading-[1.8] text-[#2A2A2A] sm:text-lg lg:col-span-7">
              {service.heroStory.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "font-display text-2xl font-bold leading-snug text-[#0A0A0A]"
                      : ""
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#0A0A0A]/10 bg-white shadow-lg">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-56 w-full object-cover"
                />
                <div className="p-6">
                  <h2 className="font-display text-xl font-bold text-[#0A0A0A]">
                    {service.visionTitle}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#4A4A4A]">
                    {service.visionParagraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section
        id="how-it-works"
        className="bg-[#0A0A0A] py-14 text-white sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
              HOW I BUILD THIS WITH YOU
            </p>
            <h2 className="font-display mt-2.5 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Step by step, shaped around your brand.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {service.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#121212] p-6 sm:p-7"
              >
                <div>
                  <span className="font-display text-2xl font-bold text-[#FF5500]">
                    {pillar.number}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-bold text-white sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                    {pillar.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                    {pillar.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Proof Highlight */}
          <div className="mt-10 rounded-2xl border border-[#FF5500]/45 bg-[#FF5500]/10 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
              {service.proofHighlight.label}
            </p>
            <p className="font-display mt-2 text-2xl font-bold text-white sm:text-4xl">
              {service.proofHighlight.stat}
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base">
              {service.proofHighlight.story}
            </p>
          </div>
        </div>
      </section>

      {/* Who This Is For + Other Ways to Work With Me */}
      <section className="bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-7 shadow-lg sm:p-10">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
              Who I built this for
            </h2>
            <ul className="mt-5 space-y-3.5">
              {service.idealFor.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-medium text-[#262626] sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5500]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-[#0A0A0A]/10 pt-6">
              <div>
                <p className="font-semibold text-[#0A0A0A]">
                  Ready to map this out 1-on-1 with me?
                </p>
                <p className="mt-1 text-xs text-[#525252] sm:text-sm">
                  I only take on 5 brands every month. Apply in 2 minutes to
                  book your ₦50,000 ($35) 90-Day Strategy Session (100% credited
                  if we work together).
                </p>
              </div>
              <MagneticButton
                href={`/book?service=${service.slug}`}
                variant="primary"
              >
                Apply to Work With Me
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
              OTHER WAYS TO WORK WITH ME
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="group overflow-hidden rounded-xl border border-[#0A0A0A]/10 bg-white transition-all hover:-translate-y-1 hover:border-[#FF5500]"
                >
                  <div className="h-32 w-full overflow-hidden">
                    <img
                      src={other.image}
                      alt={other.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-display text-base font-bold text-[#0A0A0A]">
                      {other.shortTitle}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#525252]">
                      {other.summary}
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
