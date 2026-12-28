"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { MagneticButton } from "./MagneticButton";

interface StepItem {
  number: string;
  tag: string;
  title: string;
  story: string;
  outcome: string;
  caption: string;
}

const STEPS: StepItem[] = [
  {
    number: "01",
    tag: "OFFER & PSYCHOLOGY",
    title: "I start by making your offer impossible to ignore.",
    story:
      "Before spending a single naira on ads, I study your product and the real psychology of your buyers. Together, I help you build at least two clear offers people actually want to buy from you instead of a competitor.",
    outcome: "Clear positioning & 2+ irresistible offers",
    caption: "Psychology first -> 2 offers buyers actually want",
  },
  {
    number: "02",
    tag: "STORY & DISCOVERY",
    title: "I put your story in front of ready buyers every week.",
    story:
      "You do not need to dance on TikTok or slap 'buy now' on random photos. I map out your storytelling content, paid ads, and media angles in the exact language your market understands so warm buyers find you consistently.",
    outcome: "Consistent weekly buyer attention",
    caption: "Stories + Ads + Media -> pulling warm buyers straight in",
  },
  {
    number: "03",
    tag: "AUTOMATED CONVERSION",
    title: "I build your sales engine so you can step away without losing buyers.",
    story:
      "When volume picks up, replying manually from morning to night burns you out. I connect your website and AI-powered WhatsApp assistant so buyers get prices, answers, and checkout links in seconds, even while you travel.",
    outcome: "Under 4-second replies & 24/7 sales",
    caption: "Message arrives -> 3s AI reply -> Paid order while you rest",
  },
  {
    number: "04",
    tag: "RETENTION & REPEAT BUYERS",
    title: "I turn 'not today' into loyal customers who buy again.",
    story:
      "Most people do not buy the very first time they see you, and past buyers forget you if nobody checks in. I automate your follow-up so your brand stays warmly in their life and revenue compounds month after month.",
    outcome: "Compounding repeat revenue (₦2B+ proven)",
    caption: "Warm follow-up loop -> buyers keep coming back",
  },
  {
    number: "05",
    tag: "THE COMPLETE 8FS FLOW",
    title: "Watch the whole Eight-Figure System work in one shot.",
    story:
      "This is how every piece connects from start to finish: your irresistible offer meets steady storytelling and ads, flows straight into 24/7 AI sales, and loops back through warm retention so your brand grows calmly while you live your life.",
    outcome: "Start-to-finish automated growth system",
    caption: "Offer -> Discovery -> 24/7 Sales -> Repeat Buyers (One Connected System)",
  },
];

