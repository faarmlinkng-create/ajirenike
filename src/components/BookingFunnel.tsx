"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react";
import { type CurrencyCode } from "@/lib/config";
import { HandwrittenNote } from "./HandwrittenNote";
import { MagneticButton } from "./MagneticButton";
import { AppSelect } from "./AppSelect";
import { trackMetaEvent } from "./MetaPixel";

type FunnelStage =
  | "card-1"
  | "card-2"
  | "card-3"
  | "card-4"
  | "unqualified"
  | "calendar"
  | "confirmed";

const DISCOVERY_SOURCES = [
  "Instagram (@Ajirenikebabatope)",
  "Google Search",
  "Referred by a friend / founder",
  "WhatsApp",
  "TikTok / Reels",
  "Facebook / Ads",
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
  { value: "growth-system", label: "The Eight-Figure System (8FS)" },
  { value: "ad-setup", label: "Paid Ad Setup & Scaling" },
  { value: "campaigns", label: "Brand Campaigns" },
  { value: "creatives", label: "Marketing Creatives" },
  { value: "whatsapp-ai", label: "AI WhatsApp Sales Assistant" },
  { value: "web-and-apps", label: "Websites & Apps" },
];

const EXACT_TIME_SLOTS = [
  "9:00 AM WAT",
  "9:30 AM WAT",
  "10:00 AM WAT",
  "10:30 AM WAT",
  "11:00 AM WAT",
  "11:30 AM WAT",
  "12:00 PM WAT",
  "12:30 PM WAT",
  "1:00 PM WAT",
  "1:30 PM WAT",
  "2:00 PM WAT",
  "2:30 PM WAT",
  "3:00 PM WAT",
  "3:30 PM WAT",
  "4:00 PM WAT",
  "4:30 PM WAT",
  "5:00 PM WAT",
  "5:30 PM WAT",
  "6:00 PM WAT",
];

const DAY_HEADERS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// ==========================================
// STRICT REAL-TIME VALIDATION HELPERS
// ==========================================
function validateFullName(val: string): string | null {
  const clean = val.trim();
  if (!clean) return "Please enter your full name.";
  if (clean.length < 2 || !/[a-zA-Z]{2,}/.test(clean)) {
    return "Please enter a real name using letters (not random numbers).";
  }
  if (/^([a-zA-Z])\1{3,}$/.test(clean.replace(/\s+/g, ""))) {
    return "Please enter your actual name.";
  }
  return null;
}

function validateBusinessName(val: string): string | null {
  const clean = val.trim();
  if (!clean) return "Please enter your brand or business name.";
  if (clean.length < 2) return "Please enter your full brand name.";
  return null;
}

function validateOptionalBrandLink(val: string): string | null {
  const clean = val.trim();
  if (!clean) return null; // Optional — empty is allowed!
  // Accept @instagramhandle, https://..., or domain.com/...
  const isHandle = /^@[a-zA-Z0-9._]{2,30}$/.test(clean);
  const isUrlOrDomain =
    /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/\S*)?$/.test(clean);
  if (!isHandle && !isUrlOrDomain) {
    return "If you add a brand page, enter a valid link (e.g. https://instagram.com/yourbrand, yourbrand.com, or @yourbrand) — or leave it blank.";
  }
  return null;
}

function validateEmail(val: string): string | null {
  const clean = val.trim().toLowerCase();
  if (!clean) return "Please enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(clean)) {
    return "Please enter a valid email address (e.g. yourname@gmail.com).";
  }
  const domain = clean.split("@")[1] || "";
  const typos: Record<string, string> = {
    "gmial.com": "gmail.com",
    "gmal.com": "gmail.com",
    "gamil.com": "gmail.com",
    "gnail.com": "gmail.com",
    "gmail.co": "gmail.com",
    "yaho.com": "yahoo.com",
    "yahoo.co": "yahoo.com",
    "hotmial.com": "hotmail.com",
  };
  if (typos[domain]) {
    return `Did you mean @${typos[domain]}? Please double-check your email spelling.`;
  }
  if (domain === "test.com" || domain === "example.com" || clean.startsWith("asdf@")) {
    return "Please enter your real active email so you receive your confirmation.";
  }
  return null;
}

