"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  SITE_CONFIG,
  formatCurrency,
  type CurrencyCode,
} from "@/lib/config";
import { HandwrittenNote } from "./HandwrittenNote";
import { MagneticButton } from "./MagneticButton";

type FunnelStage =
  | "card-1"
  | "card-2"
  | "card-3"
  | "card-4"
  | "unqualified"
  | "payment"
  | "calendar"
  | "confirmed";

const BUDGET_OPTIONS: Record<
  CurrencyCode,
  { label: string; value: number }[]
> = {
  NGN: [
    { label: "Under ₦500,000 / month", value: 250000 },
    { label: "₦500,000 to ₦1,500,000 / month", value: 500000 },
    { label: "₦1,500,000 to ₦5,000,000 / month", value: 1500000 },
    { label: "₦5,000,000+ / month", value: 5000000 },
  ],
  USD: [
    { label: "Under $350 / month", value: 200 },
    { label: "$350 to $1,000 / month", value: 350 },
    { label: "$1,000 to $3,500 / month", value: 1000 },
    { label: "$3,500+ / month", value: 3500 },
  ],
};

const REVENUE_OPTIONS: Record<CurrencyCode, string[]> = {
  NGN: [
    "Under ₦2M / month",
    "₦2M to ₦10M / month",
    "₦10M to ₦50M / month",
    "₦50M+ / month",
  ],
  USD: [
    "Under $2,000 / month",
    "$2,000 to $10,000 / month",
    "$10,000 to $50,000 / month",
    "$50,000+ / month",
  ],
};

const SERVICE_OPTIONS = [
  {
    value: "growth-system",
    label: "The Eight-Figure System (Flagship Product)",
  },
  {
    value: "campaigns",
    label: "Campaign Architecture (Launches & Repositioning)",
  },
  {
    value: "branded-media",
    label: "Branded Media Studio (Organic Media Brand)",
  },
  {
    value: "web-and-apps",
    label: "Web & App Engineering (Interactive Site / App)",
  },
];

const AVAILABLE_TIMES = [
  "10:00 AM WAT",
  "12:00 PM WAT",
  "2:30 PM WAT",
  "4:30 PM WAT",
];

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return d.toISOString().split("T")[0];
}

