"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

interface Chapter {
  number: string;
  label: string;
  title: string;
  subtitle: string;
  proof: string;
}

const CHAPTERS: Chapter[] = [
  {
    number: "01",
    label: "THE RAW PRODUCT",
    title: "Every great brand starts as a quiet spark.",
    subtitle:
      "You built something people genuinely need. Right now, the attention around it is scattered and unpredictable.",
    proof: "Stage 01 | Raw Potential",
  },
  {
    number: "02",
    label: "THE STORY & DEMAND",
    title: "Your story pulls the right buyers straight to you.",
    subtitle:
      "Instead of shouting into the void, clear storytelling and focused campaigns bring warm buyers in every single week.",
    proof: "100,000+ Organic Views (Theecittii)",
  },
  {
    number: "03",
    label: "THE CONVERSION ENGINE",
    title: "Every interested buyer is guided cleanly to yes.",
    subtitle:
      "No more missed messages or slow replies. Ready buyers get helped immediately and pay smoothly, even when you step away.",
    proof: "₦75M Property Sold (Adeyemi Homes)",
  },
  {
    number: "04",
    label: "THE EIGHT-FIGURE BRAND",
    title: "Growth compounds calmly, month after month.",
    subtitle:
      "Warm follow-up turns first-time buyers into loyal customers so your business keeps scaling without burning you out.",
    proof: "₦500M+ LeadDyamond | ₦2B+ Total Driven",
  },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

export function CoffeeScrollJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pct, setPct] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth background morph from Warm Editorial White -> Deep Charcoal -> Obsidian Black
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.55, 1],
    ["#F8F7F4", "#1A1817", "#0F0F0F", "#0A0A0A"]
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    progressRef.current = latest;
    setPct(Math.round(latest * 100));
    if (latest < 0.25) setActiveIndex(0);
    else if (latest < 0.52) setActiveIndex(1);
    else if (latest < 0.78) setActiveIndex(2);
    else setActiveIndex(3);
  });

  // 60fps Scroll-Scrubbed Canvas Renderer (Coffee-Bean-to-Cup Style Morph)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Pre-generate deterministic particles (scattered in Stage 1 -> orbiting in Stage 2 -> locked grid in Stage 3 -> luminous bloom in Stage 4)
    const particles = Array.from({ length: 42 }, (_, i) => {
      const angle = (i / 42) * Math.PI * 2;
      const seedDist = 115 + ((i * 37) % 95);
      return {
        angle,
        seedX: Math.cos(angle * 1.7 + i) * seedDist,
        seedY: Math.sin(angle * 2.1 + i) * seedDist,
        orbitRadius: 72 + (i % 3) * 34,
        speed: 0.4 + (i % 5) * 0.14,
        size: 2.2 + (i % 3) * 1.1,
      };
    });

    let rafId = 0;
    let time = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (
        canvas.width !== Math.floor(rect.width * dpr) ||
        canvas.height !== Math.floor(rect.height * dpr)
      ) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const scaleFactor = Math.min(rect.width, rect.height) / 360;
      const p = progressRef.current; // 0.0 -> 1.0
      time += 0.012;

      const isLightBg = p < 0.22;
      const strokeBase = isLightBg
        ? "rgba(10, 10, 10, 0.14)"
        : "rgba(255, 255, 255, 0.14)";
      const coreText = isLightBg ? "#0A0A0A" : "#FFFFFF";

      // Stage blend weights
      const tOrbit = Math.max(0, Math.min(1, (p - 0.15) / 0.25)); // 0 -> 1 in Stage 2
      const tLock = Math.max(0, Math.min(1, (p - 0.45) / 0.25)); // 0 -> 1 in Stage 3
      const tBloom = Math.max(0, Math.min(1, (p - 0.72) / 0.25)); // 0 -> 1 in Stage 4

      // 1. Ambient Orange Radial Glow that intensifies as the system comes together
      const glowRadius = lerp(65, 165, p) * scaleFactor;
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, glowRadius);
      grad.addColorStop(0, `rgba(255, 85, 0, ${lerp(0.22, 0.42, p)})`);
      grad.addColorStop(0.55, `rgba(255, 85, 0, ${lerp(0.04, 0.14, p)})`);
      grad.addColorStop(1, "rgba(255, 85, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // 2. Outer Architectural Rings (Forming & Rotating with Scroll)
      const ringCount = 3;
      for (let r = 0; r < ringCount; r++) {
        const radius = (58 + r * 36 + tBloom * 14) * scaleFactor;
        const rotation = p * Math.PI * (r % 2 === 0 ? 1.8 : -1.4) + time * 0.25;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rotation);
        ctx.beginPath();
        ctx.setLineDash(r === 1 ? [8, 8] : []);
        ctx.strokeStyle =
          r === 0 && tLock > 0.3
            ? `rgba(255, 85, 0, ${0.35 + tLock * 0.5})`
            : strokeBase;
        ctx.lineWidth = r === 0 ? 1.8 : 1.1;
        ctx.arc(0, 0, radius, 0, Math.PI * (0.65 + p * 1.35));
        ctx.stroke();
        ctx.restore();
      }

      // 3. Precision Geometric Engine (Snaps in during Stage 3 -> Blooms in Stage 4)
      if (tLock > 0.02) {
        const sides = 6;
        const hexRadius = lerp(42, 76, tLock) * scaleFactor;
        const hexRot = p * Math.PI * 1.2 + time * 0.15;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(hexRot);
        ctx.beginPath();
        for (let i = 0; i <= sides; i++) {
          const a = (i / sides) * Math.PI * 2;
          const x = Math.cos(a) * hexRadius;
          const y = Math.sin(a) * hexRadius;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(255, 85, 0, ${tLock * 0.85})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      // 4. Particles: Scattered Chaos (Stage 1) -> Orbiting Buyers (Stage 2) -> Connected Nodes (Stage 3) -> Compounding Halo (Stage 4)
      particles.forEach((pt, idx) => {
        const dynAngle = pt.angle + time * pt.speed * (0.4 + tOrbit) + p * 4.2;
        const orbitX = Math.cos(dynAngle) * pt.orbitRadius * scaleFactor;
        const orbitY = Math.sin(dynAngle) * pt.orbitRadius * scaleFactor;

        const lockAngle = (idx / 6) * Math.PI * 2 + p * Math.PI * 1.2;
        const lockDist = (idx % 2 === 0 ? 76 : 112) * scaleFactor;
        const lockX = Math.cos(lockAngle) * lockDist;
        const lockY = Math.sin(lockAngle) * lockDist;

        let x = lerp(pt.seedX * scaleFactor, orbitX, tOrbit);
        let y = lerp(pt.seedY * scaleFactor, orbitY, tOrbit);
        x = lerp(x, lockX, tLock * 0.75);
        y = lerp(y, lockY, tLock * 0.75);

        // Draw subtle connecting beams in Stage 3 & 4
        if (tLock > 0.25 && idx % 4 === 0) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + x, cy + y);
          ctx.strokeStyle = `rgba(255, 85, 0, ${(tLock - 0.25) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(cx + x, cy + y, pt.size * scaleFactor, 0, Math.PI * 2);
        const isOrangeNode = idx % 3 === 0 || tBloom > 0.4;
        ctx.fillStyle = isOrangeNode
          ? `rgba(255, 85, 0, ${lerp(0.55, 0.95, p)})`
          : isLightBg
          ? "rgba(10, 10, 10, 0.35)"
          : "rgba(255, 255, 255, 0.55)";
        ctx.fill();
      });

      // 5. Central Core Artifact (Raw Spark -> Expanding System -> .ajirenike Compounding Emblem)
      const coreRadius = lerp(16, 44, p) * scaleFactor;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      ctx.fillStyle = tBloom > 0.35 ? "#0A0A0A" : "#FF5500";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#FF5500";
      ctx.stroke();

      // Core Label / Brand Mark inside the Centerpiece
      ctx.fillStyle = tBloom > 0.35 ? "#FFFFFF" : coreText === "#0A0A0A" ? "#FFFFFF" : "#FFFFFF";
      ctx.font = `700 ${Math.round(13 * scaleFactor)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const coreLabel =
        p < 0.25 ? "01" : p < 0.52 ? "02" : p < 0.78 ? "8FS" : ".ajirenike";
      ctx.fillText(coreLabel, cx, cy);

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const current = CHAPTERS[activeIndex];
  const isLightPhase = activeIndex === 0;

  return (
    <motion.section
      ref={containerRef}
      id="growth-system"
      style={{ backgroundColor: bgColor }}
      className="relative h-[340vh] w-full transition-colors"
    >
      {/* Full-Viewport Pinned Stage (Like the Coffee Website!) */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden px-6 pb-8 pt-24 sm:px-8 sm:pb-10 sm:pt-28">
        {/* Top Row: Eyebrow + Scroll Percentage */}
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#FF5500]" />
            <span
              className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${
                isLightPhase ? "text-[#0A0A0A]" : "text-white/80"
              }`}
            >
              THE EIGHT-FIGURE SYSTEM | {current.number} / 04
            </span>
          </div>
          <span
            className={`font-display text-xs font-bold tracking-wider transition-colors duration-300 ${
              isLightPhase ? "text-[#0A0A0A]/55" : "text-white/50"
            }`}
          >
            {pct}%
          </span>
        </div>

        {/* Center Stage: Pinned Transforming Visual + Crisp Narrative */}
        <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clean Editorial Headline (Updates smoothly per chapter) */}
          <div className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF5500]">
              {current.label}
            </p>
            <h2
              className={`font-display mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.03em] transition-colors duration-300 sm:text-5xl ${
                isLightPhase ? "text-[#0A0A0A]" : "text-white"
              }`}
            >
              {current.title}
            </h2>
            <p
              className={`mx-auto mt-4 max-w-lg text-sm leading-relaxed transition-colors duration-300 sm:text-lg lg:mx-0 ${
                isLightPhase ? "text-[#3A3A3A]" : "text-white/75"
              }`}
            >
              {current.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <span
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  isLightPhase
                    ? "bg-[#0A0A0A]/8 text-[#0A0A0A]"
                    : "border border-white/15 bg-white/[0.06] text-white/90"
                }`}
              >
                {current.proof}
              </span>

              {activeIndex === 3 && (
                <MagneticButton href="/services/growth-system" variant="primary">
                  See 8FS Details
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </MagneticButton>
              )}
            </div>
          </div>

          {/* Right: 60fps Scroll-Scrubbed Transforming Canvas */}
          <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-6">
            <div className="relative h-[240px] w-[240px] sm:h-[340px] sm:w-[340px] lg:h-[420px] lg:w-[420px]">
              <canvas
                ref={canvasRef}
                className="h-full w-full"
                aria-label="Interactive scroll transformation showing a business growing into The Eight-Figure System"
              />
            </div>
          </div>
        </div>

        {/* Bottom Chapter Progress Strip */}
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {CHAPTERS.map((chap, idx) => {
              const active = idx === activeIndex;
              const passed = idx < activeIndex;
              return (
                <div key={chap.number} className="space-y-1.5">
                  <div
                    className={`h-1 w-full overflow-hidden rounded-full ${
                      isLightPhase ? "bg-[#0A0A0A]/12" : "bg-white/15"
                    }`}
                  >
                    <div
                      className={`h-full rounded-full bg-[#FF5500] transition-all duration-300 ${
                        passed ? "w-full" : active ? "w-2/3" : "w-0"
                      }`}
                    />
                  </div>
                  <p
                    className={`truncate text-[10px] font-bold uppercase tracking-wider sm:text-xs ${
                      active
                        ? "text-[#FF5500]"
                        : isLightPhase
                        ? "text-[#0A0A0A]/45"
                        : "text-white/45"
                    }`}
                  >
                    {chap.number} {chap.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
