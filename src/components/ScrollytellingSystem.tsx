"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Megaphone,
  MessageSquareCode,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { HandwrittenNote } from "./HandwrittenNote";
import { MagneticButton } from "./MagneticButton";

interface Stage {
  id: number;
  code: string;
  tag: string;
  title: string;
  handwritten: string;
  image: string;
  body: string;
  chips: string[];
  floatingBadgeTitle: string;
  floatingBadgeValue: string;
  floatingNote: string;
}

const STAGES: Stage[] = [
  {
    id: 0,
    code: "01",
    tag: "DISCOVERY",
    title: "Stop wondering where next month's buyers are coming from.",
    handwritten: "The right buyers, not random clicks.",
    image: "/images/stage-acquisition.jpg",
    body: "We shape the stories your ideal customers immediately recognize themselves in, then put them in front of real buyers every single day through Meta, Google, and organic content.",
    chips: ["Story & Scripts", "Ad Creatives", "Meta & Google Ads", "Organic Reach"],
    floatingBadgeTitle: "STEP 01 | BEING FOUND",
    floatingBadgeValue: "Steady Daily Buyer Attention",
    floatingNote: "People arrive already understanding why your brand matters.",
  },
  {
    id: 1,
    code: "02",
    tag: "CONVERSION",
    title: "Go on vacation without worrying that sales will stop.",
    handwritten: "No more lost sales at 11pm.",
    image: "/images/stage-conversion.jpg",
    body: "Whether someone reaches out while you are in a meeting or away with family, they feel helped immediately. Depending on your business, we build focused conversion pages or automated sales assistants like Chatty and Sarah that talk naturally, answer doubts, and close bookings or orders for you.",
    chips: ["Conversion Pages", "Instant Replies", "Smooth Checkout", "Zero Waiting"],
    floatingBadgeTitle: "STEP 02 | TURNING INTEREST INTO SALES",
    floatingBadgeValue: "Every Ready Buyer Taken Care Of",
    floatingNote: "Your business keeps closing even when your phone is away.",
  },
  {
    id: 2,
    code: "03",
    tag: "FOLLOW-UP",
    title: "Turn 'I will get back to you' into loyal repeat buyers.",
    handwritten: "Where real profit quietly grows.",
    image: "/images/stage-retention.jpg",
    body: "Most good customers do not buy the very first day they see you. Instead of letting them drift away, we put simple, human follow-up in place so your brand stays top of mind until they are ready to pay, and long after their first order.",
    chips: ["Customer Tracking", "Warm Follow-Up", "Repeat Orders", "Long-Term Trust"],
    floatingBadgeTitle: "STEP 03 | STAYING IN THEIR LIFE",
    floatingBadgeValue: "Compounding Repeat Revenue",
    floatingNote: "Every month builds on top of the people you already met.",
  },
];

function VisualViewport({ activeStage }: { activeStage: number }) {
  const stage = STAGES[activeStage];
  const Icon =
    activeStage === 0
      ? Megaphone
      : activeStage === 1
      ? MessageSquareCode
      : RefreshCw;

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/15 bg-[#121212] shadow-2xl sm:aspect-[16/11] lg:aspect-[4/4.6]">
      <AnimatePresence mode="wait">
        <motion.img
          key={stage.image}
          src={stage.image}
          alt={stage.title}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/45 to-black/25" />

      <div className="absolute inset-x-5 top-5 flex items-center justify-between">
        <div className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wider text-white">
          <span className="h-2 w-2 rounded-full bg-[#FF5500]" />
          PART {stage.code} OF 03
        </div>
        <div className="glass-dark flex h-10 w-10 items-center justify-center rounded-full text-[#FF5500]">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="absolute inset-x-5 bottom-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="glass-dark rounded-2xl p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                {stage.floatingBadgeTitle}
              </span>
              <CheckCircle2 className="h-4 w-4 text-[#FF5500]" />
            </div>
            <p className="font-display mt-1.5 text-xl font-bold text-white sm:text-2xl">
              {stage.floatingBadgeValue}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/75 sm:text-sm">
              {stage.floatingNote}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {STAGES.map((s) => (
                <div
                  key={s.id}
                  className="h-1 overflow-hidden rounded-full bg-white/15"
                >
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      s.id <= activeStage
                        ? "w-full bg-[#FF5500]"
                        : "w-0 bg-[#FF5500]"
                    }`}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function ScrollytellingSystem() {
  const [activeStage, setActiveStage] = useState(0);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stageRefs.current.forEach((el, idx) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveStage(idx);
            }
          });
        },
        {
          rootMargin: "-35% 0px -35% 0px",
          threshold: 0.1,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      id="growth-system"
      className="relative bg-[#0A0A0A] py-20 text-white sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
              FLAGSHIP PRODUCT | THE EIGHT-FIGURE SYSTEM
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              Three simple shifts that turn daily hustle into steady revenue.
            </h2>
          </div>
          <HandwrittenNote rotate={-1}>
            Scroll through to see how each part fits together ↓
          </HandwrittenNote>
        </div>

        {/* Mobile Segmented Control */}
        <div className="mt-8 grid grid-cols-3 gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 lg:hidden">
          {STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStage(stage.id)}
              className={`rounded-xl px-2 py-2.5 text-center text-[11px] font-bold tracking-wide transition-colors ${
                activeStage === stage.id
                  ? "bg-[#FF5500] text-white shadow-sm"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {stage.code} {stage.tag}
            </button>
          ))}
        </div>

        <div className="mt-6 lg:hidden">
          <VisualViewport activeStage={activeStage} />
        </div>

        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-6 lg:space-y-24 lg:pb-16">
            {STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <div
                  key={stage.id}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveStage(idx)}
                  className={`cursor-pointer rounded-3xl border p-6 transition-all duration-300 sm:p-8 ${
                    isActive
                      ? "border-[#FF5500]/75 bg-white/[0.04] opacity-100"
                      : "border-white/10 bg-transparent opacity-55 hover:opacity-85"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
                      {stage.code} / {stage.tag}
                    </span>
                    <span className="font-hand text-xl text-[#FF5500]">
                      {stage.handwritten}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-3xl">
                    {stage.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-white/75">
                    {stage.body}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {stage.chips.map((chip) => (
                      <span
                        key={chip}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          isActive
                            ? "bg-[#FF5500]/18 text-[#FFB088]"
                            : "bg-white/5 text-white/55"
                        }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="pt-2">
              <MagneticButton href="/services/growth-system" variant="primary">
                Explore The Eight-Figure System
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </div>

          <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
            <VisualViewport activeStage={activeStage} />
          </div>
        </div>
      </div>
    </section>
  );
}
