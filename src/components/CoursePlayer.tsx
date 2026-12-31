"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  GraduationCap,
  Lock,
  Play,
  RotateCcw,
} from "lucide-react";
import type { StoreProduct } from "@/lib/products";

function resolveVideoEmbed(
  url?: string
): { kind: "iframe" | "video"; src: string } | null {
  if (!url?.trim()) return null;
  const trimmed = url.trim();

  // YouTube (watch, youtu.be, shorts, embed)
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      kind: "iframe",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`,
    };
  }

  // Vimeo
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      kind: "iframe",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    };
  }

  // Google Drive file link
  const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
  if (driveMatch) {
    return {
      kind: "iframe",
      src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  return { kind: "video", src: trimmed };
}

export function CoursePlayer({ product }: { product: StoreProduct }) {
  const modules = product.modules || [];
  const storageKey = `ajirenike_course_progress_${product.slug}`;
  const unlockKey = `ajirenike_unlocked_${product.slug}`;
  const isFree = product.priceNGN === 0 && product.priceUSD === 0;

  const [hasAccess, setHasAccess] = useState(false);
  const [checkedAccess, setCheckedAccess] = useState(false);
  const [gateName, setGateName] = useState("");
  const [gateEmail, setGateEmail] = useState("");
  const [gateWhatsapp, setGateWhatsapp] = useState("");
  const [gateLoading, setGateLoading] = useState(false);
  const [gateError, setGateError] = useState("");

  const [activeIndex, setActiveIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl =
        params.get("paid") === "true" || params.get("unlocked") === "1";
      if (fromUrl) {
        localStorage.setItem(unlockKey, "1");
        setHasAccess(true);
      } else if (localStorage.getItem(unlockKey) === "1") {
        setHasAccess(true);
      }
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        if (Array.isArray(parsed)) setCompletedIds(parsed);
      }
    } catch {
      // ignore storage errors
    } finally {
      setCheckedAccess(true);
    }
  }, [storageKey, unlockKey]);

  async function handleFreeGateSubmit(e: React.FormEvent) {
    e.preventDefault();
    setGateError("");
    if (!gateName.trim() || !gateEmail.trim() || !gateWhatsapp.trim()) {
      setGateError("Please enter your full name, email, and WhatsApp number.");
      return;
    }
    setGateLoading(true);
    try {
      const res = await fetch("/api/store-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: gateName.trim(),
          email: gateEmail.trim(),
          whatsapp: gateWhatsapp.trim(),
          productSlug: product.slug,
          currency: "NGN",
          paymentMethod: "Free Access",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setGateError(data.error || "Could not unlock course. Please try again.");
        return;
      }
      try {
        localStorage.setItem(unlockKey, "1");
      } catch {
        // ignore
      }
      setHasAccess(true);
    } catch {
      setGateError("Network issue. Please try again.");
    } finally {
      setGateLoading(false);
    }
  }

  const activeModule = modules[activeIndex];
  const progressPercent =
    modules.length > 0
      ? Math.round((completedIds.length / modules.length) * 100)
      : 0;

  function markModuleComplete(modId: string) {
    setCompletedIds((prev) => {
      const next = prev.includes(modId) ? prev : [...prev, modId];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  if (!checkedAccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0A0A0A] text-white/60">
        Loading course portal...
      </div>
    );
  }

  if (!hasAccess) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0A0A0A] px-5 pb-16 pt-28 text-white">
        <div className="w-full max-w-md rounded-2xl border border-white/12 bg-[#111111] p-7 shadow-2xl">
          <div className="flex items-center gap-2 text-[#FF5500]">
            <Lock className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">
              {isFree ? "UNLOCK FREE COURSE" : "COURSE ACCESS REQUIRED"}
            </span>
          </div>
          <h1 className="font-display mt-3 text-2xl font-bold text-white">
            {product.title}
          </h1>

          {isFree ? (
            <>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Enter your details below to unlock all lessons and receive your
                access link by email.
              </p>
              <form onSubmit={handleFreeGateSubmit} className="mt-5 space-y-3">
                <input
                  type="text"
                  required
                  value={gateName}
                  onChange={(e) => setGateName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5500]"
                />
                <input
                  type="email"
                  required
                  value={gateEmail}
                  onChange={(e) => setGateEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5500]"
                />
                <input
                  type="tel"
                  required
                  value={gateWhatsapp}
                  onChange={(e) => setGateWhatsapp(e.target.value)}
                  placeholder="WhatsApp Number (+234...)"
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5500]"
                />
                {gateError && (
                  <p className="rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">
                    {gateError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={gateLoading}
                  className="w-full rounded-xl bg-[#FF5500] px-5 py-3 text-sm font-bold text-white hover:bg-[#E64C00] disabled:opacity-50"
                >
                  {gateLoading ? "Unlocking..." : "Unlock & Start Watching"}
                </button>
              </form>
            </>
          ) : (
            <>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                This course is for registered students. Complete your order on
                the course page to unlock all lessons and quizzes immediately.
              </p>
              <Link
                href={`/store/${product.slug}#order-now`}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#E64C00]"
              >
                Get Course Access
                <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>
      </main>
    );
  }

  if (!activeModule) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-32 text-center text-white">
        <p className="text-lg">No modules found for this course.</p>
        <Link href="/store" className="mt-4 inline-block text-[#FF5500] underline">
          Back to Store
        </Link>
      </div>
    );
  }

  const isQuizSubmitted = Boolean(quizSubmitted[activeModule.id]);
  const correctCount = activeModule.quiz.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;
  const allAnswered = activeModule.quiz.every(
    (q) => selectedAnswers[q.id] !== undefined
  );

  function handleSubmitQuiz() {
    setQuizSubmitted((prev) => ({ ...prev, [activeModule.id]: true }));
    if (correctCount === activeModule.quiz.length) {
      markModuleComplete(activeModule.id);
    }
  }

  function handleRetryQuiz() {
    const cleared = { ...selectedAnswers };
    activeModule.quiz.forEach((q) => {
      delete cleared[q.id];
    });
    setSelectedAnswers(cleared);
    setQuizSubmitted((prev) => ({ ...prev, [activeModule.id]: false }));
  }

  const courseFinished =
    modules.length > 0 && completedIds.length === modules.length;

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20 pt-24 text-white sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Course Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <Link
              href={`/store/${product.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/60 transition-colors hover:text-[#FF5500]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Course Overview
            </Link>
            <h1 className="font-display mt-1.5 text-xl font-bold text-white sm:text-2xl">
              {product.title}
            </h1>
          </div>

          {/* Live Progress Pill */}
          <div className="flex items-center gap-3 rounded-xl border border-white/12 bg-[#121212] px-4 py-2.5">
            <div className="w-28 sm:w-36">
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="text-white/65">Your Progress</span>
                <span className="text-[#FF5500]">{progressPercent}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#FF5500] transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
            <span className="text-xs font-bold text-white/80">
              {completedIds.length}/{modules.length}
            </span>
          </div>
        </div>

        {/* Main Workspace Grid */}
        <div className="mt-7 grid gap-7 lg:grid-cols-12">
          {/* Left: Video Player + Takeaways + Interactive Quiz */}
          <div className="space-y-6 lg:col-span-8">
            {/* Video Lesson Frame */}
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#111111]">
              <div className="relative flex aspect-video flex-col items-center justify-center bg-[#080808] text-center">
                {(() => {
                  const media = resolveVideoEmbed(activeModule.videoUrl);
                  if (media?.kind === "iframe") {
                    return (
                      <iframe
                        src={media.src}
                        title={activeModule.title}
                        className="h-full w-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowFullScreen
                      />
                    );
                  }
                  if (media?.kind === "video") {
                    return (
                      <video
                        src={media.src}
                        controls
                        className="h-full w-full object-contain"
                      />
                    );
                  }
                  return (
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
                      <img
                        src={product.image}
                        alt={activeModule.title}
                        className="absolute inset-0 h-full w-full object-cover opacity-25"
                      />
                      <div className="relative z-10 flex flex-col items-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF5500] text-white shadow-2xl">
                          <Play className="ml-1 h-7 w-7 fill-current" />
                        </span>
                        <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#FF8C52]">
                          MODULE {activeModule.number} · {activeModule.duration}
                        </p>
                        <h2 className="font-display mt-1.5 max-w-lg text-lg font-bold text-white sm:text-2xl">
                          {activeModule.title}
                        </h2>
                        <p className="mt-2 max-w-md text-xs text-white/65">
                          Paste your Unlisted YouTube, Vimeo, or Google Drive
                          video link for this module in Admin to stream live here.
                        </p>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Lesson Controls & Offline Download */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-4 sm:p-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF5500]">
                    Module {activeModule.number} of 0{modules.length}
                  </p>
                  <p className="mt-0.5 text-sm text-white/80">
                    {activeModule.summary}
                  </p>
                </div>

                <a
                  href={activeModule.downloadUrl}
                  download
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#FF5500] hover:text-[#FF8C52]"
                >
                  <Download className="h-4 w-4 text-[#FF5500]" />
                  Download Lesson &amp; Notes
                </a>
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="rounded-2xl border border-white/12 bg-[#111111] p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Key Takeaways From This Lesson
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {activeModule.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-white/80"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Knowledge Check Quiz */}
            <div className="rounded-2xl border border-[#FF5500]/35 bg-[#141110] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-[#FF5500]" />
                  <h3 className="font-display text-lg font-bold text-white">
                    Quick Knowledge Check
                  </h3>
                </div>
                <span className="text-xs font-semibold text-white/60">
                  Test what you just learned to complete this module
                </span>
              </div>

              <div className="mt-5 space-y-6">
                {activeModule.quiz.map((q, qIdx) => {
                  const chosen = selectedAnswers[q.id];
                  const isCorrect = chosen === q.correctIndex;

                  return (
                    <div key={q.id} className="space-y-2.5">
                      <p className="text-sm font-semibold text-white sm:text-base">
                        {qIdx + 1}. {q.question}
                      </p>

                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosen === optIdx;
                          let style =
                            "border-white/12 bg-white/[0.03] text-white/80 hover:border-white/30";
                          if (isQuizSubmitted) {
                            if (optIdx === q.correctIndex) {
                              style =
                                "border-emerald-500/70 bg-emerald-500/15 text-white";
                            } else if (isSelected) {
                              style =
                                "border-red-500/70 bg-red-500/15 text-white/90";
                            }
                          } else if (isSelected) {
                            style =
                              "border-[#FF5500] bg-[#FF5500]/15 text-white";
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={isQuizSubmitted}
                              onClick={() =>
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: optIdx,
                                }))
                              }
                              className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-xs transition-all sm:text-sm ${style}`}
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[10px] font-bold">
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {isQuizSubmitted && (
                        <p
                          className={`rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                            isCorrect
                              ? "bg-emerald-500/15 text-emerald-200"
                              : "bg-amber-500/15 text-amber-200"
                          }`}
                        >
                          <strong>{isCorrect ? "Spot on:" : "Key insight:"}</strong>{" "}
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                {!isQuizSubmitted ? (
                  <button
                    type="button"
                    disabled={!allAnswered}
                    onClick={handleSubmitQuiz}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF5500] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#E64C00] disabled:opacity-45 sm:text-sm"
                  >
                    Check My Answers
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <>
                    <div className="text-sm font-bold text-white">
                      Score: {correctCount} / {activeModule.quiz.length}{" "}
                      {correctCount === activeModule.quiz.length
                        ? "— Module Completed!"
                        : "— Review & Retry"}
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {correctCount < activeModule.quiz.length && (
                        <button
                          type="button"
                          onClick={handleRetryQuiz}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-bold text-white hover:border-[#FF5500]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Try Again
                        </button>
                      )}
                      {activeIndex < modules.length - 1 && (
                        <button
                          type="button"
                          onClick={() => setActiveIndex((i) => i + 1)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5500] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#E64C00]"
                        >
                          Next Module
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Course Completion Celebration + Soft 1-on-1 CTA */}
            {courseFinished && (
              <div className="rounded-2xl border border-[#FF5500] bg-gradient-to-br from-[#FF5500]/20 via-[#141110] to-[#111111] p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-[#FF8C52]">
                  <Award className="h-6 w-6" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">
                    COURSE COMPLETED · 100%
                  </span>
                </div>
                <h3 className="font-display mt-3 text-2xl font-bold text-white">
                  You finished {product.title}.
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">
                  You now understand the psychology and structure behind steady
                  sales. If you want me to sit down with you 1-on-1 and build
                  this entire system directly for your business, apply below.
                </p>
                <div className="mt-5">
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF5500] px-6 py-3 text-sm font-bold text-white hover:bg-[#E64C00]"
                  >
                    Apply to Work With Me 1-on-1
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Right: Module List Sidebar */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/12 bg-[#111111] p-5 lg:sticky lg:top-28">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                COURSE MODULES
              </p>
              <div className="mt-4 space-y-2.5">
                {modules.map((mod, idx) => {
                  const isActive = idx === activeIndex;
                  const isDone = completedIds.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                        isActive
                          ? "border-[#FF5500] bg-[#FF5500]/12"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${
                          isDone
                            ? "bg-emerald-500 text-white"
                            : isActive
                              ? "bg-[#FF5500] text-white"
                              : "bg-white/10 text-white/70"
                        }`}
                      >
                        {isDone ? "✓" : mod.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold leading-snug text-white sm:text-sm">
                          {mod.title}
                        </p>
                        <p className="mt-1 text-[11px] text-white/55">
                          {mod.duration} · {mod.quiz.length} quiz
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Clean Work With Me Ascension Card Inside Learning Workspace */}
              <div className="mt-6 rounded-xl border border-[#FF5500]/30 bg-[#141110] p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                  NEED 1-ON-1 HELP?
                </p>
                <p className="font-display mt-1 text-sm font-bold text-white">
                  Want me to build this system for your brand?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/65">
                  I work with 5 brands every month to set up offers, ads, and
                  24/7 conversion systems.
                </p>
                <Link
                  href="/book"
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#FF5500] px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#E64C00]"
                >
                  Apply to Work With Me
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
