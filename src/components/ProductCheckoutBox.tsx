"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Download,
  Lock,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import { formatCurrency, SITE_CONFIG, type CurrencyCode } from "@/lib/config";
import type { StoreProduct } from "@/lib/products";
import { trackMetaEvent } from "./MetaPixel";

export function ProductCheckoutBox({ product }: { product: StoreProduct }) {
  const [currency, setCurrency] = useState<CurrencyCode>("NGN");
  const [paymentMethod, setPaymentMethod] = useState<
    "Paystack / Card" | "Bank Transfer"
  >("Paystack / Card");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [transferRef, setTransferRef] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    unlocked?: boolean;
    pendingTransfer?: boolean;
  } | null>(null);

  const isCourse = product.type === "video-course";
  const isFree = product.priceNGN === 0 && product.priceUSD === 0;
  const price = currency === "NGN" ? product.priceNGN : product.priceUSD;

  if (isFree) {
    async function handleFreeUnlock(e: React.FormEvent) {
      e.preventDefault();
      setError("");
      if (!fullName.trim() || !email.trim() || !whatsapp.trim()) {
        setError("Please enter your full name, email, and WhatsApp number.");
        return;
      }
      setLoading(true);
      try {
        const res = await fetch("/api/store-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: fullName.trim(),
            email: email.trim(),
            whatsapp: whatsapp.trim(),
            productSlug: product.slug,
            currency: "NGN",
            paymentMethod: "Free Access",
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Could not unlock right now. Please retry.");
          setLoading(false);
          return;
        }
        try {
          localStorage.setItem(`ajirenike_unlocked_${product.slug}`, "1");
        } catch {
          // ignore
        }
        trackMetaEvent("Lead", {
          content_name: product.title,
          content_category: isCourse ? "Free Course" : "Free PDF",
        });
        setResult({ unlocked: true });
      } catch {
        setError("Network issue. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    return (
      <div className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 text-[#0A0A0A] shadow-xl sm:p-7">
        <div className="flex items-center justify-between gap-3 border-b border-[#0A0A0A]/10 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-600">
              {isCourse ? "FREE COURSE" : "FREE PDF"}
            </p>
            <p className="font-display mt-0.5 text-2xl font-bold text-[#0A0A0A]">
              Free Access
            </p>
          </div>
          <span className="rounded-lg bg-emerald-600/12 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
            Instant Email Copy
          </span>
        </div>

        {result?.unlocked ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-50 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                Unlocked &amp; Sent to Your Email
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#444444]">
                A copy is on its way to <strong>{email}</strong>. You can also
                open it right now below.
              </p>
            </div>

            {isCourse ? (
              <Link
                href={`/learn/${product.slug}?unlocked=1`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#E64C00]"
              >
                <PlayCircle className="h-4 w-4 shrink-0" />
                Start Watching Course
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            ) : (
              <a
                href={product.downloadUrl}
                download
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#E64C00]"
              >
                <Download className="h-4 w-4 shrink-0" />
                Download PDF
              </a>
            )}
          </div>
        ) : (
          <form onSubmit={handleFreeUnlock} className="mt-4 space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#333333]">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-[#0A0A0A]/15 bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#333333]">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@brand.com"
                className="w-full rounded-xl border border-[#0A0A0A]/15 bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#333333]">
                WhatsApp Number
              </label>
              <input
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+234 800 000 0000"
                className="w-full rounded-xl border border-[#0A0A0A]/15 bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#E64C00] disabled:opacity-60"
            >
              {isCourse ? (
                <PlayCircle className="h-4 w-4 shrink-0" />
              ) : (
                <Download className="h-4 w-4 shrink-0" />
              )}
              {loading
                ? "Unlocking..."
                : isCourse
                  ? "Unlock Free Course"
                  : "Send Me the PDF"}
            </button>
          </form>
        )}

        <div className="mt-4 border-t border-[#0A0A0A]/10 pt-3.5 text-center">
          <Link
            href="/book"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A] hover:text-[#FF5500]"
          >
            Want 1-on-1 help? Work With Me
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  function copyAccountNumber() {
    navigator.clipboard
      ?.writeText(SITE_CONFIG.bankTransfer.accountNumber)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  }

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!fullName.trim() || !email.trim() || !whatsapp.trim()) {
      setError("Please enter your full name, email, and WhatsApp number.");
      return;
    }
    if (paymentMethod === "Bank Transfer" && !transferRef.trim()) {
      setError(
        "Please enter your transfer reference or bank sender name so I can verify your transfer quickly."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/store-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          productSlug: product.slug,
          currency,
          paymentMethod,
          transferRef: transferRef.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not process your request. Please retry.");
        setLoading(false);
        return;
      }

      if (paymentMethod === "Paystack / Card" && data.paystackUrl) {
        trackMetaEvent("InitiateCheckout", {
          content_name: product.title,
          value: price,
          currency,
        });
        window.location.href = data.paystackUrl;
        return;
      }

      if (data.pendingVerification) {
        trackMetaEvent("InitiateCheckout", {
          content_name: product.title,
          value: price,
          currency,
        });
        setResult({ pendingTransfer: true });
      } else {
        try {
          localStorage.setItem(`ajirenike_unlocked_${product.slug}`, "1");
        } catch {
          // ignore
        }
        trackMetaEvent("Lead", {
          content_name: product.title,
          content_category: isCourse ? "Free Course" : "Free PDF",
        });
        setResult({ unlocked: true });
      }
    } catch {
      setError("Network issue. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-7">
      {/* Header Price + Currency Toggle */}
      <div className="flex items-center justify-between gap-3 border-b border-[#0A0A0A]/10 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5500]">
            {isCourse ? "ONLINE + DOWNLOADABLE" : "INSTANT PDF ACCESS"}
          </p>
          <p className="font-display mt-1 text-3xl font-bold text-[#0A0A0A]">
            {formatCurrency(price, currency)}
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#0A0A0A]/12 bg-[#F8F7F4] p-1">
          {(["NGN", "USD"] as const).map((curr) => (
            <button
              key={curr}
              type="button"
              onClick={() => setCurrency(curr)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                currency === curr
                  ? "bg-[#0A0A0A] text-white"
                  : "text-[#555555] hover:text-[#0A0A0A]"
              }`}
            >
              {curr}
            </button>
          ))}
        </div>
      </div>

      {/* State 1: Bank Transfer Submitted */}
      {result?.pendingTransfer ? (
        <div className="mt-5 space-y-4">
          <div className="rounded-xl border border-amber-500/35 bg-amber-50 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
              <Clock className="h-5 w-5 text-[#FF5500]" />
              Transfer Received for Verification
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#444444]">
              Thank you, <strong>{fullName}</strong>. I have been notified of
              your transfer reference (<strong>{transferRef}</strong>). As soon
              as your transfer is confirmed, your access link will be sent
              straight to <strong>{email}</strong> and your WhatsApp.
            </p>
          </div>
          <Link
            href="/store"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0A0A0A]/15 px-5 py-3 text-xs font-bold text-[#0A0A0A] hover:border-[#FF5500]"
          >
            Back to Store
          </Link>
        </div>
      ) : result?.unlocked ? (
        /* State 2: Instant Access Unlocked */
        <div className="mt-5 space-y-4">
          <div className="rounded-xl border border-[#FF5500]/30 bg-[#FF5500]/8 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
              <CheckCircle2 className="h-5 w-5 text-[#FF5500]" />
              Access Unlocked &amp; Sent to Your Email
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#444444]">
              We sent your direct access link to <strong>{email}</strong>. You
              can also open it right now below.
            </p>
          </div>

          {isCourse ? (
            <Link
              href={`/learn/${product.slug}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#E64C00]"
            >
              <PlayCircle className="h-4 w-4 shrink-0" />
              Open Online Course &amp; Quizzes
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          ) : (
            <a
              href={product.downloadUrl}
              download
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#E64C00]"
            >
              <Download className="h-4 w-4 shrink-0" />
              Download Your PDF Now
            </a>
          )}
        </div>
      ) : (
        /* State 3: Clean 2-Option Payment Form */
        <form onSubmit={handleCheckout} className="mt-5 space-y-4">
          {/* Payment Method Selector */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#555555]">
              Choose How You Want to Pay
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPaymentMethod("Paystack / Card")}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all ${
                  paymentMethod === "Paystack / Card"
                    ? "border-[#FF5500] bg-[#FF5500]/10 text-[#0A0A0A]"
                    : "border-[#0A0A0A]/12 bg-[#F8F7F4] text-[#555555] hover:border-[#0A0A0A]/30"
                }`}
              >
                <CreditCard className="h-4 w-4 text-[#FF5500]" />
                Pay Online
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("Bank Transfer")}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all ${
                  paymentMethod === "Bank Transfer"
                    ? "border-[#FF5500] bg-[#FF5500]/10 text-[#0A0A0A]"
                    : "border-[#0A0A0A]/12 bg-[#F8F7F4] text-[#555555] hover:border-[#0A0A0A]/30"
                }`}
              >
                <Building2 className="h-4 w-4 text-[#FF5500]" />
                Bank Transfer
              </button>
            </div>
          </div>

          {/* Bank Details Box (Only shown when Bank Transfer is selected) */}
          {paymentMethod === "Bank Transfer" && (
            <div className="rounded-xl border border-[#0A0A0A]/12 bg-[#F8F7F4] p-4 text-xs">
              <p className="font-bold uppercase tracking-wider text-[#FF5500]">
                Transfer {formatCurrency(price, currency)} To:
              </p>
              <div className="mt-2.5 space-y-1.5 text-[#222222]">
                <p>
                  <span className="text-[#666666]">Bank:</span>{" "}
                  <strong>{SITE_CONFIG.bankTransfer.bankName}</strong>
                </p>
                <p>
                  <span className="text-[#666666]">Account Name:</span>{" "}
                  <strong>{SITE_CONFIG.bankTransfer.accountName}</strong>
                </p>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <p>
                    <span className="text-[#666666]">Account No:</span>{" "}
                    <strong className="font-mono text-sm">
                      {SITE_CONFIG.bankTransfer.accountNumber}
                    </strong>
                  </p>
                  <button
                    type="button"
                    onClick={copyAccountNumber}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0A0A0A] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#FF5500]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Buyer Details */}
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#333333]">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-[#0A0A0A]/15 bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#333333]">
                Email Address (where your access link goes)
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@brand.com"
                className="w-full rounded-xl border border-[#0A0A0A]/15 bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#333333]">
                WhatsApp Number
              </label>
              <input
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+234 800 000 0000"
                className="w-full rounded-xl border border-[#0A0A0A]/15 bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
              />
            </div>

            {paymentMethod === "Bank Transfer" && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#333333]">
                  Transfer Reference or Sender Account Name
                </label>
                <input
                  type="text"
                  required
                  value={transferRef}
                  onChange={(e) => setTransferRef(e.target.value)}
                  placeholder="e.g. Sent from Chidi Okafor / Ref #12345"
                  className="w-full rounded-xl border border-[#0A0A0A]/15 bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#FF5500] focus:bg-white"
                />
              </div>
            )}
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#E64C00] disabled:opacity-60"
          >
            <Lock className="h-4 w-4 shrink-0" />
            {loading
              ? "Processing..."
              : paymentMethod === "Bank Transfer"
                ? `Confirm Transfer (${formatCurrency(price, currency)})`
                : `Buy Now (${formatCurrency(price, currency)})`}
          </button>

          <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-[11px] text-[#666666]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#FF5500]" />
            Paystack Online or Bank Transfer · Instant Email Delivery
          </p>
        </form>
      )}
    </div>
  );
}
