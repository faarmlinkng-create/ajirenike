"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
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

type Step = "qualify" | "unqualified" | "payment" | "calendar" | "confirmed";

const BUDGET_OPTIONS: Record<
  CurrencyCode,
  { label: string; value: number }[]
> = {
  NGN: [
    { label: "Under ₦500,000 / month", value: 250000 },
    { label: "₦500,000 – ₦1,500,000 / month", value: 500000 },
    { label: "₦1,500,000 – ₦5,000,000 / month", value: 1500000 },
    { label: "₦5,000,000+ / month", value: 5000000 },
  ],
  USD: [
    { label: "Under $350 / month", value: 200 },
    { label: "$350 – $1,000 / month", value: 350 },
    { label: "$1,000 – $3,500 / month", value: 1000 },
    { label: "$3,500+ / month", value: 3500 },
  ],
};

const REVENUE_OPTIONS: Record<CurrencyCode, string[]> = {
  NGN: [
    "Under ₦2M / month",
    "₦2M – ₦10M / month",
    "₦10M – ₦50M / month",
    "₦50M+ / month",
  ],
  USD: [
    "Under $2,000 / month",
    "$2,000 – $10,000 / month",
    "$10,000 – $50,000 / month",
    "$50,000+ / month",
  ],
};

const SERVICE_OPTIONS = [
  { value: "growth-system", label: "The Growth System (Acquisition + Conversion + Retention)" },
  { value: "campaigns", label: "Campaign Architecture (Launches & Repositioning)" },
  { value: "branded-media", label: "Branded Media Studio (Organic Media Brand)" },
  { value: "web-and-apps", label: "Web & App Engineering (Interactive Site / App)" },
];

const AVAILABLE_DAYS = [
  { label: "Tue, Next Week", date: "Tuesday" },
  { label: "Wed, Next Week", date: "Wednesday" },
  { label: "Thu, Next Week", date: "Thursday" },
  { label: "Fri, Next Week", date: "Friday" },
];

const AVAILABLE_TIMES = [
  "10:00 AM WAT",
  "12:00 PM WAT",
  "2:30 PM WAT",
  "4:30 PM WAT",
];

