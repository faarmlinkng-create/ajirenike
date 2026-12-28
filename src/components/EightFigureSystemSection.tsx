"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

interface StepItem {
  number: string;
  tag: string;
  title: string;
  story: string;
  outcome: string;
  image: string;
}

const STEPS: StepItem[] = [
  {
    number: "01",
    tag: "OFFER & PSYCHOLOGY",
    title: "I start by making your offer impossible to ignore.",
    story:
      "Before spending a single naira on ads, I study your product and the real psychology of your buyers. Together, I help you build at least two clear offers people actually want to buy from you instead of a competitor.",
    outcome: "Clear positioning & 2+ irresistible offers",
    image: "/images/story-studio.jpg",
  },
  {
    number: "02",
    tag: "STORY & DISCOVERY",
    title: "I put your story in front of ready buyers every week.",
    story:
      "You do not need to dance on TikTok or slap 'buy now' on random photos. I map out your storytelling content, paid ads, and media angles in the exact language your market understands so warm buyers find you consistently.",
    outcome: "Consistent weekly buyer attention",
    image: "/images/stage-acquisition.jpg",
  },
  {
    number: "03",
    tag: "AUTOMATED CONVERSION",
    title: "I build your sales engine so you can step away without losing buyers.",
    story:
      "When volume picks up, replying manually from morning to night burns you out. I connect your website and AI-powered WhatsApp assistant so buyers get prices, answers, and checkout links in seconds, even while you travel.",
    outcome: "Under 4-second replies & 24/7 sales",
    image: "/images/stage-conversion.jpg",
  },
  {
    number: "04",
    tag: "RETENTION & REPEAT BUYERS",
    title: "I turn 'not today' into loyal customers who buy again.",
    story:
      "Most people do not buy the very first time they see you, and past buyers forget you if nobody checks in. I automate your follow-up so your brand stays warmly in their life and revenue compounds month after month.",
    outcome: "Compounding repeat revenue (₦2B+ proven)",
    image: "/images/stage-retention.jpg",
  },
];

export function EightFigureSystemSection() {
  const [active, setActive] = useState(0);
  const current = STEPS[active];

  return (
    <section
      id="growth-system"
      className="relative bg-[#0A0A0A] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Clean Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
              THE EIGHT-FIGURE SYSTEM (8FS)
            </p>
            <h2 className="font-display mt-2.5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
              How I take a brand from scattered sales to calm, steady growth.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            I built 8FS for growing businesses that want the full power of
            marketing and sales automation without the cost of hiring an entire
            in-house team.
          </p>
        </div>

        {/* Interactive 4-Step Storyboard Grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: 4 Crisp Selectable Step Rows (100% Readable on Mobile & Desktop) */}
          <div className="space-y-3 lg:col-span-6">
            {STEPS.map((step, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#FF5500] bg-[#151515] shadow-[0_0_30px_-10px_rgba(255,85,0,0.35)]"
                      : "border-white/10 bg-[#101010] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                      {step.number} | {step.tag}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? "bg-[#FF5500]" : "bg-white/20"
                      }`}
                    />
                  </div>
                  <h3 className="font-display mt-2 text-lg font-bold leading-snug text-white sm:text-xl">
                    {step.title}
                  </h3>

                  {/* Expanded Story Right Inside Active Step on Mobile & Desktop */}
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 text-sm leading-relaxed text-white/75">
                          {step.story}
                        </p>
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#FF5500]/15 px-3.5 py-1.5 text-xs font-semibold text-[#FF8C52]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FF5500]" />
                          <span>{step.outcome}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Right: Crisp Photographic Preview Card */}
          <div className="lg:col-span-6">
            <div className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/12 bg-[#121212] p-6 sm:min-h-[460px] sm:p-8">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-black/30" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full bg-[#FF5500] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                  STEP {current.number} OF 04
                </span>
                <span className="glass-dark rounded-full px-3.5 py-1.5 text-xs font-semibold text-white/85">
                  5 Brands / Month Max
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-12">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
                  {current.tag}
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold leading-tight text-white sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {current.outcome}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <MagneticButton href="/book?service=growth-system" variant="primary">
                    Apply to Work With Me
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </MagneticButton>
                  <MagneticButton
                    href="/services/growth-system"
                    variant="outline-light"
                  >
                    Read Full 8FS Breakdown
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
