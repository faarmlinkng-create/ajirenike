import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreCatalog } from "@/components/StoreCatalog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Free Marketing Playbooks and Courses | Ajirenike",
  description:
    "Free PDF playbooks and practical courses by Ajirenike on getting steady customers without dancing on TikTok and building a brand people love.",
  path: "/store",
  image: "/images/story-studio.jpg",
});

export default function StorePage() {
  return (
    <main className="min-h-screen bg-[#F8F7F4] text-[#0A0A0A]">
      {/* Tight, Clean Editorial Hero (Zero Excess Badges) */}
      <section className="bg-[#0A0A0A] pb-10 pt-28 text-white sm:pb-14 sm:pt-32">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            COURSES &amp; PLAYBOOKS
          </p>
          <h1 className="font-display mt-2.5 max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            Learn the exact systems I use to help brands sell every day.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
            Simple video trainings and written playbooks you can study at your
            own pace and apply straight to your business today.
          </p>
        </div>
      </section>

      {/* Clean Storefront Catalog */}
      <section className="mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-12">
        <StoreCatalog />

        {/* Tight 1-on-1 Ascension Card */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0A0A0A] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-lg">
            <h2 className="font-display text-xl font-bold sm:text-2xl">
              Want me to build this directly for your business?
            </h2>
            <p className="mt-1 text-xs text-white/70 sm:text-sm">
              If you would rather have me handle the strategy and setup with you
              1-on-1, apply below.
            </p>
          </div>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF5500] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#E64C00]"
          >
            Work With Me
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </section>
    </main>
  );
}
