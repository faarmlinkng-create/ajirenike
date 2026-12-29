import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CASE_STUDIES } from "@/lib/content";
import { HandwrittenNote } from "@/components/HandwrittenNote";
import { MagneticButton } from "@/components/MagneticButton";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Brand Results and Case Studies | Ajirenike",
  description:
    "Real brands and systems built by Ajirenike: LeadDyamond (₦500M+ in revenue), Adeyemi Homes (₦75M property sold), Soya Plus, Locari and Theecittii, Chatty and Sarah.",
  path: "/work",
  image: "/images/hero-city.jpg",
});

export default function WorkPage() {
  return (
    <div className="overflow-x-clip">
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-14 pt-24 text-white sm:pb-20 sm:pt-32">
        <img
          src="/images/hero-city.jpg"
          alt="Selected work backdrop"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/60" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
            WORK &amp; RESULTS
          </p>
          <h1 className="font-display mt-2.5 max-w-4xl text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl">
            Real businesses I have grown and systems I have built.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Everything I advise you on comes from firsthand work driving over
            ₦2B+ in revenue, acquiring 70,000+ customers, and building real
            products like Locari, Theecittii, Chatty, and Sarah.
          </p>
          <HandwrittenNote className="mt-3" rotate={-1}>
            Built and tested in the real market.
          </HandwrittenNote>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
        <div className="mx-auto max-w-6xl space-y-6 px-6 sm:px-8">
          {CASE_STUDIES.map((study, index) => (
            <Link
              key={study.id}
              href={`/work/${study.id}`}
              className="group grid overflow-hidden rounded-2xl border border-[#0A0A0A]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5500] hover:shadow-xl lg:grid-cols-12"
            >
              <div className="relative min-h-[240px] overflow-hidden lg:col-span-5">
                <img
                  src={study.image}
                  alt={study.brand}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 whitespace-nowrap rounded-lg bg-[#FF5500] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  {study.metric}
                </span>
              </div>

              <div className="p-6 sm:p-8 lg:col-span-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5500]">
                      CASE STUDY 0{index + 1} | {study.category}
                    </p>
                    <h2 className="font-display mt-1.5 text-2xl font-bold text-[#0A0A0A] group-hover:text-[#FF5500] sm:text-3xl">
                      {study.brand}
                    </h2>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#0A0A0A]/35 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5500]" />
                </div>

                <h3 className="mt-3 text-base font-semibold text-[#0A0A0A] sm:text-lg">
                  {study.headline}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.75] text-[#3A3A3A] sm:text-base">
                  {study.story}
                </p>

                <div className="mt-5 grid gap-2.5 border-t border-[#0A0A0A]/10 pt-4 sm:grid-cols-3">
                  {study.whatWeBuilt.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 rounded-lg bg-[#F8F7F4] p-3 text-xs font-medium text-[#262626]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#FF5500]">
                  Read full story <ArrowRight className="h-4 w-4" />
                </p>
              </div>
            </Link>
          ))}

          <div className="rounded-2xl bg-[#0A0A0A] p-7 text-white sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  Ready to build results like this for your brand?
                </h2>
                <p className="mt-2 text-sm text-white/70 sm:text-base">
                  I only take on 5 brands every month. Apply in 2 minutes to
                  book your 1-on-1 Strategy Session with me.
                </p>
              </div>
              <MagneticButton href="/book" variant="primary">
                Work With Me
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
