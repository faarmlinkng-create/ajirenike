"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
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
  floatingBadgeTitle: string;
  floatingBadgeValue: string;
  floatingNote: string;
}

const STAGES: Stage[] = [
  {
    id: 0,
    code: "01",
    tag: "DISCOVERY",
    title: "Stop guessing where next month's buyers will come from.",
    handwritten: "The right buyers, every week.",
    image: "/images/stage-acquisition.jpg",
    body: "Instead of posting and hoping, we shape the stories your ideal customers immediately recognize themselves in and put them in front of real buyers consistently.",
    floatingBadgeTitle: "PART 01 | STEADY DEMAND",
    floatingBadgeValue: "Predictable Weekly Buyer Attention",
    floatingNote: "People arrive already understanding why your brand matters.",
  },
  {
    id: 1,
    code: "02",
    tag: "CONVERSION",
    title: "Step away from your phone without losing sales.",
    handwritten: "Calm, effortless conversions.",
    image: "/images/stage-conversion.jpg",
    body: "Every brand converts differently. We design the exact path that fits your buyers so whether they reach out at noon or midnight, they feel guided and ready to pay without waiting on you.",
    floatingBadgeTitle: "PART 02 | EFFORTLESS BUYING",
    floatingBadgeValue: "Every Ready Buyer Taken Care Of",
    floatingNote: "Your business keeps closing even when you take time off.",
  },
  {
    id: 2,
    code: "03",
    tag: "FOLLOW-UP",
    title: "Turn 'not today' into loyal repeat customers.",
    handwritten: "Where real profit compounds.",
    image: "/images/stage-retention.jpg",
    body: "Most great customers simply need more time before their first yes. We put natural, human follow-up in place so your brand stays top of mind until they are ready to pay and buy again.",
    floatingBadgeTitle: "PART 03 | STAYING IN THEIR LIFE",
    floatingBadgeValue: "Compounding Repeat Revenue",
    floatingNote: "Each month builds on top of the buyers you already met.",
  },
];

function VisualViewport({
  activeStage,
  imageScale,
}: {
  activeStage: number;
  imageScale: ReturnType<typeof useTransform<number, number>>;
}) {
  const stage = STAGES[activeStage];
  const Icon =
    activeStage === 0
      ? Megaphone
      : activeStage === 1
      ? MessageSquareCode
      : RefreshCw;

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/15 bg-[#121212] shadow-2xl sm:aspect-[16/11] lg:aspect-[4/4.6]">
      <motion.div
        style={{ scale: imageScale }}
        className="absolute inset-0 h-full w-full"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={stage.image}
            src={stage.image}
            alt={stage.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>
      </motion.div>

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
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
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
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function ScrollytellingSystem() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // True scroll-scrubbed motion locked directly to user's scroll position
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scrubbedLineScale = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);
  const scrubbedImageScale = useTransform(
    scrollYProgress,
    [0.1, 0.5, 0.9],
    [1.12, 1.0, 1.08]
  );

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
      ref={sectionRef}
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
            Scroll smoothly to watch each part lock in ↓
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
          <VisualViewport
            activeStage={activeStage}
            imageScale={scrubbedImageScale}
          />
        </div>

        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Column with Scroll-Scrubbed Connecting Line */}
          <div className="relative space-y-6 lg:col-span-6 lg:space-y-24 lg:pb-16 lg:pl-8">
            {/* Scroll-scrubbed vertical orange connecting track (Desktop) */}
            <div
              aria-hidden="true"
              className="absolute bottom-24 left-0 top-4 hidden w-[2px] overflow-hidden rounded-full bg-white/15 lg:block"
            >
              <motion.div
                style={{ scaleY: scrubbedLineScale }}
                className="h-full w-full origin-top rounded-full bg-[#FF5500]"
              />
            </div>

            {STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <div
                  key={stage.id}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveStage(idx)}
                  className={`relative cursor-pointer rounded-3xl border p-6 transition-all duration-300 sm:p-8 ${
                    isActive
                      ? "border-[#FF5500]/75 bg-white/[0.04] opacity-100"
                      : "border-white/10 bg-transparent opacity-55 hover:opacity-85"
                  }`}
                >
                  {/* Active node dot on connecting line */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[37px] top-8 hidden h-3 w-3 rounded-full border-2 transition-colors lg:block ${
                      isActive
                        ? "border-[#FF5500] bg-[#FF5500] shadow-[0_0_12px_#FF5500]"
                        : "border-white/30 bg-[#0A0A0A]"
                    }`}
                  />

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
            <VisualViewport
              activeStage={activeStage}
              imageScale={scrubbedImageScale}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
