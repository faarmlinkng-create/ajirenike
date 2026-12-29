import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { CITY_PAGES } from "@/lib/cities";
import { buildMetadata } from "@/lib/seo";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata = buildMetadata({
  title: "Marketing Agency in Nigeria | Ajirenike",
  description:
    "Marketing strategy, paid ads, WhatsApp sales systems and websites for businesses in Ibadan, Lagos, Abuja, Port Harcourt, Enugu and across Nigeria.",
  path: "/marketing-agency",
});

export default function MarketingAgencyHub() {
  return (
    <div className="overflow-x-clip">
      <section className="bg-[#0A0A0A] pb-12 pt-28 text-white sm:pb-16 sm:pt-36">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            WHERE I WORK
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
            Marketing agency for founders across Nigeria.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            I work remotely with founders in every major Nigerian city, through
            video calls and WhatsApp. Pick your city to see how I help
            businesses like yours.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-12 text-[#0A0A0A] sm:py-16">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {CITY_PAGES.map((c) => (
              <Link
                key={c.slug}
                href={`/marketing-agency/${c.slug}`}
                className="group rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 shadow-sm transition-all hover:border-[#FF5500] hover:shadow-lg"
              >
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FF5500]">
                  <MapPin className="h-3.5 w-3.5" />
                  {c.state}
                </p>
                <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] group-hover:text-[#FF5500]">
                  Marketing in {c.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
                  {c.heroLine}
                </p>
                <p className="mt-4 text-xs font-bold text-[#FF5500]">
                  See how I help in {c.name} →
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0A0A0A] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <p className="font-display max-w-md text-xl font-bold">
              Not in one of these cities? Distance does not matter.
            </p>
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
