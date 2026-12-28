"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, CheckCircle2, MessageSquare, Sparkles } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { HandwrittenUnderline } from "./HandwrittenNote";

const FADE_UP = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8F7F4] pb-14 pt-24 text-[#0A0A0A] sm:pb-20 sm:pt-32">
      {/* Subtle Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(10,10,10,0.12) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* Living Animated Ambient Glows */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 24, -12, 0], y: [0, -18, 12, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 top-8 h-[380px] w-[380px] rounded-full bg-[#FF5500]/14 blur-[110px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -20, 14, 0], y: [0, 18, -10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-28 bottom-4 h-[320px] w-[320px] rounded-full bg-[#FF8C52]/12 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Headline + Opening Story */}
          <div className="lg:col-span-7">
            <motion.h1
              custom={0.05}
              initial="hidden"
              animate="visible"
              variants={FADE_UP}
              className="font-display text-[2.45rem] font-bold leading-[1.05] tracking-[-0.035em] text-[#0A0A0A] sm:text-6xl lg:text-[4.15rem]"
            >
              Build a business that keeps{" "}
              <HandwrittenUnderline className="text-[#0A0A0A]">
                selling
              </HandwrittenUnderline>{" "}
              even when you step away.
            </motion.h1>

            {/* Opening Story That Pulls the Reader Straight In */}
            <motion.div
              custom={0.16}
              initial="hidden"
              animate="visible"
              variants={FADE_UP}
              className="mt-6 max-w-xl space-y-4 text-[15px] leading-[1.78] text-[#2F2F2F] sm:text-lg"
            >
              <p>
                About 7 years ago, I built a startup I truly believed in. I put
                in my own savings, brought in investors, and thought having a
                good product was enough. It was not. Nobody knew we existed,
                and I lost everything.
              </p>
              <p>
                That season forced me to study how people actually buy. Not
                trends, not dancing on camera, and not shouting &ldquo;buy
                now&rdquo; every morning. Real human psychology and how a brand
                fits into everyday life. Today, that is how I help founders
                build brands customers genuinely love and buy from consistently.
              </p>
            </motion.div>

            {/* Clean Action Buttons */}
            <motion.div
              custom={0.28}
              initial="hidden"
              animate="visible"
              variants={FADE_UP}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton href="/book" variant="primary">
                Work With Me
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
              <MagneticButton href="#growth-system" variant="outline-dark">
                See How 8FS Works
                <ArrowDown className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </motion.div>

            <motion.p
              custom={0.36}
              initial="hidden"
              animate="visible"
              variants={FADE_UP}
              className="mt-4 text-xs font-semibold tracking-wide text-[#555555]"
            >
              I only work with{" "}
              <span className="font-bold text-[#FF5500]">
                5 brands every month
              </span>{" "}
              so I can build with you 1-on-1.
            </motion.p>
          </div>

          {/* Right: Animated Live Brand & System Showcase Card */}
          <motion.div
            custom={0.22}
            initial="hidden"
            animate="visible"
            variants={FADE_UP}
            className="lg:col-span-5"
          >
            <div className="relative flex aspect-[4/4.7] flex-col justify-between overflow-hidden rounded-2xl border border-[#0A0A0A]/12 bg-[#0F0F0F] p-5 text-white shadow-2xl sm:p-6">
              {/* Slow Breathing Backdrop Motion */}
              <motion.img
                src="/images/hero-city.jpg"
                alt="Ajirenike brand backdrop"
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 h-full w-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-[#0A0A0A]/25" />

              {/* Top Live Activity Pill */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="glass-dark inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white/90">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5500] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5500]" />
                  </span>
                  .ajirenike
                </span>

                <span className="glass-dark inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[11px] font-medium text-[#FF8C52]">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  Systems Running 24/7
                </span>
              </div>

              {/* Animated Floating Live Conversion Signals */}
              <div className="relative z-10 my-auto space-y-3 py-4">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="glass-dark rounded-xl p-3.5 shadow-lg"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FF5500]/20 text-[#FF5500]">
                        <MessageSquare className="h-3.5 w-3.5" />
                      </span>
                      <p className="text-xs font-semibold text-white">
                        WhatsApp Buyer Inquiry · 11:42 PM
                      </p>
                    </div>
                    <span className="whitespace-nowrap rounded bg-[#FF5500]/20 px-2 py-0.5 text-[10px] font-bold text-[#FF8C52]">
                      3s reply
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-white/70">
                    Product matched, objection answered, and payment link sent
                    automatically while the founder slept.
                  </p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{
                    duration: 5.2,
                    delay: 0.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="glass-dark ml-6 rounded-xl p-3.5 shadow-lg"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF5500]" />
                    <p className="text-xs font-semibold text-white">
                      Order Confirmed &amp; Follow-Up Scheduled
                    </p>
                  </div>
                  <p className="mt-1 text-[11px] text-white/65">
                    Acquisition → Conversion → Retention working as one loop.
                  </p>
                </motion.div>
              </div>

              {/* Bottom Signature Truth Card */}
              <div className="relative z-10 rounded-xl bg-white/95 p-4 text-left shadow-lg backdrop-blur-md sm:p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF5500]">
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
