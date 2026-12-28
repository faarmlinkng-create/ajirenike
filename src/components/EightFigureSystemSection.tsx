"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
    title:
      "I build your sales engine so you can step away without losing buyers.",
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
    title: "How the entire Eight-Figure System works from start to finish.",
    story:
      "Every single piece feeds the next: your irresistible offer meets steady storytelling and ads, flows straight into 24/7 AI sales, and loops back through warm retention so your brand grows calmly while you live your life.",
    outcome: "Start-to-finish automated growth system",
    caption:
      "Offer -> Discovery -> 24/7 Sales -> Repeat Buyers (One Connected System)",
  },
];

function HandDrawnSketch({
  stepIndex,
  isInView,
}: {
  stepIndex: number;
  isInView: boolean;
}) {
  if (stepIndex === 0) {
    return (
      <svg
        viewBox="0 0 460 245"
        className="block h-auto w-full min-h-[180px]"
        fill="none"
        role="img"
        aria-label="Hand-drawn sketch of Offer and Buyer Psychology"
      >
        <motion.path
          d="M 78 68 C 102 64, 118 82, 116 106 C 114 132, 92 146, 68 142 C 44 138, 34 116, 38 92 C 42 72, 58 66, 78 68 Z"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.65 }}
        />
        <motion.text
          x="76"
          y="102"
          fill="#FFFFFF"
          fontSize="16"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.35 }}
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
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5 }}
        >
          (real needs)
        </motion.text>

        <motion.path
          d="M 124 106 C 165 88, 195 88, 232 98"
          stroke="#FF5500"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        />
        <motion.path
          d="M 222 88 L 236 99 L 220 108"
          stroke="#FF5500"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.25, delay: 1.0 }}
        />

        <motion.path
          d="M 250 42 L 424 38 L 428 104 L 248 108 Z"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.6, delay: 1.05 }}
        />
        <motion.text
          x="338"
          y="68"
          fill="#FF5500"
          fontSize="17"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.4 }}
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
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.5 }}
        >
          Builds instant trust
        </motion.text>

        <motion.path
          d="M 252 134 L 426 130 L 424 202 L 248 204 Z"
          stroke="#FF5500"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.6, delay: 1.55 }}
        />
        <motion.text
          x="338"
          y="162"
          fill="#FFFFFF"
          fontSize="18"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.9 }}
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
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 2.05 }}
        >
          Beats cheaper competitors!
        </motion.text>

        <motion.path
          d="M 42 198 C 102 190, 158 190, 212 196"
          stroke="#FF5500"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.45, delay: 2.15 }}
        />
        <motion.text
          x="126"
          y="186"
          fill="rgba(255,255,255,0.8)"
          fontSize="15"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 2.1 }}
        >
          Zero cheap discounts
        </motion.text>
      </svg>
    );
  }

  if (stepIndex === 1) {
    return (
      <svg
        viewBox="0 0 460 245"
        className="block h-auto w-full min-h-[180px]"
        fill="none"
        role="img"
        aria-label="Hand-drawn sketch of Story and Buyer Discovery"
      >
        {[
          { y: 54, label: "Storytelling Content" },
          { y: 124, label: "Meta & Google Ads" },
          { y: 194, label: "Media & Interviews" },
        ].map((item, idx) => (
          <g key={item.label}>
            <motion.path
              d={`M 26 ${item.y - 22} L 178 ${item.y - 24} L 180 ${item.y + 20} L 24 ${item.y + 22} Z`}
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.25 }}
            />
            <motion.text
              x="102"
              y={item.y + 5}
              fill="#FFFFFF"
              fontSize="16"
              textAnchor="middle"
              className="font-hand"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: idx * 0.25 + 0.2 }}
            >
              {item.label}
            </motion.text>
            <motion.path
              d={`M 188 ${item.y} C 228 ${item.y}, 244 124, 286 124`}
              stroke="#FF5500"
              strokeWidth="2.6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.45, delay: 0.8 + idx * 0.14 }}
            />
          </g>
        ))}

        <motion.path
          d="M 276 114 L 290 124 L 276 134"
          stroke="#FF5500"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.25, delay: 1.35 }}
        />

        <motion.path
          d="M 366 64 C 414 60, 438 92, 434 128 C 430 168, 396 192, 356 186 C 314 180, 296 148, 302 112 C 308 78, 334 66, 366 64 Z"
          stroke="#FF5500"
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.65, delay: 1.45 }}
        />
        <motion.text
          x="368"
          y="120"
          fill="#FFFFFF"
          fontSize="19"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.85 }}
        >
          Your Brand
        </motion.text>
        <motion.text
          x="368"
          y="144"
          fill="#FF8C52"
          fontSize="14"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 2.0 }}
        >
          Warm buyers weekly!
        </motion.text>
      </svg>
    );
  }

  if (stepIndex === 2) {
    return (
      <svg
        viewBox="0 0 460 245"
        className="block h-auto w-full min-h-[180px]"
        fill="none"
        role="img"
        aria-label="Hand-drawn sketch of Automated WhatsApp Conversion"
      >
        <motion.path
          d="M 28 38 L 210 34 L 214 96 L 70 98 L 44 114 L 48 98 L 26 98 Z"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.6 }}
        />
        <motion.text
          x="120"
          y="62"
          fill="#FFFFFF"
          fontSize="15"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.35 }}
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
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5 }}
        >
          &ldquo;How much &amp; can I order?&rdquo;
        </motion.text>

        <motion.path
          d="M 222 72 C 254 80, 266 98, 266 118"
          stroke="#FF5500"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.45, delay: 0.6 }}
        />
        <motion.text
          x="292"
          y="86"
          fill="#FF5500"
          fontSize="15"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8 }}
        >
          3 sec reply!
        </motion.text>

        <motion.path
          d="M 164 126 L 426 122 L 428 190 L 398 190 L 404 208 L 374 190 L 162 192 Z"
          stroke="#FF5500"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.65, delay: 1.0 }}
        />
        <motion.text
          x="295"
          y="152"
          fill="#FFFFFF"
          fontSize="16"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.4 }}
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
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.55 }}
        >
          Sends price, answers doubts &amp; checkout link
        </motion.text>

        <motion.path
          d="M 38 176 L 54 192 L 88 156"
          stroke="#4ADE80"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.45, delay: 1.85 }}
        />
        <motion.text
          x="64"
          y="218"
          fill="#4ADE80"
          fontSize="16"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 2.0 }}
        >
          PAID while away!
        </motion.text>
      </svg>
    );
  }

  if (stepIndex === 3) {
    return (
      <svg
        viewBox="0 0 460 245"
        className="block h-auto w-full min-h-[180px]"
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
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.9 }}
        />
        <motion.path
          d="M 118 48 L 132 58 L 118 68"
          stroke="#FF5500"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.25, delay: 0.85 }}
        />
        <motion.text
          x="135"
          y="124"
          fill="#FFFFFF"
          fontSize="18"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.55 }}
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
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.75 }}
        >
          Day 1 -&gt; Day 7 -&gt; Day 30
        </motion.text>

        <motion.path
          d="M 264 196 L 428 196"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.4, delay: 1.05 }}
        />
        <motion.path
          d="M 264 196 L 264 62"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.4, delay: 1.05 }}
        />
        <motion.path
          d="M 272 184 C 310 176, 344 146, 376 108 C 396 84, 412 68, 426 56"
          stroke="#FF5500"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.8, delay: 1.35 }}
        />
        <motion.text
          x="354"
          y="46"
          fill="#FFFFFF"
          fontSize="17"
          textAnchor="middle"
          className="font-hand"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.95 }}
        >
          Repeat Buyers = Steady Growth
        </motion.text>
      </svg>
    );
  }

  const nodes = [
    { x: 56, label: "01 Offer", sub: "Psychology" },
    { x: 168, label: "02 Story", sub: "Ads & Media" },
    { x: 280, label: "03 Sales", sub: "24/7 AI Chat" },
    { x: 392, label: "04 Retain", sub: "Repeat Buy" },
  ];
  return (
    <svg
      viewBox="0 0 460 245"
      className="h-auto w-full"
      fill="none"
      role="img"
      aria-label="Complete hand-drawn 8-Figure System flow from start to finish"
    >
      <motion.text
        x="230"
        y="34"
        fill="#FF5500"
        fontSize="20"
        textAnchor="middle"
        className="font-hand"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.35 }}
      >
        The Full 8-Figure System (Start to Finish)
      </motion.text>

      {nodes.map((node, idx) => (
        <g key={node.label}>
          <motion.path
            d={`M ${node.x - 42} 76 L ${node.x + 42} 74 L ${node.x + 44} 138 L ${node.x - 44} 140 Z`}
            stroke={idx === 3 ? "#FF5500" : "#FFFFFF"}
            strokeWidth={idx === 3 ? "2.8" : "2.2"}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.3 }}
          />
          <motion.text
            x={node.x}
            y="102"
            fill="#FFFFFF"
            fontSize="15"
            textAnchor="middle"
            className="font-hand"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: idx * 0.3 + 0.15 }}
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
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: idx * 0.3 + 0.25 }}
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
              animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.3 + 0.28 }}
            />
          )}
        </g>
      ))}

      <motion.path
        d="M 392 148 C 392 204, 168 206, 168 152"
        stroke="#FF5500"
        strokeWidth="2.6"
        strokeDasharray="6 6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 0.85, delay: 1.35 }}
      />
      <motion.text
        x="280"
        y="222"
        fill="#FFFFFF"
        fontSize="16"
        textAnchor="middle"
        className="font-hand"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.95 }}
      >
        Compounding sales even when you step away!
      </motion.text>
    </svg>
  );
}

