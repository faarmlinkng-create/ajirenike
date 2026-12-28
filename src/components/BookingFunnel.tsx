"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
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

const DISCOVERY_SOURCES = [
  "Instagram (@bajirenike)",
  "YouTube / Theecittii",
  "TikTok",
  "LinkedIn",
  "Referred by a friend / founder",
  "Google Search",
];

const CONVERSION_CHANNELS = [
  "WhatsApp Chats",
  "Website / Online Store",
  "Instagram / Social DMs",
  "Phone / Video Calls",
  "Walk-In / Physical Store",
];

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
    "Under ₦1M in a month",
    "₦1M to ₦5M in a month",
    "₦5M to ₦20M in a month",
    "₦20M to ₦50M in a month",
    "₦50M+ in a month",
  ],
  USD: [
    "Under $1,000 in a month",
    "$1,000 to $5,000 in a month",
    "$5,000 to $20,000 in a month",
    "$20,000 to $50,000 in a month",
    "$50,000+ in a month",
  ],
};

const INVEST_OPTIONS: Record<CurrencyCode, string[]> = {
  NGN: [
    "₦500,000 to ₦1,500,000",
    "₦1,500,000 to ₦3,500,000",
    "₦3,500,000+",
    "Depends on the roadmap we agree on",
  ],
  USD: [
    "$500 to $1,500",
    "$1,500 to $3,500",
    "$3,500+",
    "Depends on the roadmap we agree on",
  ],
};

