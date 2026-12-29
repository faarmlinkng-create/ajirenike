"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const HEADLINE_LINES = [
  "Build a business",
  "that keeps selling",
  "even when you step away.",
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle editorial parallax as the visitor scrolls past the hero
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0A0A0A] pb-16 pt-28 text-white sm:pb-24 sm:pt-36"
    >
      {/* Full-Bleed Animated Cinematic Background */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/hero-city.jpg"
          alt=""
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/75 to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/45" />
      </motion.div>

      {/* Subtle Moving Warm Editorial Light Wash (Zero AI Sparkles) */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 45, -25, 0],
          y: [0, -25, 20, 0],
          opacity: [0.16, 0.24, 0.14, 0.16],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-[#FF5500] blur-[150px]"
      />

      {/* Crisp Architectural Framing Line Animating Across */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-[#FF5500]/60 via-white/15 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Kinetic Masked Headline + Opening Story */}
          <div className="lg:col-span-7">
            {/* Kinetic Masked Line-by-Line Reveal Headline */}
            <h1 className="font-display text-[2.45rem] font-bold leading-[1.06] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.25rem]">
              {HEADLINE_LINES.map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.08 + idx * 0.13,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {idx === 1 ? (
                      <>
                        that keeps{" "}
                        <span className="relative inline-block text-white">
                          selling
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 220 18"
                            fill="none"
                            className="pointer-events-none absolute -bottom-1.5 left-0 h-3.5 w-full"
                            preserveAspectRatio="none"
                          >
                            <motion.path
                              d="M3 13 C 62 4, 152 3, 217 11"
                              stroke="#FF5500"
                              strokeWidth="4.5"
                              strokeLinecap="round"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{
                                duration: 0.85,
                                delay: 0.55,
                                ease: "easeOut",
                              }}
                            />
                          </svg>
                        </span>
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Opening Story — 3 Scannable Editorial Beats With Visual Emphasis */}
            <div className="mt-7 max-w-xl space-y-4 border-l-2 border-[#FF5500]/60 pl-4 text-[15px] leading-[1.8] text-white/75 sm:pl-5 sm:text-[17px]">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                About seven years ago, I built a startup I truly believed in. I
                put in my own savings, brought in investors, and thought having
                just a good product was enough.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
              >
                But trust me,{" "}
                <span className="font-semibold text-white">
                  it is clearly not.
                </span>{" "}
                Nobody knew we existed, customers were not coming in, and
                because of that,{" "}
                <span className="font-semibold text-white">
                  I lost everything.
                </span>
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.71, ease: [0.22, 1, 0.36, 1] }}
              >
                That season forced me to study how people actually buy, without
                dancing on camera or shouting &ldquo;buy now&rdquo; every
                moment. I use{" "}
                <span className="font-semibold text-white">
                  real human psychology and how a brand fits into everyday life
                </span>{" "}
                to help brands drive{" "}
                <span className="font-semibold text-[#FF8C52]">
                  eight to nine figures in revenue
                </span>
                , and today, that is how I help founders build brands customers
                genuinely love and buy from consistently.
              </motion.p>
            </div>

            {/* Clean Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.68,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton href="/book" variant="primary">
                Work With Me
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
              <MagneticButton href="#growth-system" variant="outline-light">
                See How 8FS Works
                <ArrowDown className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.82 }}
              className="mt-5 text-xs font-medium tracking-wide text-white/60"
            >
              I only work with{" "}
              <span className="font-semibold text-[#FF5500]">
                5 brands every month
              </span>{" "}
              so I can build with you 1-on-1.
            </motion.p>
          </div>

          {/* Right: Clean Editorial Founder Frame (No Sparkles, No Fake Notifications) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <div className="relative flex aspect-[4/4.6] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#121212] p-5 text-white shadow-2xl sm:p-6">
              {/* Founder Portrait With Subtle Editorial Motion */}
              <motion.img
                src="/images/ajirenike-portrait.jpg"
                alt="Ajirenike — Marketing Strategist & Business Builder"
                animate={{ scale: [1, 1.035, 1] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 h-full w-full object-cover object-top opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/20 to-transparent" />

              {/* Clean Minimal Brand Mark */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="glass-dark inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white">
                  <span className="h-2 w-2 rounded-full bg-[#FF5500]" />
                  ajirenike
                </span>
              </div>

              {/* Bottom Signature Truth Card */}
              <div className="relative z-10 rounded-xl bg-white/95 p-5 text-left shadow-xl backdrop-blur-md">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF5500]">
                  THE TRUTH
                </p>
                <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#0A0A0A]">
                  Trust me, the best products sometimes do not win.
                </p>
                <p className="mt-1 text-xs font-medium leading-relaxed text-[#3A3A3A] sm:text-sm">
                  Most of the time, it is the business with the clearest system
                  that actually wins.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