function HandDrawnSketch({
  stepIndex,
  drawKey,
}: {
  stepIndex: number;
  drawKey: number;
}) {
  // STEP 01: Buyer Head / Psychology -> Curved Arrow -> Offer 1 + Offer 2
  if (stepIndex === 0) {
    return (
      <svg
        key={`sketch-0-${drawKey}`}
        viewBox="0 0 460 250"
        className="h-auto w-full"
        fill="none"
        role="img"
        aria-label="Hand-drawn sketch of Offer and Buyer Psychology"
      >
        {/* Hand-drawn Buyer Circle */}
        <motion.path
          d="M 78 68 C 102 64, 118 82, 116 106 C 114 132, 92 146, 68 142 C 44 138, 34 116, 38 92 C 42 72, 58 66, 78 68 Z"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7 }}
        />
        <motion.text
          x="76"
          y="102"
          fill="#FFFFFF"
          fontSize="16"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Your Buyer
        </motion.text>
        <motion.text
          x="76"
          y="122"
          fill="#FF5500"
          fontSize="14"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          (real needs)
        </motion.text>

        {/* Curved Hand-Drawn Orange Arrow */}
        <motion.path
          d="M 124 106 C 165 88, 195 88, 232 98"
          stroke="#FF5500"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.55, delay: 0.65 }}
        />
        <motion.path
          d="M 222 88 L 236 99 L 220 108"
          stroke="#FF5500"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.25, delay: 1.15 }}
        />

        {/* Offer 1 Sketch Box */}
        <motion.path
          d="M 250 42 L 424 38 L 428 104 L 248 108 Z"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.65, delay: 1.25 }}
        />
        <motion.text
          x="338"
          y="68"
          fill="#FF5500"
          fontSize="17"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.65 }}
        >
          Offer 01: Easy First Yes
        </motion.text>
        <motion.text
          x="338"
          y="90"
          fill="rgba(255,255,255,0.75)"
          fontSize="13"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.75 }}
        >
          Builds instant trust
        </motion.text>

        {/* Offer 2 Sketch Box */}
        <motion.path
          d="M 252 134 L 426 130 L 424 202 L 248 204 Z"
          stroke="#FF5500"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.65, delay: 1.85 }}
        />
        <motion.text
          x="338"
          y="162"
          fill="#FFFFFF"
          fontSize="18"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.25 }}
        >
          Offer 02: Core Lifestyle Offer
        </motion.text>
        <motion.text
          x="338"
          y="186"
          fill="#FF8C52"
          fontSize="14"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
        >
          Beats cheaper competitors!
        </motion.text>

        {/* Bottom Handwritten Underline */}
        <motion.path
          d="M 42 198 C 102 190, 158 190, 212 196"
          stroke="#FF5500"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 2.5 }}
        />
        <motion.text
          x="126"
          y="186"
          fill="rgba(255,255,255,0.8)"
          fontSize="15"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.45 }}
        >
          Zero cheap discounts
        </motion.text>
      </svg>
    );
  }

  // STEP 02: 3 Channels (Stories, Paid Ads, Media) -> Converging Arrows -> Your Brand Magnet
  if (stepIndex === 1) {
    return (
      <svg
        key={`sketch-1-${drawKey}`}
        viewBox="0 0 460 250"
        className="h-auto w-full"
        fill="none"
        role="img"
        aria-label="Hand-drawn sketch of Story and Buyer Discovery"
      >
        {[
          { y: 54, label: "Storytelling Content" },
          { y: 126, label: "Meta & Google Ads" },
          { y: 198, label: "Media & Interviews" },
        ].map((item, idx) => (
          <g key={item.label}>
            <motion.path
              d={`M 26 ${item.y - 22} L 178 ${item.y - 24} L 180 ${item.y + 20} L 24 ${item.y + 22} Z`}
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: idx * 0.3 }}
            />
            <motion.text
              x="102"
              y={item.y + 5}
              fill="#FFFFFF"
              fontSize="16"
              textAnchor="middle"
              className="font-hand"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.3 + 0.25 }}
            >
              {item.label}
            </motion.text>
            <motion.path
              d={`M 188 ${item.y} C 228 ${item.y}, 244 126, 286 126`}
              stroke="#FF5500"
              strokeWidth="2.6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.95 + idx * 0.15 }}
            />
          </g>
        ))}

        {/* Arrowhead */}
        <motion.path
          d="M 276 116 L 290 126 L 276 136"
          stroke="#FF5500"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.25, delay: 1.55 }}
        />

        {/* Target Brand Hand-Drawn Circle */}
        <motion.path
          d="M 366 64 C 414 60, 438 92, 434 130 C 430 170, 396 194, 356 188 C 314 182, 296 150, 302 114 C 308 80, 334 66, 366 64 Z"
          stroke="#FF5500"
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 1.65 }}
        />
        <motion.text
          x="368"
          y="122"
          fill="#FFFFFF"
          fontSize="19"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.05 }}
        >
          Your Brand
        </motion.text>
        <motion.text
          x="368"
          y="146"
          fill="#FF8C52"
          fontSize="14"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
        >
          Warm buyers weekly!
        </motion.text>
      </svg>
    );
  }

  // STEP 03: Incoming Buyer Msg -> 3s AI Reply -> Paid Order Box
  if (stepIndex === 2) {
    return (
      <svg
        key={`sketch-2-${drawKey}`}
        viewBox="0 0 460 250"
        className="h-auto w-full"
        fill="none"
        role="img"
        aria-label="Hand-drawn sketch of Automated WhatsApp Conversion"
      >
        {/* Chat Bubble 1 (Buyer) */}
        <motion.path
          d="M 28 38 L 210 34 L 214 96 L 70 98 L 44 114 L 48 98 L 26 98 Z"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.65 }}
        />
        <motion.text
          x="120"
          y="62"
          fill="#FFFFFF"
          fontSize="15"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Buyer (11:14 PM):
        </motion.text>
        <motion.text
          x="120"
          y="82"
          fill="rgba(255,255,255,0.75)"
          fontSize="14"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          &ldquo;How much &amp; can I order?&rdquo;
        </motion.text>

        {/* Down-Right Orange Arrow */}
        <motion.path
          d="M 222 72 C 254 80, 266 98, 266 118"
          stroke="#FF5500"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 0.7 }}
        />
        <motion.text
          x="292"
          y="86"
          fill="#FF5500"
          fontSize="15"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          3 sec reply!
        </motion.text>

        {/* Chat Bubble 2 (AI Assistant) */}
        <motion.path
          d="M 164 126 L 426 122 L 428 190 L 398 190 L 404 208 L 374 190 L 162 192 Z"
          stroke="#FF5500"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 1.15 }}
        />
        <motion.text
          x="295"
          y="152"
          fill="#FFFFFF"
          fontSize="16"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.55 }}
        >
          AI Assistant (Chatty / Sarah style)
        </motion.text>
        <motion.text
          x="295"
          y="174"
          fill="#FF8C52"
          fontSize="14"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
        >
          Sends price, answers doubts &amp; checkout link
        </motion.text>

        {/* Paid Checkmark Badge */}
        <motion.path
          d="M 38 176 L 54 192 L 88 156"
          stroke="#4ADE80"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 2.0 }}
        />
        <motion.text
          x="64"
          y="218"
          fill="#4ADE80"
          fontSize="16"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
        >
          PAID while away!
        </motion.text>
      </svg>
    );
  }

  // STEP 04: Circular Retention Loop + Upward Compounding Curve
  if (stepIndex === 3) {
    return (
      <svg
        key={`sketch-3-${drawKey}`}
        viewBox="0 0 460 250"
        className="h-auto w-full"
        fill="none"
        role="img"
        aria-label="Hand-drawn sketch of Retention and Repeat Revenue Loop"
      >
        <motion.path
          d="M 135 58 C 188 54, 224 90, 220 138 C 216 186, 174 214, 124 210 C 74 206, 44 166, 50 120 C 56 80, 88 60, 128 58"
          stroke="#FF5500"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.0 }}
        />
        <motion.path
          d="M 118 48 L 132 58 L 118 68"
          stroke="#FF5500"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.25, delay: 0.95 }}
        />
        <motion.text
          x="135"
          y="124"
          fill="#FFFFFF"
          fontSize="18"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Follow-Up Loop
        </motion.text>
        <motion.text
          x="135"
          y="146"
          fill="#FF8C52"
          fontSize="14"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
        >
          Day 1 -&gt; Day 7 -&gt; Day 30
        </motion.text>

        <motion.path
          d="M 264 196 L 428 196"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, delay: 1.15 }}
        />
        <motion.path
          d="M 264 196 L 264 62"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, delay: 1.15 }}
        />
        <motion.path
          d="M 272 184 C 310 176, 344 146, 376 108 C 396 84, 412 68, 426 56"
          stroke="#FF5500"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.85, delay: 1.45 }}
        />
        <motion.text
          x="354"
          y="46"
          fill="#FFFFFF"
          fontSize="17"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.15 }}
        >
          Repeat Buyers = Steady Growth
        </motion.text>
      </svg>
    );
  }

  // STEP 05: Complete Start-to-Finish One-Shot 8FS Master Blueprint
  const nodes = [
    { x: 56, label: "01 Offer", sub: "Psychology" },
    { x: 168, label: "02 Story", sub: "Ads & Media" },
    { x: 280, label: "03 Sales", sub: "24/7 AI Chat" },
    { x: 392, label: "04 Retain", sub: "Repeat Buy" },
  ];
  return (
    <svg
      key={`sketch-4-${drawKey}`}
      viewBox="0 0 460 250"
      className="h-auto w-full"
      fill="none"
      role="img"
      aria-label="Complete hand-drawn 8-Figure System flow from start to finish"
    >
      {/* Top Handwritten Title */}
      <motion.text
        x="230"
        y="34"
        fill="#FF5500"
        fontSize="20"
        textAnchor="middle"
        className="font-hand"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        The Full 8-Figure System (Start to Finish)
      </motion.text>

      {/* 4 Connected Boxes + Arrows */}
      {nodes.map((node, idx) => (
        <g key={node.label}>
          <motion.path
            d={`M ${node.x - 42} 76 L ${node.x + 42} 74 L ${node.x + 44} 138 L ${node.x - 44} 140 Z`}
            stroke={idx === 3 ? "#FF5500" : "#FFFFFF"}
            strokeWidth={idx === 3 ? "2.8" : "2.2"}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: idx * 0.35 }}
          />
          <motion.text
            x={node.x}
            y="102"
            fill="#FFFFFF"
            fontSize="15"
            textAnchor="middle"
            className="font-hand"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: idx * 0.35 + 0.2 }}
          >
            {node.label}
          </motion.text>
          <motion.text
            x={node.x}
            y="124"
            fill="#FF8C52"
            fontSize="13"
            textAnchor="middle"
            className="font-hand"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: idx * 0.35 + 0.3 }}
          >
            {node.sub}
          </motion.text>

          {idx < 3 && (
            <motion.path
              d={`M ${node.x + 48} 107 L ${node.x + 64} 107`}
              stroke="#FF5500"
              strokeWidth="2.8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.25, delay: idx * 0.35 + 0.32 }}
            />
          )}
        </g>
      ))}

      {/* Bottom Return Loop Arrow (Retention feeds back into steady growth!) */}
      <motion.path
        d="M 392 148 C 392 204, 168 206, 168 152"
        stroke="#FF5500"
        strokeWidth="2.6"
        strokeDasharray="6 6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 1.5 }}
      />
      <motion.text
        x="280"
        y="222"
        fill="#FFFFFF"
        fontSize="16"
        textAnchor="middle"
        className="font-hand"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1 }}
      >
        Compounding sales even when you step away!
      </motion.text>
    </svg>
  );
}

