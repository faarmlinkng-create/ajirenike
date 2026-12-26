import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CASE_STUDIES } from "@/lib/content";
import { HandwrittenNote } from "@/components/HandwrittenNote";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata = {
  title: "Work & Results | Ajirenike",
  description:
    "Selected brands and systems built by Ajirenike: Locari and Theecittii, Chatty and Sarah AI-powered WhatsApp conversion systems, and ₦2B+ in client revenue driven.",
};

export default function WorkPage() {
  return (
    <div className="overflow-x-clip">
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-20 pt-28 text-white sm:pb-24 sm:pt-36">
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
          <h1 className="font-display mt-3 max-w-4xl text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl">
            Real businesses, real systems, and real growth.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            Every system I design for clients comes from firsthand work driving
            over ₦2B+ in revenue, acquiring 70,000+ customers, and building
            platforms like Locari, Theecittii, Chatty, and Sarah.
          </p>
          <HandwrittenNote className="mt-4" rotate={-1}>
            Built and tested in the real market.
          </HandwrittenNote>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-20 text-[#0A0A0A] sm:py-28">
        <div className="mx-auto max-w-6xl space-y-10 px-6 sm:px-8">
          {CASE_STUDIES.map((study, index) => (
            <Link
              key={study.id}
              href={`/work/${study.id}`}
              className="group grid overflow-hidden rounded-[2rem] border border-[#0A0A0A]/10 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5500] lg:grid-cols-12"
            >
              <div className="relative min-h-[260px] overflow-hidden lg:col-span-5">
                <img
                  src={study.image}
                  alt={study.brand}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-full bg-[#FF5500] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                  {study.metric}
                </span>
              </div>

              <div className="p-8 sm:p-10 lg:col-span-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5500]">
                      CASE STUDY 0{index + 1} | {study.category}
                    </p>
                    <h2 className="font-display mt-2 text-3xl font-bold text-[#0A0A0A] group-hover:text-[#FF5500]">
                      {study.brand}
                    </h2>
                  </div>
                  <ArrowUpRight className="h-6 w-6 shrink-0 text-[#0A0A0A]/35 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5500]" />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-[#0A0A0A] sm:text-xl">
                  {study.headline}
                </h3>
                <p className="mt-3 text-base leading-[1.8] text-[#3A3A3A]">
                  {study.story}
                </p>

                <div className="mt-6 grid gap-3 border-t border-[#0A0A0A]/10 pt-5 sm:grid-cols-3">
                  {study.whatWeBuilt.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 rounded-xl bg-[#F8F7F4] p-3 text-xs font-medium text-[#262626]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#FF5500]">
                  Read full case study <ArrowRight className="h-4 w-4" />
                </p>
              </div>
            </Link>
          ))}

          <div className="rounded-[2rem] bg-[#0A0A0A] p-8 text-white sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold sm:text-4xl">
                  Ready to build your own Growth System?
                </h2>
                <p className="mt-2 text-white/70">
                  Start with the 2-minute application to unlock your Paid Growth
                  Audit.
                </p>
              </div>
              <MagneticButton href="/book" variant="primary">
                Apply for Growth Audit
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
