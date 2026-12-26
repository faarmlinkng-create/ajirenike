"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { CASE_STUDIES } from "@/lib/content";
import { HandwrittenNote } from "./HandwrittenNote";
import { MagneticButton } from "./MagneticButton";

export function InteractiveProofSection() {
  const [selectedId, setSelectedId] = useState(CASE_STUDIES[0].id);
  const activeStudy =
    CASE_STUDIES.find((c) => c.id === selectedId) || CASE_STUDIES[0];

  return (
    <section className="relative bg-[#0A0A0A] py-20 text-white sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
              SELECTED WORK &amp; PROOF
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              Real brands and real systems built in the open.
            </h2>
          </div>
          <HandwrittenNote rotate={1}>
            Tap any project to read the full story
          </HandwrittenNote>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Clickable Project Cards Linking to Full Story Pages */}
          <div className="space-y-3.5 lg:col-span-5">
            {CASE_STUDIES.map((study) => {
              const isSelected = study.id === selectedId;
              return (
                <Link
                  key={study.id}
                  href={`/work/${study.id}`}
                  onMouseEnter={() => setSelectedId(study.id)}
                  onFocus={() => setSelectedId(study.id)}
                  className={`group block w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#FF5500] bg-[#FF5500]/10"
                      : "border-white/10 bg-white/[0.02] hover:border-[#FF5500]/70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-xl font-bold text-white group-hover:text-[#FF5500]">
                      {study.brand}
                    </span>
                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isSelected
                          ? "translate-x-0.5 -translate-y-0.5 text-[#FF5500]"
                          : "text-white/40 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5500]"
                      }`}
                    />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                    {study.category}
                  </p>
                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#FF5500]">
                      {study.metric}
                    </span>
                    <span className="text-xs font-semibold text-white/60 group-hover:text-white">
                      Read story →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Photographic Live Showcase Card (Desktop + Mobile Preview) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStudy.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden rounded-[2rem] border border-white/15 bg-[#121212]"
              >
                <div className="relative flex min-h-[300px] w-full flex-col justify-between overflow-hidden p-6 sm:min-h-[320px] sm:p-8">
                  <img
                    src={activeStudy.image}
                    alt={activeStudy.brand}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/55 to-black/35" />

                  <div className="relative z-10 flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-[#FF5500] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                      {activeStudy.metric}
                    </span>
                  </div>

                  <div className="relative z-10 mt-10">
                    <p className="font-hand text-2xl text-[#FF5500]">
                      {activeStudy.accentNote}
                    </p>
                    <h3 className="font-display mt-1.5 text-2xl font-bold leading-tight text-white sm:text-3xl">
                      {activeStudy.headline}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-base leading-relaxed text-white/75">
                    {activeStudy.story}
                  </p>

                  <div className="mt-6 grid gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-3">
                    {activeStudy.whatWeBuilt.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 rounded-xl bg-white/[0.03] p-3 text-xs leading-relaxed text-white/85"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5500]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                    <Link
                      href={`/work/${activeStudy.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#FF5500]"
                    >
                      Read full {activeStudy.brand} story
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <MagneticButton href="/book" variant="primary">
                      Build This For Your Brand
                    </MagneticButton>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
