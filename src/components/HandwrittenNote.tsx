"use client";

import { motion } from "framer-motion";

export function HandwrittenNote({
  children,
  className = "",
  rotate = -2,
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 8, rotate: rotate - 1 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`font-hand inline-block text-2xl sm:text-3xl text-[#FF5500] leading-snug ${className}`}
    >
      {children}
    </motion.span>
  );
}

export function HandwrittenUnderline({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 260 18"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 left-0 w-full h-3.5 text-[#FF5500]"
      >
        <motion.path
          d="M3 13.5C58 4.5 162 2.5 257 11.5"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.85, ease: "easeInOut" }}
        />
      </svg>
    </span>
  );
}
