"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question:
      "Do you just give marketing advice, or do you actually build and run the system?",
    answer:
      "I do both, depending on what your brand needs. We always start with the 90-Day Growth Strategy Session so you have full clarity on your offer, messaging, and numbers. From there, you can either take the roadmap and run it with your own team, or have me and my team build the full Eight-Figure System, ads, creatives, website, and AI WhatsApp sales engine for you.",
  },
  {
    question: "How fast do brands usually start seeing real results?",
    answer:
      "Most brands see a clear lift in qualified inquiries and smoother conversions within the first 30 days once the new offer, creatives, and conversion system go live. Compounding growth happens over 60 to 90 days as retention and follow-up loops kick in.",
  },
  {
    question:
      "My business is outside Lagos or outside Nigeria. Can we still work together?",
    answer:
      "Yes. Human buying psychology works the same whether your customers are in Lagos, London, Toronto, or Dubai. Everything is built around your exact market, currency, and how your buyers actually purchase.",
  },
  {
    question:
      "What happens after the 90-Day Strategy Session if we do not move into a monthly retainer?",
    answer:
      "There is zero pressure. Even if we never work together again after that call, you still keep your full Custom 90-Day Growth Map PDF and your Do-It-Yourself Execution Guide so you can run everything yourself.",
  },
  {
    question: "Why do you only work with 5 brands every month?",
    answer:
      "Because real strategy cannot be copy-pasted across 40 clients at once. Limiting my roster to 5 brands lets me personally study your buyers, sharpen your offers, and stay close to your numbers every single week.",
  },
  {
    question:
      "Do I need to dance on TikTok or show my face every day for this to work?",
    answer:
      "Not at all. Good marketing is about putting the right story and irresistible offer in front of the right buyers, then converting them cleanly. Whether we use founder storytelling, branded media like Theecittii, or direct-response creatives, we build around your actual strengths.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            COMMON QUESTIONS
          </p>
          <h2 className="font-display mt-2.5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
            Questions founders ask before we talk.
          </h2>
        </div>

        <div className="mt-8 divide-y divide-[#0A0A0A]/12 border-y border-[#0A0A0A]/12">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-base font-bold leading-snug text-[#0A0A0A] sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isOpen
                        ? "border-[#FF5500] bg-[#FF5500] text-white"
                        : "border-[#0A0A0A]/15 bg-white text-[#0A0A0A]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-10 text-sm leading-relaxed text-[#444444] sm:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
