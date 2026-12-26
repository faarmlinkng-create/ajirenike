"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "outline-light" | "outline-dark" | "dark";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function MagneticButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.18;
    const y = (e.clientY - (top + height / 2)) * 0.18;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variantClasses: Record<typeof variant, string> = {
    primary:
      "bg-[#FF5500] text-white hover:bg-[#E64C00] shadow-[0_10px_30px_-10px_rgba(255,85,0,0.55)]",
    "outline-light":
      "border border-white/25 text-white hover:border-[#FF5500] hover:text-[#FF5500] bg-white/[0.03]",
    "outline-dark":
      "border border-[#0A0A0A]/25 text-[#0A0A0A] hover:border-[#FF5500] hover:text-[#FF5500] bg-transparent",
    dark: "bg-[#0A0A0A] text-white hover:bg-[#1E1E1E]",
  };

  const baseClasses = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3.5 text-xs font-semibold tracking-tight transition-colors duration-200 cursor-pointer select-none sm:px-7 sm:py-4 sm:text-sm ${
    disabled ? "opacity-50 pointer-events-none" : ""
  } ${variantClasses[variant]} ${className}`;

  const content = href ? (
    <Link href={href} className={baseClasses}>
      {children}
    </Link>
  ) : (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      className="inline-block"
    >
      {content}
    </motion.div>
  );
}
