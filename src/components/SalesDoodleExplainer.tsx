"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface DoodleProps {
  leftTop?: string;
  leftBottom?: string;
  arrowLabel?: string;
  rightTop?: string;
  rightBottom?: string;
  caption?: string;
}

export function SalesDoodleExplainer({
  leftTop = "Random Posts",
  leftBottom = "'How much?' DMs",
  arrowLabel = "The Shift",
  rightTop = "Clear Story + Offer",
  rightBottom = "Steady Daily Sales",
  caption = "When your message speaks to real buyer psychology, selling stops feeling forced.",
}: DoodleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0B0B0B] p-5 text-white sm:p-7"
    >
      {/* Subtle Dot-Grid Whiteboard Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative z-10">
        <svg
          viewBox="0 0 520 185"
          className="block h-auto w-full min-h-[145px]"
          fill="none"
          role="img"
          aria-label="Hand-drawn visual explanation of the shift from random selling to consistent sales"
        >
          {/* Left Box: Old Way (Dashed Faded) */}
          <motion.path
            d="M 18 34 L 182 30 L 186 126 L 14 130 Z"
            stroke="rgba(255,255,255,0.38)"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.6 }}
          />
          <motion.text
            x="100"
            y="68"
            fill="rgba(255,255,255,0.65)"
            fontSize="17"
            textAnchor="middle"
            className="font-hand"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.25 }}
          >
            {leftTop}
          </motion.text>
          <motion.text
            x="100"
            y="95"
            fill="rgba(255,255,255,0.45)"
            fontSize="14"
            textAnchor="middle"
            className="font-hand"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.35 }}
          >
            {leftBottom}
          </motion.text>
          <motion.text
            x="100"
            y="118"
            fill="#F87171"
            fontSize="13"
            textAnchor="middle"
            className="font-hand"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.45 }}
          >
            (stress + silence)
          </motion.text>

          {/* Curved Orange Marker Arrow */}
          <motion.path
            d="M 198 82 C 236 52, 274 52, 314 78"
            stroke="#FF5500"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.55, delay: 0.5 }}
          />
          <motion.path
            d="M 302 68 L 318 80 L 300 90"
            stroke="#FF5500"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.25, delay: 0.95 }}
          />
          <motion.text
            x="256"
            y="46"
            fill="#FF8C52"
            fontSize="16"
            textAnchor="middle"
            className="font-hand"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.7 }}
          >
            {arrowLabel}
          </motion.text>

          {/* Right Box: New Way (Bright Orange & Crisp White) */}
          <motion.path
            d="M 332 28 L 504 24 L 506 132 L 328 134 Z"
            stroke="#FF5500"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.65, delay: 1.0 }}
          />
          <motion.text
            x="418"
            y="68"
            fill="#FFFFFF"
            fontSize="18"
            textAnchor="middle"
            className="font-hand"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 1.25 }}
          >
            {rightTop}
          </motion.text>
          <motion.text
            x="418"
            y="96"
            fill="#FF8C52"
            fontSize="16"
            textAnchor="middle"
            className="font-hand"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 1.38 }}
          >
            {rightBottom}
          </motion.text>
          <motion.path
            d="M 358 112 C 398 106, 444 106, 478 112"
            stroke="#FF5500"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.4, delay: 1.48 }}
          />
        </svg>

        <p className="font-hand mt-1 text-center text-lg text-[#FF8C52] sm:text-xl">
          {caption}
        </p>
      </div>
    </div>
  );
}
