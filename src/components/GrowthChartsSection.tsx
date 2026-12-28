"use client";

import { motion } from "framer-motion";
import { TrendingUp, Zap, PlayCircle } from "lucide-react";

const MONTHS = ["M1", "M2", "M3", "M4", "M5", "M6"];

const RESPONSE_BARS = [
  {
    label: "Instant Reply (Under 5 sec)",
    percent: 92,
    value: "3.8x More Sales Closed",
    highlight: true,
  },
  {
    label: "Replying 1 Hour Later",
    percent: 44,
    value: "Excitement Fades Fast",
    highlight: false,
  },
  {
    label: "Replying 4+ Hours Later",
    percent: 16,
    value: "Buyer Already Moved On",
    highlight: false,
  },
];

const MEDIA_BARS = [
  { label: "Month 1", height: 24, views: "12k" },
  { label: "Month 2", height: 42, views: "28k" },
  { label: "Month 3", height: 64, views: "54k" },
  { label: "Month 4", height: 82, views: "79k" },
  { label: "Month 5", height: 100, views: "100k+" },
];

export function GrowthChartsSection() {
  return (
    <section className="relative bg-[#0A0A0A] py-14 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
            WHY IT WORKS
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
            Why some months feel like a rollercoaster, and how to make growth
            steady.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            When you look closely at the numbers, steady revenue is not luck. It
            is what happens when every part of your buyer&apos;s journey
            supports the next.
          </p>
        </div>

        {/* Formulated Operator KPI Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            { stat: "3.4x", label: "Average ROAS on Creatives" },
            { stat: "< 4 sec", label: "AI WhatsApp Reply Speed" },
            { stat: "+310%", label: "6-Month System Revenue Lift" },
            { stat: "42%", label: "Lower Cost Per New Customer" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-5"
            >
              <p className="font-display text-2xl font-bold text-[#FF5500] sm:text-3xl">
                {kpi.stat}
              </p>
              <p className="mt-1 text-xs text-white/65">{kpi.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Chart 1: Compounding Revenue Line Graph */}
          <div className="rounded-[1.75rem] border border-white/12 bg-[#111111] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF5500]">
                  <TrendingUp className="h-4 w-4" />
                  Month-Over-Month Revenue
                </div>
                <h3 className="font-display mt-2 text-xl font-bold text-white sm:text-2xl">
                  One-Off Ads vs. The Eight-Figure System
                </h3>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5 text-white">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5500]" />
                  Eight-Figure System
                </span>
                <span className="flex items-center gap-1.5 text-white/50">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  Ads Alone
                </span>
              </div>
            </div>

            <div className="mt-8">
              <svg
                viewBox="0 0 520 220"
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label="Revenue growth comparison chart"
              >
                <defs>
                  <linearGradient id="orangeFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF5500" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#FF5500" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {[40, 95, 150, 195].map((y) => (
                  <line
                    key={y}
                    x1="10"
                    y1={y}
                    x2="510"
                    y2={y}
                    stroke="rgba(255,255,255,0.08)"
                    strokeDasharray="4 4"
                  />
                ))}

                <motion.path
                  d="M 20 175 L 115 152 L 210 168 L 305 148 L 400 162 L 500 155"
                  fill="none"
                  stroke="rgba(255,255,255,0.32)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.1, ease: "easeOut" }}
                />

                <motion.path
                  d="M 20 175 C 110 165, 190 135, 290 95 C 375 62, 435 38, 500 22 L 500 195 L 20 195 Z"
                  fill="url(#orangeFill)"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, delay: 0.25 }}
                />

                <motion.path
                  d="M 20 175 C 110 165, 190 135, 290 95 C 375 62, 435 38, 500 22"
                  fill="none"
                  stroke="#FF5500"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />

                <motion.circle
                  cx="500"
                  cy="22"
                  r="6"
                  fill="#FF5500"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.0, duration: 0.3 }}
                />

                {MONTHS.map((m, idx) => (
                  <text
                    key={m}
                    x={20 + idx * 96}
                    y="214"
                    fill="rgba(255,255,255,0.45)"
                    fontSize="11"
                    fontWeight="600"
                    textAnchor="middle"
                  >
                    {m}
                  </text>
                ))}
              </svg>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-white/65">
              One-off ads reset the moment you pause them. When every interested
              person is answered quickly and followed up with naturally, each
              month builds right on top of the last.
            </p>
          </div>

          {/* Right Column Charts */}
          <div className="grid gap-6 lg:col-span-5">
            <div className="rounded-[1.75rem] border border-white/12 bg-[#111111] p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF5500]">
                <Zap className="h-4 w-4" />
                Speed To Buyer
              </div>
              <h3 className="font-display mt-2 text-lg font-bold text-white sm:text-xl">
                What happens while a customer waits
              </h3>

              <div className="mt-5 space-y-4">
                {RESPONSE_BARS.map((bar) => (
                  <div key={bar.label}>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={
                          bar.highlight
                            ? "font-semibold text-white"
                            : "text-white/60"
                        }
                      >
                        {bar.label}
                      </span>
                      <span
                        className={
                          bar.highlight
                            ? "font-bold text-[#FF5500]"
                            : "text-white/45"
                        }
                      >
                        {bar.value}
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${bar.percent}%` }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.85, ease: "easeOut" }}
                        className={`h-full rounded-full ${
                          bar.highlight ? "bg-[#FF5500]" : "bg-white/25"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/12 bg-[#111111] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF5500]">
                    <PlayCircle className="h-4 w-4" />
                    Locari &amp; Theecittii
                  </div>
                  <h3 className="font-display mt-1.5 text-lg font-bold text-white sm:text-xl">
                    Stories That Keep Bringing Buyers Back
                  </h3>
                </div>
                <span className="rounded-full bg-[#FF5500]/15 px-3 py-1 text-xs font-bold text-[#FF5500]">
                  100k+ Views
                </span>
              </div>

              <div className="mt-6 flex h-32 items-end justify-between gap-3">
                {MEDIA_BARS.map((item, idx) => (
                  <div
                    key={item.label}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <span className="text-[11px] font-bold text-white/80">
                      {item.views}
                    </span>
                    <div className="flex h-20 w-full items-end overflow-hidden rounded-xl bg-white/[0.06] p-1">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${item.height}%` }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{
                          duration: 0.7,
                          delay: idx * 0.08,
                          ease: "easeOut",
                        }}
                        className={`w-full rounded-lg ${
                          idx === MEDIA_BARS.length - 1
                            ? "bg-[#FF5500]"
                            : "bg-white/25"
                        }`}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-white/50">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