export function BookingFunnel({ initialService }: { initialService?: string }) {
  const [currency, setCurrency] = useState<CurrencyCode>("NGN");
  const [stage, setStage] = useState<FunnelStage>("card-1");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Card 1
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [website, setWebsite] = useState("");

  // Card 2
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  // Card 3
  const [monthlyRevenue, setMonthlyRevenue] = useState(REVENUE_OPTIONS.NGN[1]);
  const [monthlyMarketingBudget, setMonthlyMarketingBudget] = useState(500000);

  // Card 4
  const [serviceInterest, setServiceInterest] = useState(
    initialService || "growth-system"
  );
  const [marketingHistory, setMarketingHistory] = useState("");
  const [biggestBottleneck, setBiggestBottleneck] = useState("");

  // Booking & Payment
  const [applicationId, setApplicationId] = useState("");
  const [paymentRef, setPaymentRef] = useState("");
  const [selectedDate, setSelectedDate] = useState(getDefaultDate);
  const [selectedTime, setSelectedTime] = useState(AVAILABLE_TIMES[1]);

  const auditPrice =
    currency === "NGN"
      ? SITE_CONFIG.auditPricing.NGN
      : SITE_CONFIG.auditPricing.USD;

  const progressMap: Record<FunnelStage, number> = {
    "card-1": 18,
    "card-2": 36,
    "card-3": 54,
    "card-4": 72,
    unqualified: 100,
    payment: 84,
    calendar: 94,
    confirmed: 100,
  };

  const stepLabelMap: Record<FunnelStage, string> = {
    "card-1": "Step 1 of 4 | Your Brand",
    "card-2": "Step 2 of 4 | Contact Details",
    "card-3": "Step 3 of 4 | Revenue & Budget",
    "card-4": "Step 4 of 4 | Your Goals",
    unqualified: "Application Reviewed",
    payment: "Qualified | Paid Growth Audit",
    calendar: "Pick Your Date & Time",
    confirmed: "Session Confirmed",
  };

  const handleCurrencySwitch = (next: CurrencyCode) => {
    setCurrency(next);
    setMonthlyRevenue(REVENUE_OPTIONS[next][1]);
    setMonthlyMarketingBudget(BUDGET_OPTIONS[next][1].value);
  };

  const nextFromCard1 = () => {
    if (!name.trim() || !businessName.trim()) {
      setError("Please enter your name and business name to continue.");
      return;
    }
    setError("");
    setStage("card-2");
  };

  const nextFromCard2 = () => {
    if (!email.trim() || !whatsapp.trim()) {
      setError("Please enter your email and WhatsApp number so we can reach you.");
      return;
    }
    setError("");
    setStage("card-3");
  };

  const nextFromCard3 = () => {
    setError("");
    setStage("card-4");
  };

  const handleQualificationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!marketingHistory.trim()) {
      setError("Share a quick sentence on what you have tried so far.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/qualify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          whatsapp,
          businessName,
          website,
          currency,
          monthlyRevenue,
          monthlyMarketingBudget,
          serviceInterest,
          marketingHistory,
          biggestBottleneck,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your details and try again.");
        setLoading(false);
        return;
      }
      setApplicationId(data.applicationId);
      setStage(data.qualified ? "payment" : "unqualified");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId,
          email,
          name,
          currency,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not start checkout.");
        setLoading(false);
        return;
      }

      if (data.mode === "live" && data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }

      setPaymentRef(data.reference);
      setStage("calendar");
    } catch {
      setError("Could not connect to payment service.");
    } finally {
      setLoading(false);
    }
  };

  const formatReadableDate = (iso: string) => {
    try {
      return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
    } catch {
      return iso;
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      {/* Compact App-Style Progress Header + Currency Toggle */}
      <div className="mb-6 rounded-2xl border border-[#0A0A0A]/10 bg-white p-4 shadow-sm sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
            {stepLabelMap[stage]}
          </span>

          {/* NGN / USD Currency Switch */}
          <div className="flex items-center gap-1 rounded-full bg-[#F2F2F2] p-1">
            <button
              type="button"
              onClick={() => handleCurrencySwitch("NGN")}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                currency === "NGN"
                  ? "bg-[#0A0A0A] text-white"
                  : "text-[#525252] hover:text-[#0A0A0A]"
              }`}
            >
              NGN (₦)
            </button>
            <button
              type="button"
              onClick={() => handleCurrencySwitch("USD")}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                currency === "USD"
                  ? "bg-[#0A0A0A] text-white"
                  : "text-[#525252] hover:text-[#0A0A0A]"
              }`}
            >
              USD ($)
            </button>
          </div>
        </div>

        {/* Animated Progress Bar */}
        <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-[#0A0A0A]/10">
          <motion.div
            animate={{ width: `${progressMap[stage]}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="h-full rounded-full bg-[#FF5500]"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* =====================================================
            CARD 1: BRAND & FOUNDER INTRO
           ===================================================== */}
        {stage === "card-1" && (
          <motion.div
            key="card-1"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
            className="rounded-[2rem] border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5500]">
              01 / START HERE
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Who are you, and what brand are you building?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525252]">
              Just four quick cards so I understand your business before we get
              on a call.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Chinedu Okafor"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Brand / Business Name *
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Your company or brand name"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Website or Instagram Handle (Optional)
                </label>
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yourbrand.com or @yourbrand"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <div className="mt-8 flex items-center justify-end border-t border-[#0A0A0A]/10 pt-6">
              <MagneticButton
                type="button"
                variant="primary"
                onClick={nextFromCard1}
              >
                Next Step
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </motion.div>
        )}

        {/* =====================================================
            CARD 2: CONTACT DETAILS
           ===================================================== */}
        {stage === "card-2" && (
          <motion.div
            key="card-2"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
            className="rounded-[2rem] border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5500]">
              02 / REACHING YOU
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Where should we send your calendar invite?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525252]">
              Your details stay strictly private and are only used for your
              audit session.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Work Email *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourbrand.com"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  WhatsApp / Phone Number *
                </label>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <div className="mt-8 flex items-center justify-between border-t border-[#0A0A0A]/10 pt-6">
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStage("card-1");
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#525252] hover:text-[#0A0A0A]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <MagneticButton
                type="button"
                variant="primary"
                onClick={nextFromCard2}
              >
                Next Step
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </motion.div>
        )}

        {/* =====================================================
            CARD 3: REVENUE & MARKETING BUDGET DROPDOWNS
           ===================================================== */}
        {stage === "card-3" && (
          <motion.div
            key="card-3"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
            className="rounded-[2rem] border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5500]">
              03 / BUSINESS STAGE
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Where is {businessName || "your brand"} right now?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525252]">
              Our Growth Systems are built for brands investing at least{" "}
              <strong>
                {currency === "NGN" ? "₦500,000/month" : "$350+/month"}
              </strong>{" "}
              in marketing.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Current Monthly Revenue *
                </label>
                <select
                  value={monthlyRevenue}
                  onChange={(e) => setMonthlyRevenue(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3.5 text-sm font-medium text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                >
                  {REVENUE_OPTIONS[currency].map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Monthly Marketing Budget *
                </label>
                <select
                  value={monthlyMarketingBudget}
                  onChange={(e) =>
                    setMonthlyMarketingBudget(Number(e.target.value))
                  }
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3.5 text-sm font-medium text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                >
                  {BUDGET_OPTIONS[currency].map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#0A0A0A]/10 pt-6">
              <button
                type="button"
                onClick={() => setStage("card-2")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#525252] hover:text-[#0A0A0A]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <MagneticButton
                type="button"
                variant="primary"
                onClick={nextFromCard3}
              >
                Next Step
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </motion.div>
        )}

        {/* =====================================================
            CARD 4: FOCUS AREA & GOALS (SUBMITS QUALIFICATION)
           ===================================================== */}
        {stage === "card-4" && (
          <motion.form
            key="card-4"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
            onSubmit={handleQualificationSubmit}
            className="rounded-[2rem] border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5500]">
              04 / YOUR FOCUS
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              What do you want us to build first?
            </h2>

            <div className="mt-7 space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Select Your Primary Service *
                </label>
                <select
                  value={serviceInterest}
                  onChange={(e) => setServiceInterest(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3.5 text-sm font-medium text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  What have you tried in marketing so far? *
                </label>
                <textarea
                  rows={3}
                  value={marketingHistory}
                  onChange={(e) => setMarketingHistory(e.target.value)}
                  placeholder="Tell me what you have run so far, where leads come from, or what you want to launch next..."
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  90-Day Goal (Optional)
                </label>
                <input
                  type="text"
                  value={biggestBottleneck}
                  onChange={(e) => setBiggestBottleneck(e.target.value)}
                  placeholder="e.g. Steady inbound leads and automated WhatsApp follow-up"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3.5 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <div className="mt-8 flex items-center justify-between border-t border-[#0A0A0A]/10 pt-6">
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStage("card-3");
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#525252] hover:text-[#0A0A0A]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <MagneticButton type="submit" variant="primary" disabled={loading}>
                {loading ? "Reviewing..." : "See If You Qualify"}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </motion.form>
        )}

        {/* =====================================================
            UNQUALIFIED ROUTE (WARM, RESPECTFUL BIG-BROTHER NOTE)
           ===================================================== */}
        {stage === "unqualified" && (
          <motion.div
            key="unqualified"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border border-[#0A0A0A]/12 bg-white p-7 shadow-xl sm:p-10"
          >
            <HandwrittenNote rotate={-1}>
              First off, respect for building {businessName}.
            </HandwrittenNote>
            <h2 className="font-display mt-3 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Right now, a full Growth System engagement would be heavier than
              what you need.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#404040] sm:text-base">
              Our paid audits and system builds are designed for brands actively
              investing at least{" "}
              <strong>
                {currency === "NGN" ? "₦500,000/month" : "$350+/month"}
              </strong>{" "}
              into marketing so the return makes clear sense for you.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#404040] sm:text-base">
              Follow along on Instagram and LinkedIn ({SITE_CONFIG.handle}). I
              share real marketing systems, offers, and conversion breakdowns
              every week for free. The moment your budget crosses that stage,
              come right back here and let us build.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#FF5500] px-6 py-3.5 text-xs font-semibold text-white hover:bg-[#E64C00] sm:text-sm"
              >
                Follow {SITE_CONFIG.handle}
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
              <button
                type="button"
                onClick={() => setStage("card-3")}
                className="whitespace-nowrap rounded-full border border-[#0A0A0A]/20 px-5 py-3.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#FF5500] sm:text-sm"
              >
                Update Budget
              </button>
            </div>
          </motion.div>
        )}

        {/* =====================================================
            STEP 5: PAID GROWTH AUDIT CHECKOUT
           ===================================================== */}
        {stage === "payment" && (
          <motion.div
            key="payment"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border border-[#0A0A0A]/12 bg-white p-7 shadow-xl sm:p-10"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3.5 py-1 text-xs font-bold text-green-800">
              <Sparkles className="h-3.5 w-3.5" />
              QUALIFIED | {applicationId}
            </div>

            <h2 className="font-display mt-4 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Great fit, {name.split(" ")[0]}. Lock in your 60-Minute Paid
              Growth Audit.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#404040] sm:text-base">
              Once your audit fee is settled, you immediately pick your exact
              date and time on my calendar for <strong>{businessName}</strong>.
            </p>

            <div className="mt-7 rounded-2xl border border-[#0A0A0A]/10 bg-[#FAFAFA] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF5500]">
                    90-DAY GROWTH STRATEGY SESSION
                  </p>
                  <p className="font-display mt-1 text-3xl font-bold text-[#0A0A0A] sm:text-4xl">
                    {formatCurrency(auditPrice, currency)}
                  </p>
                </div>
                <div className="text-xs text-[#525252]">
                  <p className="font-bold text-[#0A0A0A]">
                    {currency === "NGN" ? "Paystack (NGN)" : "Stripe (USD)"}
                  </p>
                  <p className="mt-0.5">Toggle ₦ / $ at the top</p>
                </div>
              </div>

              <ul className="mt-4 space-y-1.5 text-xs font-medium text-[#262626] sm:text-sm">
                <li>• 60-Minute Live 1-on-1 Strategy Call</li>
                <li>• Custom 90-Day Growth Map (PDF)</li>
                <li>• Do-It-Yourself Execution Guide (PDF)</li>
              </ul>

              <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#0A0A0A]/10 bg-white p-4 text-xs leading-relaxed text-[#262626] sm:text-sm">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5500]" />
                <span>
                  <strong>100% Credit Guarantee:</strong> Work with us within{" "}
                  {SITE_CONFIG.auditPricing.creditWindowDays} days and 100% of
                  your {formatCurrency(auditPrice, currency)} fee is deducted
                  straight from your project invoice.
                </span>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0A]/10 pt-6">
              <button
                type="button"
                onClick={() => setStage("card-4")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#525252] hover:text-[#0A0A0A]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <MagneticButton
                type="button"
                onClick={handleCheckout}
                variant="primary"
                disabled={loading}
              >
                <CreditCard className="h-4 w-4 shrink-0" />
                {loading
                  ? "Preparing Checkout..."
                  : `Pay ${formatCurrency(auditPrice, currency)} & Continue`}
              </MagneticButton>
            </div>
          </motion.div>
        )}

        {/* =====================================================
            STEP 6: DATE & TIME PICKER CARD
           ===================================================== */}
        {stage === "calendar" && (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border border-[#0A0A0A]/12 bg-white p-7 shadow-xl sm:p-10"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3.5 py-1 text-xs font-bold text-green-800">
              <CheckCircle2 className="h-4 w-4" />
              PAYMENT VERIFIED | {paymentRef}
            </div>

            <h2 className="font-display mt-4 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Pick your preferred date &amp; time.
            </h2>
            <p className="mt-2 text-sm text-[#525252]">
              Choose a slot below or open the live Cal.com calendar directly.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  <Calendar className="h-4 w-4 text-[#FF5500]" />
                  Choose a Date *
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  min={getDefaultDate()}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3.5 text-sm font-semibold text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  <Clock className="h-4 w-4 text-[#FF5500]" />
                  Choose a Time (60 Minutes) *
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3.5 text-sm font-semibold text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                >
                  {AVAILABLE_TIMES.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0A]/10 pt-6">
              <a
                href={SITE_CONFIG.calComLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525252] underline hover:text-[#FF5500]"
              >
                Or open Cal.com directly <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <MagneticButton
                type="button"
                variant="primary"
                onClick={() => setStage("confirmed")}
              >
                Confirm {formatReadableDate(selectedDate)}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </motion.div>
        )}

        {/* =====================================================
            STEP 7: CONFIRMED RECEIPT CARD
           ===================================================== */}
        {stage === "confirmed" && (
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[2rem] border border-white/15 bg-[#0A0A0A] p-7 text-white shadow-2xl sm:p-10"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF5500] text-white">
              <CheckCircle2 className="h-6 w-6" />
            </div>

            <h2 className="font-display mt-5 text-2xl font-bold text-white sm:text-4xl">
              You are locked in, {name.split(" ")[0]}.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
              Your 60-minute Paid Growth Audit for <strong>{businessName}</strong>{" "}
              is confirmed for{" "}
              <strong className="text-[#FF5500]">
                {formatReadableDate(selectedDate)} at {selectedTime}
              </strong>
              . A calendar invite and prep note have been queued for{" "}
              <strong>{email}</strong>.
            </p>

            <div className="mt-7 grid gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-5 text-xs sm:grid-cols-3 sm:text-sm">
              <div>
                <p className="text-white/50">Reference</p>
                <p className="mt-1 font-bold text-white">{paymentRef}</p>
              </div>
              <div>
                <p className="text-white/50">Audit Fee Paid</p>
                <p className="mt-1 font-bold text-[#FF5500]">
                  {formatCurrency(auditPrice, currency)} (100% Creditable)
                </p>
              </div>
              <div>
                <p className="text-white/50">Focus Area</p>
                <p className="mt-1 font-bold text-white">
                  {SERVICE_OPTIONS.find((s) => s.value === serviceInterest)
                    ?.label.split(" (")[0] || serviceInterest}
                </p>
              </div>
            </div>

            <HandwrittenNote className="mt-6" rotate={-1}>
              Looking forward to building with you. Ajirenike
            </HandwrittenNote>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
