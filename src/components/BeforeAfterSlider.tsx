"use client";

import { useRef, useState } from "react";
import { MoveHorizontal, CheckCircle2, XCircle } from "lucide-react";
import { HandwrittenNote } from "./HandwrittenNote";

export function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(8, Math.min(clientX - rect.left, rect.width - 8));
    setSliderPos((x / rect.width) * 100);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section className="relative bg-[#F8F7F4] py-20 text-[#0A0A0A] sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
              THE TRANSFORMATION
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
              Drag to see the shift inside your business.
            </h2>
          </div>
          <HandwrittenNote rotate={1}>
            Slide left or right to compare ↔
          </HandwrittenNote>
        </div>

        {/* Quick Tap Presets (Helpful on Mobile) */}
        <div className="mt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSliderPos(85)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              sliderPos > 65
                ? "bg-[#0A0A0A] text-white"
                : "border border-[#0A0A0A]/15 bg-white text-[#525252]"
            }`}
          >
            See Before
          </button>
          <button
            type="button"
            onClick={() => setSliderPos(50)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              sliderPos >= 35 && sliderPos <= 65
                ? "bg-[#0A0A0A] text-white"
                : "border border-[#0A0A0A]/15 bg-white text-[#525252]"
            }`}
          >
            Split View
          </button>
          <button
            type="button"
            onClick={() => setSliderPos(15)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              sliderPos < 35
                ? "bg-[#FF5500] text-white"
                : "border border-[#0A0A0A]/15 bg-white text-[#525252]"
            }`}
          >
            See After 8FS
          </button>
        </div>

        {/* Interactive Split Drag Stage */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative mt-5 h-[430px] w-full cursor-ew-resize select-none overflow-hidden rounded-[2rem] border border-[#0A0A0A]/12 shadow-2xl touch-none sm:h-[460px]"
        >
          {/* RIGHT / BASE LAYER: AFTER 8FS (BRIGHT, CALM, COMPOUNDING) */}
          <div className="absolute inset-0 flex flex-col justify-between bg-white p-6 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#FF5500] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                AFTER | THE EIGHT-FIGURE SYSTEM
              </span>
              <span className="hidden text-xs font-semibold text-[#FF5500] sm:inline">
                Calm, Predictable Growth
              </span>
            </div>

            <div className="my-auto grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#FF5500]/25 bg-[#FFF7F2] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF5500]">
                  Monthly Revenue
                </p>
                <p className="font-display mt-1 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                  Steady &amp; Compounding
                </p>
                <p className="mt-1.5 text-xs text-[#4A4A4A]">
                  Each month builds cleanly on the warm audience already in your
                  world.
                </p>
              </div>
              <div className="rounded-2xl border border-[#0A0A0A]/10 bg-[#F8F7F4] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Founder Freedom
                </p>
                <p className="font-display mt-1 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                  Sales Move Without You
                </p>
                <p className="mt-1.5 text-xs text-[#4A4A4A]">
                  Take a week off knowing ready buyers are attended to in
                  seconds.
                </p>
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              {[
                "Steady weekly buyer demand",
                "Instant replies & smooth checkout",
                "Automated human follow-up",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl bg-[#F8F7F4] px-3.5 py-2.5 text-xs font-semibold text-[#0A0A0A]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF5500]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* LEFT / CLIPPED OVERLAY LAYER: BEFORE 8FS (DARK, CHAOTIC, MANUAL) */}
          <div
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            className="absolute inset-0 flex flex-col justify-between bg-[#141414] p-6 text-white sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white/80">
                BEFORE | CARRYING IT ALONE
              </span>
              <span className="hidden text-xs font-medium text-white/45 sm:inline">
                Unpredictable Hustle
              </span>
            </div>

            <div className="my-auto grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-white/50">
                  Monthly Revenue
                </p>
                <p className="font-display mt-1 text-2xl font-bold text-white/90 sm:text-3xl">
                  Up &amp; Down Rollercoaster
                </p>
                <p className="mt-1.5 text-xs text-white/55">
                  One good month followed by starting from scratch the very next
                  month.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-white/50">
                  Founder Stress
                </p>
                <p className="font-display mt-1 text-2xl font-bold text-white/90 sm:text-3xl">
                  Glued To Your Phone
                </p>
                <p className="mt-1.5 text-xs text-white/55">
                  Step away for a weekend and warm buyers go cold waiting for a
                  reply.
                </p>
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              {[
                "Guessing where leads come from",
                "Slow manual DM replies",
                "Warm leads forgotten next week",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl bg-white/[0.05] px-3.5 py-2.5 text-xs font-medium text-white/65"
                >
                  <XCircle className="h-4 w-4 shrink-0 text-white/35" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* VERTICAL DRAG HANDLE */}
          <div
            style={{ left: `${sliderPos}%` }}
            className="pointer-events-none absolute inset-y-0 z-20 -ml-[1.5px] w-[3px] bg-[#FF5500]"
          >
            <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[#FF5500] text-white shadow-[0_8px_30px_rgba(255,85,0,0.5)]">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
