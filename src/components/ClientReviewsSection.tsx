"use client";

import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";

const CLIENT_WINS = [
  {
    id: "leaddyamond",
    brand: "LeadDyamond",
    stat: "₦500M+",
    substat: "30,000+ Customers",
    summary:
      "Turned scattered ad spend into a repeatable marketing and conversion engine driving over 500 million naira in revenue.",
    quote:
      "Working with Ajirenike changed how we think about demand and sales. For the first time, our numbers became predictable.",
    author: "Leadership Team, LeadDyamond",
  },
  {
    id: "adeyemi-homes",
    brand: "Adeyemi Homes & Properties",
    stat: "₦75M",
    substat: "Single Property Sold",
    summary:
      "Positioned and marketed a 75 million naira property to serious high-intent buyers through story-led campaigns.",
    quote:
      "We did not just get inquiries. We got qualified buyers who already trusted the property before stepping in.",
    author: "Adeyemi Homes & Properties",
  },
  {
    id: "soya-plus",
    brand: "Soya Plus",
    stat: "₦1M+ Sales",
    substat: "Hundreds of Customers",
    summary:
      "Built direct customer demand and conversion flow that brought in hundreds of paying customers fast.",
    quote:
      "Clear strategy, fast execution, and real sales coming in without wasting money on guesswork.",
    author: "Founder, Soya Plus",
  },
];

export function ClientReviewsSection() {
  return (
    <section className="relative bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
              CLIENT RESULTS &amp; REVIEWS
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
              Numbers that speak louder than promises.
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] underline decoration-[#FF5500] decoration-2 underline-offset-4 hover:text-[#FF5500]"
          >
            Explore all case studies
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Horizontal Swipe on Mobile, 3-Col Clean Grid on Desktop */}
        <div className="-mx-6 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 no-scrollbar lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0">
          {CLIENT_WINS.map((item) => (
            <Link
              key={item.id}
              href={`/work/${item.id}`}
              className="group flex w-[84vw] max-w-[360px] shrink-0 snap-center flex-col justify-between rounded-[1.75rem] border border-[#0A0A0A]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5500] hover:shadow-xl lg:w-auto lg:max-w-none"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#FF5500]">
                      {item.brand}
                    </p>
                    <p className="font-display mt-2 text-3xl font-bold text-[#0A0A0A] sm:text-4xl">
                      {item.stat}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#525252]">
                      {item.substat}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8F7F4] text-[#0A0A0A] transition-colors group-hover:bg-[#FF5500] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#3A3A3A]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-7 border-t border-[#0A0A0A]/10 pt-5">
                <Quote className="h-4 w-4 text-[#FF5500]" />
                <p className="mt-2 text-sm italic leading-relaxed text-[#262626]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="mt-3 text-xs font-bold text-[#0A0A0A]">
                  {item.author}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
