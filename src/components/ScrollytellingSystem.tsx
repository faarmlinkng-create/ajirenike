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
    tag: "ACQUISITION",
    title: "Bring the right buyers to your door every single day.",
    handwritten: "Not just views, real buyers.",
    image: "/images/stage-acquisition.jpg",
    body: "We bring your content and paid ads together under one roof. We map out your content ideas, write natural scripts in your voice, design scroll-stopping creatives, and launch Meta and Google ads alongside organic content, DM flows, and optional partnerships.",
    chips: ["Content & Scripts", "Marketing Creatives", "Meta & Google Ads", "Partnerships"],
    floatingBadgeTitle: "ACQUISITION ENGINE",
    floatingBadgeValue: "Consistent Daily Buyer Traffic",
    floatingNote: "Organic stories + targeted ads feeding one clear path.",
  },
  {
    id: 1,
    code: "02",
    tag: "CONVERSION",
    title: "Turn interest into sales even while you sleep.",
    handwritten: "Just like Chatty and Sarah.",
    image: "/images/stage-conversion.jpg",
    body: "The moment someone clicks your ad or sends a message, your AI-powered WhatsApp conversion system steps in. Just like Chatty for Locari and Sarah for Cecile Etoile, it talks naturally with customers, answers questions, guides them to the right offer, closes bookings or orders, and follows up automatically.",
    chips: ["AI WhatsApp System", "Conversion Website", "Instant Qualification", "Automated Follow-Up"],
    floatingBadgeTitle: "CONVERSION LAYER",
    floatingBadgeValue: "24/7 Instant Buyer Response",
    floatingNote: "Every warm question answered in seconds, zero waiting.",
  },
  {
    id: 2,
    code: "03",
    tag: "RETENTION",
    title: "Keep every interested lead warm until they are ready to buy.",
    handwritten: "Where real profit compounds.",
    image: "/images/stage-retention.jpg",
    body: "Many great customers simply need a little more time before saying yes. We install your CRM and automated follow-up sequences so everyone who ever showed interest stays connected to your brand, hears from you naturally, and comes back to buy again and again.",
    chips: ["Custom CRM Pipeline", "WhatsApp & Email Follow-Up", "Lead Reactivation", "Repeat Buyers"],
    floatingBadgeTitle: "RETENTION LOOP",
    floatingBadgeValue: "Compounding Lifetime Revenue",
    floatingNote: "Today's audience turns smoothly into next month's sales.",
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
      {/* Crossfading Full-Bleed Real Photography */}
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

      {/* Editorial Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/45 to-black/25" />

      {/* Top Glass Stage Pill */}
      <div className="absolute inset-x-5 top-5 flex items-center justify-between">
        <div className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wider text-white">
          <span className="h-2 w-2 rounded-full bg-[#FF5500]" />
          STAGE {stage.code} OF 03
        </div>
        <div className="glass-dark flex h-10 w-10 items-center justify-center rounded-full text-[#FF5500]">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {/* Bottom Floating Glass System Readout */}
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

            {/* Progress Bars */}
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
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
              THE GROWTH SYSTEM
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              Three connected stages that turn attention into predictable
              revenue.
            </h2>
          </div>
          <HandwrittenNote rotate={-1}>
            Scroll through to see how each stage connects ↓
          </HandwrittenNote>
        </div>

        {/* Mobile Quick Stage Switcher */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-1 no-scrollbar lg:hidden">
          {STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStage(stage.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeStage === stage.id
                  ? "bg-[#FF5500] text-white"
                  : "border border-white/15 bg-white/5 text-white/75"
              }`}
            >
              {stage.code} {stage.tag}
            </button>
          ))}
        </div>

        {/* Mobile Visual Viewport */}
        <div className="mt-6 lg:hidden">
          <VisualViewport activeStage={activeStage} />
        </div>

        {/* Desktop Scrollytelling Layout */}
        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start">
          {/* Left Scroll Narrative */}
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
                Explore The Growth System
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Right Pinned Photographic Viewport (Desktop) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
            <VisualViewport activeStage={activeStage} />
          </div>
        </div>
      </div>
    </section>
  );
}
