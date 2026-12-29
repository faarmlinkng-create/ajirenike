"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Lock,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import { formatCurrency, type CurrencyCode } from "@/lib/config";
import type { StoreProduct } from "@/lib/products";

export function ProductCheckoutBox({ product }: { product: StoreProduct }) {
  const [currency, setCurrency] = useState<CurrencyCode>("NGN");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const isCourse = product.type === "video-course";
  const price = currency === "NGN" ? product.priceNGN : product.priceUSD;

  async function handleCheckout(e: React.FormEvent) {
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
          currency,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not process your request. Please retry.");
        setLoading(false);
        return;
      }

      if (product.paystackUrl && currency === "NGN") {
        window.location.href = product.paystackUrl;
        return;
      }

      setUnlocked(true);
    } catch {
      setError("Network issue. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 shadow-xl sm:p-7">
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

      {unlocked ? (
        <div className="mt-5 space-y-4">
          <div className="rounded-xl border border-[#FF5500]/30 bg-[#FF5500]/8 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
              <CheckCircle2 className="h-5 w-5 text-[#FF5500]" />
              Access Unlocked &amp; Sent to Your Email
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#444444]">
              We have sent your receipt and direct access link to{" "}
              <strong>{email}</strong>. You can start right now below.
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
        <form onSubmit={handleCheckout} className="mt-5 space-y-3.5">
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
              ? "Preparing Your Access..."
              : isCourse
                ? `Get Course Access (${formatCurrency(price, currency)})`
                : `Buy & Download PDF (${formatCurrency(price, currency)})`}
          </button>

          {isCourse && (
            <Link
              href={`/learn/${product.slug}`}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#0A0A0A]/15 px-4 py-2.5 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
            >
              <PlayCircle className="h-3.5 w-3.5" />
              Preview Course Portal &amp; Quiz Experience
            </Link>
          )}

          <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-[11px] text-[#666666]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#FF5500]" />
            Paystack (NGN) &amp; International Cards · Instant Email Delivery
          </p>
        </form>
      )}
    </div>
  );
}
