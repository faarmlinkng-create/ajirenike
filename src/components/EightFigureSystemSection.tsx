"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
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

function AnimatedStoryboardScene({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    return (
      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-xl border border-white/15 bg-black/75 p-4 backdrop-blur-md"
        >
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF5500]">
            Offer 01 | Entry Offer
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            Low-friction offer that wins first-time buyer trust fast
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.25 }}
          className="rounded-xl border border-[#FF5500]/50 bg-black/80 p-4 backdrop-blur-md"
        >
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF5500]">
            Offer 02 | Core High-Value Offer
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            Positioned around buyer lifestyle so people choose you over cheaper
            competitors
          </p>
        </motion.div>
      </div>
    );
  }

  if (stepIndex === 1) {
    const channels = [
      { label: "Storytelling Reels & Video", stat: "Warm Trust" },
      { label: "Meta & Google Ads", stat: "Daily Reach" },
      { label: "Owned Media & Interviews", stat: "100k+ Views" },
    ];
    return (
      <div className="space-y-2.5">
        {channels.map((ch, idx) => (
          <motion.div
            key={ch.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.16 }}
            className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/75 px-4 py-3 backdrop-blur-md"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF5500]" />
              <span className="text-xs font-semibold text-white sm:text-sm">
                {ch.label}
              </span>
            </div>
            <span className="whitespace-nowrap rounded-md bg-[#FF5500]/20 px-2.5 py-1 text-[11px] font-bold text-[#FF8C52]">
              {ch.stat}
            </span>
          </motion.div>
        ))}
      </div>
    );
  }

  if (stepIndex === 2) {
    return (
      <div className="space-y-2.5">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-[85%] rounded-xl border border-white/15 bg-black/80 px-4 py-3 text-xs text-white/90 backdrop-blur-md"
        >
          <span className="block text-[10px] font-bold uppercase text-white/50">
            Buyer (11:14 PM)
          </span>
          Hi, how much is this and can I get it delivered this week?
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.35 }}
          className="ml-auto max-w-[90%] rounded-xl border border-[#FF5500]/60 bg-[#FF5500]/20 px-4 py-3 text-xs text-white backdrop-blur-md"
        >
          <span className="block text-[10px] font-bold uppercase text-[#FF8C52]">
            AI WhatsApp Assistant (3 sec later)
          </span>
          Fetches live product price from your site, answers delivery timing,
          and sends checkout link immediately.
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.7 }}
          className="inline-flex items-center gap-2 rounded-lg bg-green-500/20 px-3 py-1.5 text-[11px] font-bold text-green-300"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Payment Confirmed While You Were Away
        </motion.div>
      </div>
    );
  }

  const timeline = [
    { day: "Day 1", text: "Warm welcome & first order or inquiry logged" },
    { day: "Day 7", text: "Helpful check-in & story educating undecided leads" },
    { day: "Day 30", text: "New offer drop bringing past buyers back again" },
  ];
  return (
    <div className="space-y-2.5">
      {timeline.map((t, idx) => (
        <motion.div
          key={t.day}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: idx * 0.18 }}
          className="flex items-center gap-3 rounded-xl border border-white/15 bg-black/75 px-4 py-3 backdrop-blur-md"
        >
          <span className="whitespace-nowrap rounded-md bg-[#FF5500] px-2.5 py-1 text-[11px] font-bold text-white">
            {t.day}
          </span>
          <span className="text-xs font-medium text-white/90 sm:text-sm">
            {t.text}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export function EightFigureSystemSection() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const current = STEPS[active];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % STEPS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const handleSelectStep = (idx: number) => {
    setActive(idx);
    setAutoPlay(false);
  };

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

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAutoPlay((prev) => !prev)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white/85 transition-colors hover:border-[#FF5500]"
            >
              {autoPlay ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#FF5500]" />
                  Pause Storyboard
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#FF5500]" />
                  Play Storyboard
                </>
              )}
            </button>
          </div>
        </div>

        {/* Interactive 4-Step Storyboard Grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: 4 Clickable Expandable Step Cards With Clear Chevron Arrows */}
          <div className="space-y-3 lg:col-span-6">
            {STEPS.map((step, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-expanded={isSelected}
                  className={`w-full rounded-xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#FF5500] bg-[#151515]"
                      : "border-white/12 bg-[#101010] hover:border-white/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF5500]">
                      {step.number} | {step.tag}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                        isSelected
                          ? "border-[#FF5500] bg-[#FF5500] text-white"
                          : "border-white/15 bg-white/5 text-white/70"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isSelected ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </div>

                  <h3 className="font-display mt-2.5 text-lg font-bold leading-snug text-white sm:text-xl">
                    {step.title}
                  </h3>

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
                        <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#FF5500]/15 px-3 py-1.5 text-xs font-semibold text-[#FF8C52]">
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

          {/* Right: Animated Narrated Storyboard Panel (Sharper Architectural Corners) */}
          <div className="lg:col-span-6">
            <div className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#121212] p-6 sm:min-h-[490px] sm:p-8">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="absolute inset-0 h-full w-full object-cover opacity-50"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-black/50" />

              {/* Top Single-Line Aligned Badges (Zero Wrapping / Zero Touching) */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <span className="whitespace-nowrap rounded-lg bg-[#FF5500] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  STEP {current.number} OF 04
                </span>
                <span className="glass-dark whitespace-nowrap rounded-lg px-3.5 py-1.5 text-[11px] font-semibold text-white/90">
                  5 Brands / Month Max
                </span>
              </div>

              {/* Animated Visual Storyboard Scene */}
              <div className="relative z-10 my-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AnimatedStoryboardScene stepIndex={active} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Progress + CTA */}
              <div className="relative z-10 space-y-4">
                {/* 4-Step Animated Progress Indicator */}
                <div className="grid grid-cols-4 gap-2">
                  {STEPS.map((s, idx) => (
                    <button
                      key={s.number}
                      type="button"
                      aria-label={`View Step ${s.number}`}
                      onClick={() => handleSelectStep(idx)}
                      className="h-1.5 overflow-hidden rounded-full bg-white/15"
                    >
                      <div
                        className={`h-full rounded-full bg-[#FF5500] transition-all duration-300 ${
                          idx < active
                            ? "w-full"
                            : idx === active
                            ? "w-full"
                            : "w-0"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href="/book?service=growth-system"
                    variant="primary"
                  >
                    Apply to Work With Me
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </MagneticButton>
                  <MagneticButton
                    href="/services/growth-system"
                    variant="outline-light"
                  >
                    Full 8FS Breakdown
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
