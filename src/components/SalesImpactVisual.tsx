"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";

interface ComparisonRow {
  label: string;
  beforeLabel: string;
  beforePct: number;
  afterLabel: string;
  afterPct: number;
}

const DEFAULT_ROWS: ComparisonRow[] = [
  {
    label: "Buyer Inquiry-to-Sale Rate",
    beforeLabel: "Random DMs (11%)",
    beforePct: 24,
    afterLabel: "Clear System (38%+)",
    afterPct: 86,
  },
  {
    label: "Speed to Reply to Hot Buyers",
    beforeLabel: "Manual (2–8 hrs)",
    beforePct: 20,
    afterLabel: "Automated (< 4 sec)",
    afterPct: 95,
  },
  {
    label: "Repeat Purchases & Follow-Up",
    beforeLabel: "One-off buyers (9%)",
    beforePct: 18,
    afterLabel: "Warm Loop (44%+)",
    afterPct: 88,
  },
];

export function SalesImpactChart({
  title = "What changes when you replace guesswork with a real system",
  rows = DEFAULT_ROWS,
}: {
  title?: string;
  rows?: ComparisonRow[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/12 bg-[#111111] p-6 text-white sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            VISUAL IMPACT BREAKDOWN
          </p>
          <h3 className="font-display mt-1.5 text-xl font-bold text-white sm:text-2xl">
            {title}
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF5500]/15 px-3 py-1.5 text-xs font-bold text-[#FF8C52]">
          <TrendingUp className="h-3.5 w-3.5" />
          Real Benchmark Lift
        </span>
      </div>

      <div className="mt-6 space-y-5">
        {rows.map((row, idx) => (
          <div key={row.label} className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-white/80">
              {row.label}
            </p>

            {/* Before Bar */}
            <div className="flex items-center gap-3">
              <span className="w-36 shrink-0 text-[11px] text-white/50 sm:w-44">
                {row.beforeLabel}
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/8">
                <motion.div
                  initial={{ width: 0 }}
                  animate={
                    isInView ? { width: `${row.beforePct}%` } : { width: 0 }
                  }
                  transition={{ duration: 0.7, delay: idx * 0.12 }}
                  className="h-full rounded-full bg-white/25"
                />
              </div>
            </div>

            {/* After Bar */}
            <div className="flex items-center gap-3">
              <span className="w-36 shrink-0 text-[11px] font-bold text-[#FF8C52] sm:w-44">
                {row.afterLabel}
              </span>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/8">
                <motion.div
                  initial={{ width: 0 }}
                  animate={
                    isInView ? { width: `${row.afterPct}%` } : { width: 0 }
                  }
                  transition={{ duration: 0.9, delay: 0.15 + idx * 0.12 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#FF5500] to-[#FF8C52]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BeforeAfterCostCards({
  pains,
  gains,
}: {
  pains: string[];
  gains: string[];
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-red-600">
          <AlertCircle className="h-4 w-4" />
          What Staying Stuck Costs You
        </div>
        <ul className="mt-4 space-y-3">
          {pains.map((p) => (
            <li
              key={p}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#444444]"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-[#FF5500]/45 bg-[#0A0A0A] p-6 text-white shadow-xl">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
          <CheckCircle2 className="h-4 w-4" />
          What You Walk Away With
        </div>
        <ul className="mt-4 space-y-3">
          {gains.map((g) => (
            <li
              key={g}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-white/90"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
              <span>{g}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export interface SalesReview {
  quote: string;
  name: string;
  role: string;
  result: string;
}

const SERVICE_REVIEWS: SalesReview[] = [
  {
    quote:
      "Before working with Ajirenike, we were pushing great products with zero structure. Once we rebuilt our offer and funnel, we crossed ₦500M+ in revenue and over 30,000 paying customers.",
    name: "LeadDyamond",
    role: "Consumer Brand",
    result: "₦500M+ Revenue · 30k+ Buyers",
  },
  {
    quote:
      "High-ticket real estate buyers do not respond to noisy ads. Ajirenike framed the story around buyer trust and helped us close a ₦75 million property smoothly.",
    name: "Adeyemi Homes & Properties",
    role: "Real Estate",
    result: "₦75M Property Closed",
  },
  {
    quote:
      "We used to lose serious skincare buyers every night because nobody could reply at 11 PM. With Sarah AI handling WhatsApp inquiries and follow-ups, orders come in even while we sleep.",
    name: "Cecile Etoile",
    role: "Skincare Brand",
    result: "24/7 Automated Sales",
  },
];

const STORE_REVIEWS: SalesReview[] = [
  {
    quote:
      "I used to boost posts every week and get only 'how much?' DMs. After module 2 and the quiz, I changed my offer and closed ₦1.4M in my very next 10 days.",
    name: "Tunde A.",
    role: "Founder, FreshMart Lagos",
    result: "₦1.4M in 10 Days",
  },
  {
    quote:
      "Plain everyday English, zero fluff. I downloaded the lessons to my phone, listened on my commute, and finally understood why my ads were burning money.",
    name: "Kemi O.",
    role: "Skincare Brand Owner, Abuja",
    result: "Cut Ad Cost by 41%",
  },
  {
    quote:
      "Worth 10 times the price. The knowledge quizzes forced me to actually apply what I watched instead of just hoarding another video folder.",
    name: "David M.",
    role: "E-commerce Founder, London",
    result: "3.2x Conversion Lift",
  },
];

export function SalesReviewsStrip({
  variant = "service",
}: {
  variant?: "service" | "store";
}) {
  const reviews = variant === "store" ? STORE_REVIEWS : SERVICE_REVIEWS;

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {reviews.map((rev) => (
        <div
          key={rev.name}
          className="flex flex-col justify-between rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 shadow-sm"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex gap-0.5 text-[#FF5500]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="rounded-md bg-[#FF5500]/10 px-2 py-0.5 text-[10px] font-bold text-[#FF5500]">
                {rev.result}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#2A2A2A]">
              &ldquo;{rev.quote}&rdquo;
            </p>
          </div>
          <div className="mt-5 border-t border-[#0A0A0A]/8 pt-3">
            <p className="font-display text-sm font-bold text-[#0A0A0A]">
              {rev.name}
            </p>
            <p className="text-xs text-[#666666]">{rev.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
