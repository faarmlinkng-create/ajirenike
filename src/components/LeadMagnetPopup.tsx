"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { trackMetaEvent } from "./MetaPixel";

export function LeadMagnetPopup() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("ajirenike_popup_seen");
    if (alreadySeen) return;

    const timer = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem("ajirenike_popup_seen", "1");
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          whatsapp,
          source: "homepage_welcome_popup",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your details.");
        setLoading(false);
        return;
      }
      trackMetaEvent("Lead", {
        content_name: "1,000 Customers Without Dancing on TikTok PDF",
        content_category: "Lead Magnet Popup",
      });
      setSubmitted(true);
    } catch {
      setError("Could not send right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-md overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0F0F0F] p-6 text-white shadow-2xl sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              aria-label="Close popup"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-colors hover:border-[#FF5500] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {!submitted ? (
              <form onSubmit={handleSubmit}>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FF5500]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5500]">
                  <BookOpen className="h-3.5 w-3.5" />
                  Free Guide
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold leading-tight text-white">
                  I built something for you.
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  Before you even read anything on my website, here is my guide
                  on{" "}
                  <strong className="text-white">
                    How to Get 1,000 Customers Monthly Without Dancing on TikTok
                  </strong>
                  .
                </p>

                <div className="mt-5 space-y-3">
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#FF5500]"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Best Email"
                    className="w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#FF5500]"
                  />
                  <input
                    required
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Your WhatsApp Number"
                    className="w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#FF5500]"
                  />
                </div>

                {error && (
                  <p className="mt-3 text-xs font-semibold text-red-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FF5500] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E64C00] disabled:opacity-60"
                >
                  {loading ? "Sending your guide..." : "Send Me The Free Guide"}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-3 block w-full text-center text-xs text-white/45 hover:text-white/75"
                >
                  No thanks, I will explore the site first
                </button>
              </form>
            ) : (
              <div className="py-2 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FF5500] text-white">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold text-white">
                  Glad you did this, {fullName.split(" ")[0]}.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  I hope you really enjoy it. By the time you finish reading,
                  you will know how to start bringing customers in consistently.
                  And if you ever want me to help you handle it, you can book a
                  session anytime.
                </p>
                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href="/book"
                    onClick={() => setOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FF5500] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E64C00]"
                  >
                    Book a Strategy Session
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="text-xs font-semibold text-white/60 hover:text-white"
                  >
                    Continue exploring the website
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
