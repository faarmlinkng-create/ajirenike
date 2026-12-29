import Link from "next/link";
import { ArrowRight, Download, GraduationCap, ShieldCheck } from "lucide-react";
import { StoreCatalog } from "@/components/StoreCatalog";
import { HandwrittenNote } from "@/components/HandwrittenNote";

export const metadata = {
  title: "Courses & Playbooks | Ajirenike",
  description:
    "Self-paced video courses (watch online or download with built-in quizzes) and practical PDF playbooks by Ajirenike.",
};

export default function StorePage() {
  return (
    <main className="min-h-screen bg-[#F8F7F4] text-[#0A0A0A]">
      {/* Dark Editorial Academy Hero */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-14 pt-28 text-white sm:pb-20 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#FF5500]/15 blur-[130px]"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
          <HandwrittenNote rotate={-1}>
            Learn at your own pace, keep forever...
          </HandwrittenNote>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            Courses &amp; Playbooks built from real revenue, not theory.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-lg">
            Whether you want to watch structured video lessons online, download
            them to study offline, test your understanding with built-in
            quizzes, or grab a fast PDF playbook, everything here is built to
            help you sell consistently right away.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 text-xs font-medium text-white/80">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5">
              <GraduationCap className="h-4 w-4 text-[#FF5500]" />
              Interactive Quizzes Inside Every Course
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5">
              <Download className="h-4 w-4 text-[#FF5500]" />
              Watch Online or Download Offline
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5">
              <ShieldCheck className="h-4 w-4 text-[#FF5500]" />
              Instant Email Delivery via Paystack
            </span>
          </div>
        </div>
      </section>

      {/* Storefront Catalog */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8 sm:py-16">
        <StoreCatalog />

        {/* Soft Ascension Banner for 1-on-1 Work */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0A0A0A] p-7 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
              WANT ME TO BUILD IT WITH YOU?
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
              Rather have me set up your entire growth system 1-on-1?
            </h2>
            <p className="mt-2 text-sm text-white/70">
              If your business is ready to scale faster, apply for a 90-Day
              Growth Strategy Session and let us map it out together.
            </p>
          </div>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF5500] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#E64C00]"
          >
            Apply to Work With Me
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </section>
    </main>
  );
}