const SERVICE_OPTIONS = [
  {
    value: "growth-system",
    label: "The Eight-Figure System (8FS)",
  },
  {
    value: "campaigns",
    label: "Brand Campaigns",
  },
  {
    value: "creatives",
    label: "Marketing Creatives",
  },
  {
    value: "whatsapp-ai",
    label: "AI WhatsApp Sales Assistant",
  },
  {
    value: "web-and-apps",
    label: "Websites & Apps",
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
  const [guideSent, setGuideSent] = useState(false);

  // Card 1
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [website, setWebsite] = useState("");
  const [discoverySource, setDiscoverySource] = useState(DISCOVERY_SOURCES[0]);

  // Card 2
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  // Card 3 (Current Reality)
  const [conversionChannel, setConversionChannel] = useState(
    CONVERSION_CHANNELS[0]
  );
  const [highestMonthlyRevenue, setHighestMonthlyRevenue] = useState(
    REVENUE_OPTIONS.NGN[1]
  );
  const [monthlyMarketingBudget, setMonthlyMarketingBudget] = useState(500000);

  // Card 4 (Ambition & Readiness)
  const [serviceInterest, setServiceInterest] = useState(
    initialService || "growth-system"
  );
  const [willingnessToInvest, setWillingnessToInvest] = useState(
    INVEST_OPTIONS.NGN[0]
  );
  const [admiredBrand, setAdmiredBrand] = useState("");
  const [monthlyCustomerGoal, setMonthlyCustomerGoal] = useState("");
  const [readiness, setReadiness] = useState<"now" | "30days" | "enquiring">(
    "now"
  );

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
    "card-1": 20,
    "card-2": 40,
    "card-3": 60,
    "card-4": 78,
    unqualified: 100,
    payment: 88,
    calendar: 95,
    confirmed: 100,
  };

  const stepLabelMap: Record<FunnelStage, string> = {
    "card-1": "Step 1 of 4 | Your Brand",
    "card-2": "Step 2 of 4 | Contact",
    "card-3": "Step 3 of 4 | Current Numbers",
    "card-4": "Step 4 of 4 | Your Vision",
    unqualified: "A Free Gift For You",
    payment: "Congratulations | Next Step",
    calendar: "Pick Your Date & Time",
    confirmed: "Session Confirmed",
  };

  const handleCurrencySwitch = (next: CurrencyCode) => {
    setCurrency(next);
    setHighestMonthlyRevenue(REVENUE_OPTIONS[next][1]);
    setMonthlyMarketingBudget(BUDGET_OPTIONS[next][1].value);
    setWillingnessToInvest(INVEST_OPTIONS[next][0]);
  };

  const nextFromCard1 = () => {
    if (!name.trim() || !businessName.trim()) {
      setError("Please enter your name and brand name to continue.");
      return;
    }
    setError("");
    setStage("card-2");
  };

  const nextFromCard2 = () => {
    if (!email.trim() || !whatsapp.trim()) {
      setError("Please enter your email and WhatsApp number.");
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
          discoverySource,
          conversionChannel,
          currency,
          highestMonthlyRevenue,
          monthlyMarketingBudget,
          willingnessToInvest,
          admiredBrand,
          monthlyCustomerGoal,
          readiness,
          serviceInterest,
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

  const handleDownloadFreeGuide = async () => {
    setLoading(true);
    try {
      await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name,
          email,
          whatsapp,
          source: "qualification_redirect_guide",
        }),
      });
      setGuideSent(true);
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
      {/* 5-Clients-Per-Month Exclusivity Banner + Progress */}
      <div className="mb-5 rounded-2xl border border-[#0A0A0A]/10 bg-white p-4 shadow-sm sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5500]">
              We only work with 5 brands every month
            </p>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
              {stepLabelMap[stage]}
            </span>
          </div>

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

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#0A0A0A]/10">
          <motion.div
            animate={{ width: `${progressMap[stage]}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="h-full rounded-full bg-[#FF5500]"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* CARD 1 */}
        {stage === "card-1" && (
          <motion.div
            key="card-1"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.22 }}
            className="rounded-[1.75rem] border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-8"
          >
            <h2 className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Let us get to know your brand.
            </h2>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Chinedu Okafor"
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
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
                  placeholder="Your brand name"
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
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
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  How did you find out about Ajirenike? *
                </label>
                <select
                  value={discoverySource}
                  onChange={(e) => setDiscoverySource(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm font-medium text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                >
                  {DISCOVERY_SOURCES.map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <div className="mt-7 flex items-center justify-end border-t border-[#0A0A0A]/10 pt-5">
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

        {/* CARD 2 */}
        {stage === "card-2" && (
          <motion.div
            key="card-2"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.22 }}
            className="rounded-[1.75rem] border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-8"
          >
            <h2 className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Where should we send your calendar invite?
            </h2>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Work Email *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourbrand.com"
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <div className="mt-7 flex items-center justify-between border-t border-[#0A0A0A]/10 pt-5">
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

        {/* CARD 3 */}
        {stage === "card-3" && (
          <motion.div
            key="card-3"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.22 }}
            className="rounded-[1.75rem] border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-8"
          >
            <h2 className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Where is {businessName || "your brand"} right now?
            </h2>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  How do you currently convert customers? *
                </label>
                <select
                  value={conversionChannel}
                  onChange={(e) => setConversionChannel(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm font-medium text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                >
                  {CONVERSION_CHANNELS.map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  What is the highest you have made in a single month? *
                </label>
                <select
                  value={highestMonthlyRevenue}
                  onChange={(e) => setHighestMonthlyRevenue(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm font-medium text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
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
                  Current Monthly Marketing Budget *
                </label>
                <select
                  value={monthlyMarketingBudget}
                  onChange={(e) =>
                    setMonthlyMarketingBudget(Number(e.target.value))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm font-medium text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                >
                  {BUDGET_OPTIONS[currency].map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-[#0A0A0A]/10 pt-5">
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

        {/* CARD 4 (EMOTIONAL VISION & READINESS) */}
        {stage === "card-4" && (
          <motion.form
            key="card-4"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.22 }}
            onSubmit={handleQualificationSubmit}
            className="rounded-[1.75rem] border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-8"
          >
            <h2 className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Where do you want to take {businessName || "your brand"}?
            </h2>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  What are you applying for? *
                </label>
                <select
                  value={serviceInterest}
                  onChange={(e) => setServiceInterest(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm font-medium text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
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
                  How much are you willing to invest in growing your brand? *
                </label>
                <select
                  value={willingnessToInvest}
                  onChange={(e) => setWillingnessToInvest(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm font-medium text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                >
                  {INVEST_OPTIONS[currency].map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Which brand or competitor do you admire and want to build like?
                </label>
                <input
                  type="text"
                  value={admiredBrand}
                  onChange={(e) => setAdmiredBrand(e.target.value)}
                  placeholder="e.g. A brand whose presence and loyal buyers you admire"
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  How many customers do you want every month?
                </label>
                <input
                  type="text"
                  value={monthlyCustomerGoal}
                  onChange={(e) => setMonthlyCustomerGoal(e.target.value)}
                  placeholder="e.g. 500 to 1,000+ paying customers every month"
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Are you ready to start now, or just enquiring? *
                </label>
                <select
                  value={readiness}
                  onChange={(e) =>
                    setReadiness(
                      e.target.value as "now" | "30days" | "enquiring"
                    )
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm font-medium text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                >
                  <option value="now">Yes, I am ready to start right now</option>
                  <option value="30days">Ready to start within 30 days</option>
                  <option value="enquiring">Just enquiring for now</option>
                </select>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <div className="mt-7 flex items-center justify-between border-t border-[#0A0A0A]/10 pt-5">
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
                {loading ? "Reviewing..." : "Submit Application"}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </motion.form>
        )}

        {/* GRACEFUL UNQUALIFIED ROUTE -> FREE 1,000 CUSTOMERS GUIDE */}
        {stage === "unqualified" && (
          <motion.div
            key="unqualified"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[1.75rem] border border-[#0A0A0A]/12 bg-white p-7 shadow-xl sm:p-9"
          >
            <HandwrittenNote rotate={-1}>
              I have something interesting for you right now, {name.split(" ")[0]}...
            </HandwrittenNote>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Start with my free guide on getting 1,000 customers monthly
              without dancing on TikTok.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#404040] sm:text-base">
              Thank you for sharing your vision for{" "}
              <strong>{businessName}</strong>. Because we only take 5 hands-on
              brands each month, our 1-on-1 builds are reserved for brands ready
              to deploy right now with a ₦500k+ monthly marketing budget.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#404040] sm:text-base">
              While you build momentum, grab my full guide below, and I will
              also send you tailored weekly breakdowns directly to{" "}
              <strong>{email}</strong> to help you scale {businessName}.
            </p>

            {!guideSent ? (
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  type="button"
                  variant="primary"
                  disabled={loading}
                  onClick={handleDownloadFreeGuide}
                >
                  <BookOpen className="h-4 w-4 shrink-0" />
                  {loading
                    ? "Sending Guide..."
                    : "Download The Free 1,000 Customers Guide"}
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => setStage("card-3")}
                  className="whitespace-nowrap rounded-full border border-[#0A0A0A]/20 px-5 py-3 text-xs font-semibold text-[#0A0A0A] hover:border-[#FF5500]"
                >
                  Update My Answers
                </button>
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-5 text-sm text-green-900">
                <p className="font-bold">
                  Glad you did this! Your copy is on its way to {email}.
                </p>
                <p className="mt-1 text-xs leading-relaxed">
                  Check your inbox shortly. When you are ready for us to build
                  together, there is a direct booking link right inside the
                  guide.
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* QUALIFIED -> CONGRATULATIONS + CLEAR PAYMENT BREAKDOWN */}
        {stage === "payment" && (
          <motion.div
            key="payment"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[1.75rem] border border-[#0A0A0A]/12 bg-white p-7 shadow-xl sm:p-9"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3.5 py-1 text-xs font-bold text-green-800">
              <Sparkles className="h-3.5 w-3.5" />
              CONGRATULATIONS | APPLICATION {applicationId}
            </div>

            <h2 className="font-display mt-4 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Congratulations, {name.split(" ")[0]}. I would love to help you
              build a brand people genuinely love.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#404040] sm:text-base">
              To lock in our 1-on-1 Strategy Session for{" "}
              <strong>{businessName}</strong>, the next step is settling the{" "}
              <strong>{formatCurrency(auditPrice, currency)}</strong> session
              fee below.
            </p>

            {/* Clearly Spaced & Bolded Payment Explanation */}
            <div className="mt-6 space-y-4 rounded-2xl border border-[#0A0A0A]/10 bg-[#FAFAFA] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#0A0A0A]/10 pb-4">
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
                  <p className="mt-0.5">Non-refundable commitment fee</p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs leading-relaxed text-[#262626] sm:text-sm">
                <p className="font-bold text-[#0A0A0A]">
                  What you walk away with (even if we never work together):
                </p>
                <p>
                  • <strong>60-Minute Live 1-on-1 Strategy Call</strong>{" "}
                  dissecting your brand, offer, and buyer psychology.
                </p>
                <p>
                  • <strong>Your Custom 90-Day Growth Map (PDF)</strong> built
                  directly from our conversation.
                </p>
                <p>
                  • <strong>A Do-It-Yourself Execution Guide (PDF)</strong> so
                  you or your team can build it on your own if you choose.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-[#0A0A0A]/10 bg-white p-4 text-xs leading-relaxed text-[#262626]">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5500]" />
                <span>
                  <strong>Why there is a fee:</strong> This non-refundable fee
                  protects our calendar from no-shows and free brain-picking.{" "}
                  <strong>
                    If we decide to work together within{" "}
                    {SITE_CONFIG.auditPricing.creditWindowDays} days, 100% of{" "}
                    {formatCurrency(auditPrice, currency)} is credited toward
                    your project.
                  </strong>
                </span>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0A]/10 pt-5">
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
                  : `Pay ${formatCurrency(auditPrice, currency)} & Pick Time`}
              </MagneticButton>
            </div>
          </motion.div>
        )}

        {/* CALENDAR PICKER */}
        {stage === "calendar" && (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[1.75rem] border border-[#0A0A0A]/12 bg-white p-7 shadow-xl sm:p-9"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3.5 py-1 text-xs font-bold text-green-800">
              <CheckCircle2 className="h-4 w-4" />
              PAYMENT VERIFIED | {paymentRef}
            </div>

            <h2 className="font-display mt-4 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Pick your preferred date &amp; time.
            </h2>

            <div className="mt-6 space-y-4">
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
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm font-semibold text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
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
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm font-semibold text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                >
                  {AVAILABLE_TIMES.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0A]/10 pt-5">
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

        {/* CONFIRMED RECEIPT */}
        {stage === "confirmed" && (
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[1.75rem] border border-white/15 bg-[#0A0A0A] p-7 text-white shadow-2xl sm:p-9"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF5500] text-white">
              <CheckCircle2 className="h-6 w-6" />
            </div>

            <h2 className="font-display mt-5 text-2xl font-bold text-white sm:text-4xl">
              Congratulations, {name.split(" ")[0]}. Your session is booked!
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
              Your 90-Day Growth Strategy Session for{" "}
              <strong>{businessName}</strong> is confirmed for{" "}
              <strong className="text-[#FF5500]">
                {formatReadableDate(selectedDate)} at {selectedTime}
              </strong>
              . A confirmation email and calendar invite are on the way to{" "}
              <strong>{email}</strong>.
            </p>

            <div className="mt-6 grid gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-5 text-xs sm:grid-cols-3 sm:text-sm">
              <div>
                <p className="text-white/50">Reference</p>
                <p className="mt-1 font-bold text-white">{paymentRef}</p>
              </div>
              <div>
                <p className="text-white/50">Session Fee</p>
                <p className="mt-1 font-bold text-[#FF5500]">
                  {formatCurrency(auditPrice, currency)} (100% Creditable)
                </p>
              </div>
              <div>
                <p className="text-white/50">Focus</p>
                <p className="mt-1 font-bold text-white">
                  {SERVICE_OPTIONS.find((s) => s.value === serviceInterest)
                    ?.label || serviceInterest}
                </p>
              </div>
            </div>

            <HandwrittenNote className="mt-5" rotate={-1}>
              Looking forward to building with you. Ajirenike
            </HandwrittenNote>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