export function BookingFunnel({ initialService }: { initialService?: string }) {
  const [currency, setCurrency] = useState<CurrencyCode>("NGN");
  const [step, setStep] = useState<Step>("qualify");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [website, setWebsite] = useState("");
  const [monthlyRevenue, setMonthlyRevenue] = useState(REVENUE_OPTIONS.NGN[1]);
  const [monthlyMarketingBudget, setMonthlyMarketingBudget] = useState(500000);
  const [serviceInterest, setServiceInterest] = useState(
    initialService || "growth-system"
  );
  const [marketingHistory, setMarketingHistory] = useState("");
  const [biggestBottleneck, setBiggestBottleneck] = useState("");

  // Booking state
  const [applicationId, setApplicationId] = useState("");
  const [paymentRef, setPaymentRef] = useState("");
  const [selectedDay, setSelectedDay] = useState(AVAILABLE_DAYS[0].label);
  const [selectedTime, setSelectedTime] = useState(AVAILABLE_TIMES[1]);

  const auditPrice =
    currency === "NGN"
      ? SITE_CONFIG.auditPricing.NGN
      : SITE_CONFIG.auditPricing.USD;

  const handleCurrencySwitch = (next: CurrencyCode) => {
    setCurrency(next);
    setMonthlyRevenue(REVENUE_OPTIONS[next][1]);
    setMonthlyMarketingBudget(BUDGET_OPTIONS[next][1].value);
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
      setStep(data.qualified ? "payment" : "unqualified");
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

      // Preview flow advances immediately to calendar selection
      setPaymentRef(data.reference);
      setStep("calendar");
    } catch {
      setError("Could not connect to payment service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Top Progress & Currency Bar */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#0A0A0A]/12 bg-white p-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
          <span
            className={`rounded-full px-3 py-1 ${
              step === "qualify"
                ? "bg-[#FF5500] text-white"
                : "bg-[#0A0A0A]/10 text-[#0A0A0A]"
            }`}
          >
            1. Qualify
          </span>
          <span className="text-[#0A0A0A]/30">→</span>
          <span
            className={`rounded-full px-3 py-1 ${
              step === "payment"
                ? "bg-[#FF5500] text-white"
                : "bg-[#0A0A0A]/10 text-[#0A0A0A]"
            }`}
          >
            2. Paid Audit
          </span>
          <span className="text-[#0A0A0A]/30">→</span>
          <span
            className={`rounded-full px-3 py-1 ${
              step === "calendar" || step === "confirmed"
                ? "bg-[#FF5500] text-white"
                : "bg-[#0A0A0A]/10 text-[#0A0A0A]"
            }`}
          >
            3. Calendar
          </span>
        </div>

        {/* NGN / USD Toggle */}
        <div className="flex items-center gap-2 rounded-full bg-[#F2F2F2] p-1">
          <button
            type="button"
            onClick={() => handleCurrencySwitch("NGN")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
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
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              currency === "USD"
                ? "bg-[#0A0A0A] text-white"
                : "text-[#525252] hover:text-[#0A0A0A]"
            }`}
          >
            USD ($)
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* =====================================================
            STEP 1: QUALIFICATION APPLICATION
           ===================================================== */}
        {step === "qualify" && (
          <motion.form
            key="qualify"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            onSubmit={handleQualificationSubmit}
            className="rounded-[2rem] border-2 border-[#0A0A0A] bg-white p-7 shadow-[10px_10px_0px_#FF5500] sm:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-extrabold text-[#0A0A0A] sm:text-3xl">
                Tell me about your business
              </h2>
              <span className="font-hand text-2xl text-[#FF5500]">
                Takes ~2 minutes
              </span>
            </div>
            <p className="mt-2 text-sm text-[#525252]">
              Qualified brands (minimum{" "}
              <strong>
                {currency === "NGN" ? "₦500,000/month" : "$350+/month"}
              </strong>{" "}
              marketing budget) immediately unlock the{" "}
              <strong>{formatCurrency(auditPrice, currency)}</strong> Paid
              Growth Audit &amp; calendar.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Your Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Chinedu Okafor"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/20 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Work Email *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourbrand.com"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/20 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  WhatsApp / Phone Number *
                </label>
                <input
                  required
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/20 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Brand / Business Name *
                </label>
                <input
                  required
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Your company name"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/20 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Website or Instagram Handle
                </label>
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yourbrand.com or @yourbrand"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/20 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Current Monthly Revenue *
                </label>
                <select
                  value={monthlyRevenue}
                  onChange={(e) => setMonthlyRevenue(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/20 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500]"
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
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/20 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500]"
                >
                  {BUDGET_OPTIONS[currency].map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Which area do you want to focus on first? *
                </label>
                <select
                  value={serviceInterest}
                  onChange={(e) => setServiceInterest(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/20 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500]"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  What have you already tried in marketing, and where are leads
                  getting stuck? *
                </label>
                <textarea
                  required
                  rows={3}
                  value={marketingHistory}
                  onChange={(e) => setMarketingHistory(e.target.value)}
                  placeholder="Tell me what you have run so far, where leads come from, or what you want to launch next..."
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/20 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  What would a huge win look like for your business in the next
                  90 days?
                </label>
                <input
                  type="text"
                  value={biggestBottleneck}
                  onChange={(e) => setBiggestBottleneck(e.target.value)}
                  placeholder="e.g. Consistent qualified leads every week without me manually chasing DMs"
                  className="mt-2 w-full rounded-xl border border-[#0A0A0A]/20 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500]"
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#0A0A0A]/10 pt-6 sm:flex-row sm:items-center">
              <p className="text-xs text-[#525252]">
                Your information stays completely private.
              </p>
              <MagneticButton type="submit" variant="primary" disabled={loading}>
                {loading
                  ? "Checking Qualification..."
                  : "Continue to Growth Audit"}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </motion.form>
        )}

        {/* =====================================================
            UNQUALIFIED ROUTE (WARM, RESPECTFUL BIG-BROTHER NOTE)
           ===================================================== */}
        {step === "unqualified" && (
          <motion.div
            key="unqualified"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border border-[#0A0A0A]/15 bg-white p-8 sm:p-12"
          >
            <HandwrittenNote rotate={-1}>
              First off, respect for building {businessName}.
            </HandwrittenNote>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-[#0A0A0A]">
              Right now, a full Growth System engagement would be heavier than
              what you need.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#404040]">
              Our paid audits and system builds are designed for brands actively
              investing at least{" "}
              <strong>
                {currency === "NGN" ? "₦500,000/month" : "$350+/month"}
              </strong>{" "}
              into marketing so the return actually makes sense for you. I never
              want to take money from an early-stage founder when you should put
              that cash straight into testing your product and content first.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#404040]">
              Follow along on Instagram and LinkedIn ({SITE_CONFIG.handle}). I
              share real marketing systems, offers, and conversion breakdowns
              every single week for free. The moment your budget crosses that
              stage, come right back here and let us build.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#E64C00]"
              >
                Follow {SITE_CONFIG.handle} on Instagram
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setStep("qualify")}
                className="rounded-full border border-[#0A0A0A]/20 px-6 py-3.5 text-sm font-bold text-[#0A0A0A] hover:border-[#FF5500]"
              >
                Edit My Application
              </button>
            </div>
          </motion.div>
        )}

        {/* =====================================================
            STEP 2: PAID GROWTH AUDIT CHECKOUT
           ===================================================== */}
        {step === "payment" && (
          <motion.div
            key="payment"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border-2 border-[#0A0A0A] bg-white p-8 shadow-[10px_10px_0px_#FF5500] sm:p-12"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3.5 py-1 text-xs font-bold text-green-800">
              <Sparkles className="h-3.5 w-3.5" />
              QUALIFIED | APPLICATION {applicationId}
            </div>

            <h2 className="font-display mt-4 text-3xl font-extrabold text-[#0A0A0A] sm:text-4xl">
              Great fit, {name.split(" ")[0]}. Lock in your 60-Minute Paid
              Growth Audit.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#404040]">
              Once your audit fee is settled, you immediately pick your exact
              day and time on my calendar. On our call, we will break down your
              Acquisition, Conversion, and Retention gaps and map out a real
              90-day plan for <strong>{businessName}</strong>.
            </p>

            {/* Pricing Summary Card */}
            <div className="mt-8 rounded-2xl border border-[#0A0A0A]/12 bg-[#FAFAFA] p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FF5500]">
                    60-MINUTE PAID GROWTH AUDIT
                  </p>
                  <p className="font-display mt-1 text-4xl font-extrabold text-[#0A0A0A]">
                    {formatCurrency(auditPrice, currency)}
                  </p>
                </div>
                <div className="text-right text-xs text-[#525252]">
                  <p className="font-bold text-[#0A0A0A]">
                    Payment Gateway:{" "}
                    {currency === "NGN" ? "Paystack (NGN)" : "Stripe (USD)"}
                  </p>
                  <p className="mt-1">
                    Switch currency above anytime (₦ ↔ $)
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl bg-white p-4 border border-[#0A0A0A]/10 text-sm text-[#262626]">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5500]" />
                <span>
                  <strong>100% Credit Guarantee:</strong> If we decide to work
                  together within {SITE_CONFIG.auditPricing.creditWindowDays}{" "}
                  days of our session, 100% of your{" "}
                  {formatCurrency(auditPrice, currency)} audit fee is deducted
                  straight from your project invoice.
                </span>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep("qualify")}
                className="text-sm font-bold text-[#525252] hover:text-[#0A0A0A]"
              >
                ← Back to details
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
                  : `Pay ${formatCurrency(auditPrice, currency)} & Unlock Calendar`}
              </MagneticButton>
            </div>
          </motion.div>
        )}

        {/* =====================================================
            STEP 3: CALENDAR PICKER (UNLOCKED AFTER PAYMENT)
           ===================================================== */}
        {step === "calendar" && (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border-2 border-[#0A0A0A] bg-white p-8 shadow-[10px_10px_0px_#FF5500] sm:p-12"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3.5 py-1 text-xs font-bold text-green-800">
              <CheckCircle2 className="h-4 w-4" />
              PAYMENT VERIFIED • REF {paymentRef}
            </div>

            <h2 className="font-display mt-4 text-3xl font-extrabold text-[#0A0A0A]">
              Pick your day &amp; time with Tope.
            </h2>
            <p className="mt-2 text-sm text-[#525252]">
              Select a slot below or open the live Cal.com calendar directly.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  <Calendar className="h-4 w-4 text-[#FF5500]" />
                  Choose a Day
                </p>
                <div className="mt-3 space-y-2.5">
                  {AVAILABLE_DAYS.map((day) => (
                    <button
                      key={day.label}
                      type="button"
                      onClick={() => setSelectedDay(day.label)}
                      className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-bold transition-colors ${
                        selectedDay === day.label
                          ? "border-[#FF5500] bg-[#FF5500]/10 text-[#0A0A0A]"
                          : "border-[#0A0A0A]/15 bg-[#FAFAFA] text-[#404040] hover:border-[#0A0A0A]"
                      }`}
                    >
                      {day.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  <Clock className="h-4 w-4 text-[#FF5500]" />
                  Choose a Time (60 Minutes)
                </p>
                <div className="mt-3 space-y-2.5">
                  {AVAILABLE_TIMES.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-bold transition-colors ${
                        selectedTime === time
                          ? "border-[#FF5500] bg-[#FF5500]/10 text-[#0A0A0A]"
                          : "border-[#0A0A0A]/15 bg-[#FAFAFA] text-[#404040] hover:border-[#0A0A0A]"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0A]/10 pt-6">
              <a
                href={SITE_CONFIG.calComLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#525252] underline hover:text-[#FF5500]"
              >
                Or open Cal.com directly <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <MagneticButton
                type="button"
                variant="primary"
                onClick={() => setStep("confirmed")}
              >
                Confirm {selectedDay} at {selectedTime}
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.div>
        )}

        {/* =====================================================
            STEP 4: CONFIRMED RECEIPT
           ===================================================== */}
        {step === "confirmed" && (
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[2rem] border-2 border-[#0A0A0A] bg-[#0A0A0A] p-8 text-white shadow-[10px_10px_0px_#FF5500] sm:p-12"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF5500] text-white">
              <CheckCircle2 className="h-6 w-6" />
            </div>

            <h2 className="font-display mt-6 text-3xl font-extrabold text-white sm:text-4xl">
              You are locked in, {name.split(" ")[0]}.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-white/75">
              Your 60-minute Paid Growth Audit for <strong>{businessName}</strong>{" "}
              is confirmed for{" "}
              <strong className="text-[#FF5500]">
                {selectedDay} at {selectedTime}
              </strong>
              . A calendar invite and pre-call checklist have been queued for{" "}
              <strong>{email}</strong>.
            </p>

            <div className="mt-8 grid gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-5 text-sm sm:grid-cols-3">
              <div>
                <p className="text-xs text-white/50">Reference</p>
                <p className="mt-1 font-bold text-white">{paymentRef}</p>
              </div>
              <div>
                <p className="text-xs text-white/50">Audit Fee Paid</p>
                <p className="mt-1 font-bold text-[#FF5500]">
                  {formatCurrency(auditPrice, currency)} (100% Creditable)
                </p>
              </div>
              <div>
                <p className="text-xs text-white/50">Focus Area</p>
                <p className="mt-1 font-bold text-white">{serviceInterest}</p>
              </div>
            </div>

            <HandwrittenNote className="mt-6" rotate={-1}>
              Looking forward to building with you. Tope
            </HandwrittenNote>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