export function EightFigureSystemSection() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [drawKey, setDrawKey] = useState(0);
  const current = STEPS[active];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % STEPS.length);
      setDrawKey((k) => k + 1);
    }, 5500);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const handleSelectStep = (idx: number) => {
    setActive(idx);
    setDrawKey((k) => k + 1);
    setAutoPlay(false);
  };

  const handleReplay = () => {
    setDrawKey((k) => k + 1);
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
              Let me sketch how I take your brand to steady growth.
            </h2>
          </div>

          {/* Real Interactive Sketch Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white/90 transition-colors hover:border-[#FF5500]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#FF5500]" />
              Redraw Sketch
            </button>
            <button
              type="button"
              onClick={() => {
                setAutoPlay((prev) => !prev);
                setDrawKey((k) => k + 1);
              }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white/90 transition-colors hover:border-[#FF5500]"
            >
              {autoPlay ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#FF5500]" />
                  Pause Auto-Draw
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#FF5500]" />
                  Auto-Draw All 5
                </>
              )}
            </button>
          </div>
        </div>

        {/* Interactive 4-Step Storyboard + Live Hand-Drawn Sketchboard */}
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

          {/* Right: Live Hand-Drawn Blackboard Sketch Panel */}
          <div className="lg:col-span-6">
            <div className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#121212] p-6 sm:min-h-[490px] sm:p-8">
              {/* Subtle notebook dot grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              />

              {/* Top Single-Line Aligned Badges */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <span className="whitespace-nowrap rounded-lg bg-[#FF5500] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  STEP {current.number} OF 05
                </span>
                <span className="glass-dark whitespace-nowrap rounded-lg px-3.5 py-1.5 text-[11px] font-semibold text-white/90">
                  5 Brands / Month Max
                </span>
              </div>

              {/* Live Hand-Drawn SVG Marker Sketch */}
              <div className="relative z-10 my-4 flex flex-1 flex-col items-center justify-center">
                <HandDrawnSketch stepIndex={active} drawKey={drawKey} />
                <p className="font-hand mt-2 text-center text-xl text-[#FF8C52]">
                  {current.caption}
                </p>
              </div>

              {/* Bottom Step Progress + CTA */}
              <div className="relative z-10 space-y-4">
                <div className="grid grid-cols-5 gap-2">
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
                          idx <= active ? "w-full" : "w-0"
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
