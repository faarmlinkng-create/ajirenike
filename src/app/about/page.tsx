import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { CASE_STUDIES } from "@/lib/content";
import { SalesReviewsStrip } from "@/components/SalesImpactVisual";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Ajirenike | Marketing Strategist & Business Builder in Nigeria",
  description:
    "How Ajirenike went from losing everything on an early startup to helping brands drive over ₦2B in revenue and acquire 100,000+ customers, and why he builds marketing systems around human psychology.",
  path: "/about",
  image: "/images/ajirenike-portrait.jpg",
});

const BELIEFS = [
  {
    number: "01",
    title: "Psychology beats noise every time.",
    body: "You do not need to dance on TikTok or shout 'buy now' every morning. When you understand what a buyer is actually thinking and feeling, selling becomes calm and natural.",
  },
  {
    number: "02",
    title: "A clear system beats random effort.",
    body: "Good products fail quietly when sales depend on the founder replying to every DM manually. Offers, ads, WhatsApp conversion, and follow-up must work as one connected loop.",
  },
  {
    number: "03",
    title: "Real profit lives in repeat buyers.",
    body: "Most brands chase new strangers every day and ignore the people who already trusted them. Building warm follow-up and brand love is how revenue compounds month after month.",
  },
];

export default function AboutPage() {
  const featuredWork = CASE_STUDIES.slice(0, 4);

  return (
    <div className="overflow-x-clip">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: absoluteUrl("/about"),
            name: "About Ajirenike",
            mainEntity: { "@id": `${SITE_URL}/#person` },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      {/* 1. AUTHORITY HERO + FRAMED PORTRAIT */}
      <section className="bg-[#0A0A0A] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
                ABOUT AJIRENIKE
              </p>
              <h1 className="font-display mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
                I help founders turn good products into brands people actually
                buy from every day.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                I am Ajirenike, a marketing strategist and business builder. Over
                the last seven years, I have helped brands cross over{" "}
                <strong className="text-white">₦2B+ in revenue</strong> and
                acquire over{" "}
                <strong className="text-white">100,000+ customers</strong> by
                connecting human psychology and everyday lifestyle into clear
                sales systems.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <MagneticButton href="/book" variant="primary">
                  Work With Me
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </MagneticButton>
                <MagneticButton href="/work" variant="outline-light">
                  See Brand Results
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-2xl border border-white/15 bg-[#141414] shadow-2xl">
                <img
                  src="/images/ajirenike-portrait.jpg"
                  alt="Ajirenike — Marketing Strategist & Business Builder"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A]/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#FF5500]" />
                    ajirenike
                  </span>
                  <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85 backdrop-blur-md">
                    ₦2B+ Driven · 100k+ Buyers
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE REAL STORY (SPOKEN DIRECTLY, NOT A STORYBOOK) */}
      <section className="bg-[#F8F7F4] py-10 text-[#0A0A0A] sm:py-14">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            WHY I CARE SO MUCH ABOUT THIS
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold leading-snug text-[#0A0A0A] sm:text-4xl">
            I learned what happens when you build a good product and nobody
            knows you exist.
          </h2>

          <div className="mt-5 space-y-4 text-[15px] leading-[1.8] text-[#2A2A2A] sm:text-base">
            <p>
              I started building businesses early, running a busy printing
              business back in university. It taught me the basics of serving
              real customers reliably.
            </p>
            <p>
              Then about seven years ago, I built an EdTech startup I truly
              believed in. I put in my own savings, brought in investors, and
              assumed that having a good product was enough.{" "}
              <strong className="text-[#0A0A0A]">
                It was clearly not.
              </strong>{" "}
              Nobody knew we existed, customers were not coming in, and I lost
              everything.
            </p>
            <p>
              That painful season forced me to obsess over how people actually
              buy. Not trends, not fancy marketing words, and not chasing empty
              views. Real buyer psychology, irresistible offers, and automated
              conversion systems that work even when you step away.
            </p>
          </div>
        </div>
      </section>

      {/* 3. HOW I THINK ABOUT GROWING BRANDS */}
      <section className="bg-[#0A0A0A] py-10 text-white sm:py-14">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            MY OPERATING PRINCIPLES
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-4xl">
            Three things I build into every single brand I touch.
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {BELIEFS.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/12 bg-[#111111] p-6"
              >
                <span className="text-xs font-bold text-[#FF5500]">
                  {item.number}
                </span>
                <h3 className="font-display mt-2 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REAL BRANDS & SYSTEMS BUILT (CLICKABLE FULL STORIES) */}
      <section className="bg-[#F8F7F4] py-10 text-[#0A0A0A] sm:py-14">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
                PROOF OF WORK
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-4xl">
                Brands &amp; systems I have built and scaled.
              </h2>
            </div>
            <Link
              href="/work"
              className="text-xs font-bold text-[#FF5500] hover:underline sm:text-sm"
            >
              See all stories →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {featuredWork.map((study) => (
              <Link
                key={study.id}
                href={`/work/${study.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#0A0A0A]/10 bg-white p-5 shadow-sm transition-all hover:border-[#FF5500]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#FF5500]/10 px-2.5 py-1 text-[11px] font-bold text-[#FF5500]">
                      {study.metric}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#666666] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF5500]" />
                  </div>
                  <h3 className="font-display mt-3 text-xl font-bold text-[#0A0A0A]">
                    {study.brand}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
                    {study.headline}
                  </p>
                </div>
                <p className="mt-4 text-xs font-bold text-[#FF5500]">
                  Read full story →
                </p>
              </Link>
            ))}
          </div>

          {/* 5. CLIENT REVIEWS */}
          <div className="mt-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              WHAT FOUNDERS SAY
            </p>
            <div className="mt-4">
              <SalesReviewsStrip variant="service" />
            </div>
          </div>

          {/* 6. CLEAR CTA */}
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0A0A0A] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Ready to build a system that sells even when you step away?
              </h2>
              <p className="mt-1.5 text-sm text-white/75">
                I only work with 5 brands every month so I can actually focus on
                your business 1-on-1.
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-white/70">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#FF5500]" />
                  Custom 90-Day Growth Map
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#FF5500]" />
                  Lagos &amp; Global Brands
                </span>
              </div>
            </div>
            <MagneticButton href="/book" variant="primary">
              Work With Me
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