function validateWhatsApp(val: string): string | null {
  const clean = val.trim();
  if (!clean) return "Please enter your active WhatsApp number.";
  if (/[a-zA-Z]/.test(clean)) {
    return "Phone number should contain digits only (e.g. +234 803 123 4567 or 08031234567).";
  }
  const digits = clean.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return "Please enter a valid 10 to 15 digit WhatsApp number (e.g. 0803 123 4567 or +234 803 123 4567).";
  }
  if (/^(\d)\1+$/.test(digits) || digits === "1234567890" || digits === "0123456789") {
    return "Please enter your real WhatsApp number so I can send your call link.";
  }
  return null;
}

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getTomorrow(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  return d;
}

function formatReadableDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function BookingFunnel({ initialService }: { initialService?: string }) {
  const tomorrow = useMemo(() => getTomorrow(), []);
  const [currency, setCurrency] = useState<CurrencyCode>("NGN");
  const [stage, setStage] = useState<FunnelStage>("card-1");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [guideSent, setGuideSent] = useState(false);

  // Card 1
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [website, setWebsite] = useState("");
  const [discoverySource, setDiscoverySource] = useState(DISCOVERY_SOURCES[0]);

  // Card 2
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  // Card 3
  const [conversionChannel, setConversionChannel] = useState(
    CONVERSION_CHANNELS[0]
  );
  const [highestMonthlyRevenue, setHighestMonthlyRevenue] = useState(
    REVENUE_OPTIONS.NGN[1]
  );
  const [monthlyMarketingBudget, setMonthlyMarketingBudget] = useState(500000);

  // Card 4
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

  // Built-in Calendar State
  const [applicationId, setApplicationId] = useState("");
  const [calMonth, setCalMonth] = useState(
    () => new Date(tomorrow.getFullYear(), tomorrow.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState(() => toIsoDate(tomorrow));
  const [selectedTime, setSelectedTime] = useState("2:00 PM WAT");
  const [blockedDates, setBlockedDates] = useState<string[]>([]);
  const [unavailableSlots, setUnavailableSlots] = useState<
    Record<string, string[]>
  >({});

  useEffect(() => {
    fetch("/api/availability", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then(
        (
          d: {
            blockedDates?: string[];
            unavailableSlots?: Record<string, string[]>;
          } | null
        ) => {
          if (!d) return;
          const bDates = Array.isArray(d.blockedDates) ? d.blockedDates : [];
          const uSlots = d.unavailableSlots || {};
          setBlockedDates(bDates);
          setUnavailableSlots(uSlots);

          // Auto-advance default date if tomorrow is fully blocked
          let candidate = new Date(tomorrow);
          for (let i = 0; i < 30; i++) {
            const iso = toIsoDate(candidate);
            if (!bDates.includes(iso)) {
              setSelectedDate(iso);
              const taken = uSlots[iso] || [];
              const firstFree = EXACT_TIME_SLOTS.find(
                (t) => !taken.includes(t)
              );
              if (firstFree) setSelectedTime(firstFree);
              break;
            }
            candidate.setDate(candidate.getDate() + 1);
          }
        }
      )
      .catch(() => {});
  }, [tomorrow]);

  const progressMap: Record<FunnelStage, number> = {
    "card-1": 20,
    "card-2": 40,
    "card-3": 60,
    "card-4": 80,
    unqualified: 100,
    calendar: 92,
    confirmed: 100,
  };

  const stepLabelMap: Record<FunnelStage, string> = {
    "card-1": "Step 1 of 4 | Your Brand",
    "card-2": "Step 2 of 4 | Contact Details",
    "card-3": "Step 3 of 4 | Current Numbers",
    "card-4": "Step 4 of 4 | Your Vision",
    unqualified: "A Free Gift For You",
    calendar: "Pick Your Exact Date & Time",
    confirmed: "Call Confirmed",
  };

  const handleCurrencySwitch = (next: CurrencyCode) => {
    setCurrency(next);
    setHighestMonthlyRevenue(REVENUE_OPTIONS[next][1]);
    setMonthlyMarketingBudget(BUDGET_OPTIONS[next][1].value);
    setWillingnessToInvest(INVEST_OPTIONS[next][0]);
  };

  const clearFieldError = (key: string) => {
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (error) setError("");
  };

  const nextFromCard1 = () => {
    const errs: Record<string, string> = {};
    const nameErr = validateFullName(name);
    const bizErr = validateBusinessName(businessName);
    const linkErr = validateOptionalBrandLink(website);
    if (nameErr) errs.name = nameErr;
    if (bizErr) errs.businessName = bizErr;
    if (linkErr) errs.website = linkErr;

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setError("Please fix the highlighted fields above before continuing.");
      return;
    }
    setFieldErrors({});
    setError("");
    setStage("card-2");
  };

  const nextFromCard2 = () => {
    const errs: Record<string, string> = {};
    const emailErr = validateEmail(email);
    const waErr = validateWhatsApp(whatsapp);
    if (emailErr) errs.email = emailErr;
    if (waErr) errs.whatsapp = waErr;

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setError(
        "Please enter a real email and valid WhatsApp number so we can confirm your call."
      );
      return;
    }
    setFieldErrors({});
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
          name: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          businessName: businessName.trim(),
          website: website.trim() || undefined,
          discoverySource,
          conversionChannel,
          currency,
          highestMonthlyRevenue,
          monthlyMarketingBudget,
          willingnessToInvest,
          admiredBrand: admiredBrand.trim() || undefined,
          monthlyCustomerGoal: monthlyCustomerGoal.trim() || undefined,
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
      trackMetaEvent("Lead", {
        content_name: `Application: ${serviceInterest}`,
        content_category: data.qualified ? "Qualified" : "Nurture",
      });
      // No paywall! Qualified founders go straight to the built-in calendar picker.
      setStage(data.qualified ? "calendar" : "unqualified");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmBooking = async () => {
    if (!selectedDate || !selectedTime) {
      setError("Please pick both a date and an exact time for your call.");
      return;
    }
    setError("");
    setLoading(true);
    const serviceLabel =
      SERVICE_OPTIONS.find((s) => s.value === serviceInterest)?.label ||
      serviceInterest;
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId,
          name: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          businessName: businessName.trim(),
          serviceInterest: serviceLabel,
          date: selectedDate,
          dateLabel: formatReadableDate(selectedDate),
          time: selectedTime,
          website: website.trim() || undefined,
          monthlyCustomerGoal: monthlyCustomerGoal.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not book that slot. Please try again.");
        setLoading(false);
        return;
      }
      trackMetaEvent("Schedule", {
        content_name: serviceLabel,
      });
      setStage("confirmed");
    } catch {
      setError("Network error while confirming your call. Please retry.");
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
          fullName: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          source: "qualification_redirect_guide",
        }),
      });
      setGuideSent(true);
    } finally {
      setLoading(false);
    }
  };

  // Calendar grid helper
  const calendarDays = useMemo(() => {
    const year = calMonth.getFullYear();
    const month = calMonth.getMonth();
    const firstDayIdx = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<{
      iso: string;
      day: number;
      disabled: boolean;
      isBlocked?: boolean;
    } | null> = [];

    for (let i = 0; i < firstDayIdx; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(year, month, d);
      dt.setHours(0, 0, 0, 0);
      const iso = toIsoDate(dt);
      const isPast = dt.getTime() < tomorrow.getTime();
      const isBlocked = blockedDates.includes(iso);
      const allTimesTaken =
        (unavailableSlots[iso]?.length || 0) >= EXACT_TIME_SLOTS.length;
      cells.push({
        iso,
        day: d,
        disabled: isPast || isBlocked || allTimesTaken,
        isBlocked: !isPast && (isBlocked || allTimesTaken),
      });
    }
    return cells;
  }, [calMonth, tomorrow, blockedDates, unavailableSlots]);

  const canGoPrevMonth =
    calMonth.getFullYear() > tomorrow.getFullYear() ||
    calMonth.getMonth() > tomorrow.getMonth();

  return (
    <div className="mx-auto max-w-2xl">
      {/* 5-Brands-Per-Month Progress Header */}
      <div className="mb-5 rounded-2xl border border-[#0A0A0A]/10 bg-white p-4 shadow-sm sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5500]">
              I only take on 5 brands every month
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
            className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-8"
          >
            <h2 className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Tell me about your brand.
            </h2>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearFieldError("name");
                  }}
                  placeholder="e.g. Chinedu Okafor"
                  className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:bg-white ${
                    fieldErrors.name
                      ? "border-red-500 bg-red-50/40 focus:border-red-600"
                      : "border-[#0A0A0A]/15 bg-[#FAFAFA] focus:border-[#FF5500]"
                  }`}
                />
                {fieldErrors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Brand / Business Name *
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => {
                    setBusinessName(e.target.value);
                    clearFieldError("businessName");
                  }}
                  placeholder="Your brand name"
                  className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:bg-white ${
                    fieldErrors.businessName
                      ? "border-red-500 bg-red-50/40 focus:border-red-600"
                      : "border-[#0A0A0A]/15 bg-[#FAFAFA] focus:border-[#FF5500]"
                  }`}
                />
                {fieldErrors.businessName && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {fieldErrors.businessName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Brand Page, Website or Instagram (Optional)
                </label>
                <input
                  type="text"
                  value={website}
                  onChange={(e) => {
                    setWebsite(e.target.value);
                    clearFieldError("website");
                  }}
                  placeholder="https://yourbrand.com or @yourbrand"
                  className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:bg-white ${
                    fieldErrors.website
                      ? "border-red-500 bg-red-50/40 focus:border-red-600"
                      : "border-[#0A0A0A]/15 bg-[#FAFAFA] focus:border-[#FF5500]"
                  }`}
                />
                {fieldErrors.website ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {fieldErrors.website}
                  </p>
                ) : (
                  <p className="mt-1 text-[11px] text-[#666666]">
                    Optional — if you do not have a website or Instagram page
                    yet, you can leave this blank.
                  </p>
                )}
              </div>

              <AppSelect
                label="How did you find out about me? *"
                value={discoverySource}
                onChange={setDiscoverySource}
                options={DISCOVERY_SOURCES.map((src) => ({
                  label: src,
                  value: src,
                }))}
              />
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
            className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-8"
          >
            <h2 className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Where should I send your call confirmation?
            </h2>
            <p className="mt-2 text-xs text-[#525252] sm:text-sm">
              Make sure your email and WhatsApp number are active — your call
              link goes straight there.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Active Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError("email");
                  }}
                  placeholder="yourname@gmail.com"
                  className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:bg-white ${
                    fieldErrors.email
                      ? "border-red-500 bg-red-50/40 focus:border-red-600"
                      : "border-[#0A0A0A]/15 bg-[#FAFAFA] focus:border-[#FF5500]"
                  }`}
                />
                {fieldErrors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Active WhatsApp Number *
                </label>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => {
                    setWhatsapp(e.target.value);
                    clearFieldError("whatsapp");
                  }}
                  placeholder="+234 803 000 0000 or 08030000000"
                  className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:bg-white ${
                    fieldErrors.whatsapp
                      ? "border-red-500 bg-red-50/40 focus:border-red-600"
                      : "border-[#0A0A0A]/15 bg-[#FAFAFA] focus:border-[#FF5500]"
                  }`}
                />
                {fieldErrors.whatsapp && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {fieldErrors.whatsapp}
                  </p>
                )}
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
                  setFieldErrors({});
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
            className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-8"
          >
            <h2 className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Where is {businessName || "your brand"} right now?
            </h2>

            <div className="mt-6 space-y-4">
              <AppSelect
                label="How do you currently convert customers? *"
                value={conversionChannel}
                onChange={setConversionChannel}
                options={CONVERSION_CHANNELS.map((ch) => ({
                  label: ch,
                  value: ch,
                }))}
              />

              <AppSelect
                label="What is the highest you have made in a single month? *"
                value={highestMonthlyRevenue}
                onChange={setHighestMonthlyRevenue}
                options={REVENUE_OPTIONS[currency].map((opt) => ({
                  label: opt,
                  value: opt,
                }))}
              />

              <AppSelect
                label="Current Monthly Marketing Budget *"
                value={String(monthlyMarketingBudget)}
                onChange={(val) => setMonthlyMarketingBudget(Number(val))}
                options={BUDGET_OPTIONS[currency].map((opt) => ({
                  label: opt.label,
                  value: String(opt.value),
                }))}
              />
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

        {/* CARD 4 */}
        {stage === "card-4" && (
          <motion.form
            key="card-4"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.22 }}
            onSubmit={handleQualificationSubmit}
            className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-8"
          >
            <h2 className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Where do you want to take {businessName || "your brand"}?
            </h2>

            <div className="mt-6 space-y-4">
              <AppSelect
                label="What are you applying for? *"
                value={serviceInterest}
                onChange={setServiceInterest}
                options={SERVICE_OPTIONS}
              />

              <AppSelect
                label="How much are you willing to invest in growing your brand? *"
                value={willingnessToInvest}
                onChange={setWillingnessToInvest}
                options={INVEST_OPTIONS[currency].map((opt) => ({
                  label: opt,
                  value: opt,
                }))}
              />

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Which brand do you admire and want to build like? (Optional)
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
                  How many customers do you want every month? (Optional)
                </label>
                <input
                  type="text"
                  value={monthlyCustomerGoal}
                  onChange={(e) => setMonthlyCustomerGoal(e.target.value)}
                  placeholder="e.g. 500 to 1,000+ paying customers every month"
                  className="mt-1.5 w-full rounded-xl border border-[#0A0A0A]/15 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>

              <AppSelect
                label="Are you ready to start now, or just enquiring? *"
                value={readiness}
                onChange={(val) =>
                  setReadiness(val as "now" | "30days" | "enquiring")
                }
                options={[
                  { label: "Yes, I am ready to start right now", value: "now" },
                  { label: "Ready to start within 30 days", value: "30days" },
                  { label: "Just enquiring for now", value: "enquiring" },
                ]}
              />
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
                {loading ? "Checking Availability..." : "Continue to Pick Time"}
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
            className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-7 shadow-xl sm:p-9"
          >
            <HandwrittenNote rotate={-1}>
              I have something helpful for you right now, {name.split(" ")[0]}...
            </HandwrittenNote>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Start with my free guide on getting 1,000 customers monthly
              without dancing on TikTok.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#404040] sm:text-base">
              Thank you for sharing your vision for{" "}
              <strong>{businessName}</strong>. Because I only take 5 hands-on
              brands each month, I want to make sure you get real value right
              now where you are.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#404040] sm:text-base">
              Grab my full guide below, and I will also send you practical
              weekly marketing breakdowns directly to <strong>{email}</strong>{" "}
              to help you grow {businessName}.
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
                    : "Send Me The Free 1,000 Customers Guide"}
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
                  Done! Your copy is on its way to {email}.
                </p>
                <p className="mt-1 text-xs leading-relaxed">
                  Check your inbox shortly. Whenever you are ready to build
                  together 1-on-1, you can always come back and pick a call
                  time.
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* BUILT-IN INTERACTIVE CALENDAR & EXACT TIME PICKER (ZERO PAYWALL) */}
        {stage === "calendar" && (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              QUALIFIED · PICK YOUR CALL SLOT
            </div>

            <h2 className="font-display mt-3 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Great fit, {name.split(" ")[0]}. Pick your exact date &amp; time.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#525252] sm:text-sm">
              Choose the day and exact time that works best for you to talk
              1-on-1 about <strong>{businessName}</strong>.
            </p>

            {/* Interactive Month Calendar */}
            <div className="mt-6 rounded-2xl border border-[#0A0A0A]/10 bg-[#FAFAFA] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
                  <Calendar className="h-4 w-4 text-[#FF5500]" />
                  {calMonth.toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={!canGoPrevMonth}
                    onClick={() =>
                      setCalMonth(
                        new Date(
                          calMonth.getFullYear(),
                          calMonth.getMonth() - 1,
                          1
                        )
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#0A0A0A]/12 bg-white text-[#0A0A0A] hover:border-[#FF5500] disabled:opacity-35"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCalMonth(
                        new Date(
                          calMonth.getFullYear(),
                          calMonth.getMonth() + 1,
                          1
                        )
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#0A0A0A]/12 bg-white text-[#0A0A0A] hover:border-[#FF5500]"
                    aria-label="Next month"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-[#777777]">
                {DAY_HEADERS.map((d) => (
                  <span key={d} className="py-1">
                    {d}
                  </span>
                ))}
              </div>

              <div className="mt-1 grid grid-cols-7 gap-1.5">
                {calendarDays.map((cell, idx) => {
                  if (!cell) return <div key={`empty-${idx}`} />;
                  const isSelected = cell.iso === selectedDate;
                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      disabled={cell.disabled}
                      onClick={() => {
                        setSelectedDate(cell.iso);
                        const taken = unavailableSlots[cell.iso] || [];
                        if (taken.includes(selectedTime)) {
                          const firstOpen = EXACT_TIME_SLOTS.find(
                            (t) => !taken.includes(t)
                          );
                          if (firstOpen) setSelectedTime(firstOpen);
                        }
                      }}
                      className={`flex h-10 items-center justify-center rounded-xl text-xs font-bold transition-all ${
                        cell.isBlocked
                          ? "cursor-not-allowed bg-[#EFEFEF] text-[#999999] line-through"
                          : cell.disabled
                            ? "cursor-not-allowed text-[#CCCCCC]"
                            : isSelected
                              ? "bg-[#FF5500] text-white shadow-md"
                              : "bg-white text-[#0A0A0A] hover:border hover:border-[#FF5500] hover:text-[#FF5500]"
                      }`}
                    >
                      {cell.day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Exact 30-Minute Time Picker */}
            <div className="mt-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                <Clock className="h-4 w-4 text-[#FF5500]" />
                Select Exact Time (Nigeria WAT) *
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {EXACT_TIME_SLOTS.map((slot) => {
                  const isTaken = (
                    unavailableSlots[selectedDate] || []
                  ).includes(slot);
                  const active = !isTaken && selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isTaken}
                      onClick={() => setSelectedTime(slot)}
                      className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2 text-xs font-bold transition-all ${
                        isTaken
                          ? "cursor-not-allowed border-[#0A0A0A]/8 bg-[#EFEFEF] text-[#999999]"
                          : active
                            ? "border-[#FF5500] bg-[#FF5500] text-white shadow-sm"
                            : "border-[#0A0A0A]/12 bg-[#FAFAFA] text-[#222222] hover:border-[#FF5500] hover:bg-white"
                      }`}
                    >
                      <span className={isTaken ? "line-through" : ""}>
                        {slot.replace(" WAT", "")}
                      </span>
                      {isTaken && (
                        <span className="text-[9px] font-semibold uppercase tracking-wider text-[#999999]">
                          Booked
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0A]/10 pt-5">
              <div className="text-xs text-[#525252]">
                Selected:{" "}
                <strong className="text-[#0A0A0A]">
                  {formatReadableDate(selectedDate)} · {selectedTime}
                </strong>
              </div>
              <MagneticButton
                type="button"
                variant="primary"
                disabled={loading}
                onClick={handleConfirmBooking}
              >
                {loading ? "Confirming..." : "Confirm My Call Slot"}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </motion.div>
        )}

        {/* CONFIRMED */}
        {stage === "confirmed" && (
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-[#0A0A0A]/12 bg-[#0A0A0A] p-8 text-white shadow-2xl sm:p-10"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF5500] text-white">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <HandwrittenNote className="mt-5" rotate={-1}>
              You are booked in, {name.split(" ")[0]}!
            </HandwrittenNote>
            <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
              Your Strategy Call is Confirmed.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              I just sent a confirmation email to <strong>{email}</strong> with
              your exact date and time. I will also drop your meeting link on
              WhatsApp (<strong>{whatsapp}</strong>) before we speak.
            </p>

            <div className="mt-6 grid gap-3 rounded-2xl border border-white/12 bg-white/[0.04] p-5 text-sm sm:grid-cols-2">
              <div>
                <span className="text-xs text-white/55">Brand</span>
                <p className="font-semibold text-white">{businessName}</p>
              </div>
              <div>
                <span className="text-xs text-white/55">Date &amp; Time</span>
                <p className="font-semibold text-[#FF5500]">
                  {formatReadableDate(selectedDate)} · {selectedTime}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