function SketchBoard({
  stepIndex,
  caption,
}: {
  stepIndex: number;
  caption: string;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(boardRef, { once: true, amount: 0.08 });

  return (
    <div
      ref={boardRef}
      className="relative overflow-hidden rounded-xl border border-white/12 bg-[#0B0B0B] p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="relative z-10">
        <HandDrawnSketch stepIndex={stepIndex} isInView={isInView} />
        <p className="font-hand mt-1 text-center text-lg text-[#FF8C52] sm:text-xl">
          {caption}
        </p>
      </div>
    </div>
  );
}

export function EightFigureSystemSection() {
  return (
    <section
      id="growth-system"
      className="relative bg-[#0A0A0A] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Clean Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
            THE EIGHT-FIGURE SYSTEM (8FS)
          </p>
          <h2 className="font-display mt-2.5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
            Let me sketch how I take your brand to steady growth.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            Scroll through each step below to watch how every piece connects
            from your first offer to compounding repeat sales.
          </p>
        </div>

        {/* 5 Sequential Scroll-Triggered Chapters (Each Card Immediately Paired With Its Own Hand-Drawn Sketch!) */}
        <div className="mt-10 space-y-6 sm:space-y-8">
          {STEPS.map((step, idx) => {
            const isFinal = idx === STEPS.length - 1;
            return (
              <div
                key={step.number}
                className={`grid items-center gap-6 overflow-hidden rounded-2xl border p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 ${
                  isFinal
                    ? "border-[#FF5500]/60 bg-[#141110]"
                    : "border-white/12 bg-[#111111]"
                }`}
              >
                {/* Step Narrative */}
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="whitespace-nowrap rounded-lg bg-[#FF5500] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      STEP {step.number} OF 05
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/65">
                      {step.tag}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-bold leading-snug text-white sm:text-3xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                    {step.story}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#FF5500]/15 px-3 py-1.5 text-xs font-semibold text-[#FF8C52]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FF5500]" />
                    <span>{step.outcome}</span>
                  </div>

                  {/* On Step 05 (Complete Start-to-Finish), Show the Main CTAs */}
                  {isFinal && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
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
                  )}
                </div>

                {/* Inline Hand-Drawn Sketchboard Immediately Next to / Below Each Step */}
                <div className="lg:col-span-7">
                  <SketchBoard stepIndex={idx} caption={step.caption} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
