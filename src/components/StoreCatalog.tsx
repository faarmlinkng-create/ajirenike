"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  GraduationCap,
  PlayCircle,
} from "lucide-react";
import { formatCurrency, type CurrencyCode } from "@/lib/config";
import {
  STORE_PRODUCTS,
  type ProductType,
  type StoreProduct,
} from "@/lib/products";

export function StoreCatalog() {
  const [filter, setFilter] = useState<"all" | ProductType>("all");
  const [currency, setCurrency] = useState<CurrencyCode>("NGN");
  const [products, setProducts] = useState<StoreProduct[]>(STORE_PRODUCTS);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.products?.length) setProducts(d.products);
      })
      .catch(() => {});
  }, []);

  const filtered =
    filter === "all"
      ? products
      : products.filter((p) => p.type === filter);

  return (
    <div>
      {/* Clean Filter & Currency Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0A0A0A]/10 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: "All Products" },
              { id: "video-course", label: "Video Courses" },
              { id: "pdf-playbook", label: "PDF Playbooks" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                filter === tab.id
                  ? "bg-[#0A0A0A] text-white shadow-sm"
                  : "border border-[#0A0A0A]/12 bg-white text-[#333333] hover:border-[#FF5500]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-xl border border-[#0A0A0A]/12 bg-white p-1">
          {(["NGN", "USD"] as const).map((curr) => (
            <button
              key={curr}
              type="button"
              onClick={() => setCurrency(curr)}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                currency === curr
                  ? "bg-[#FF5500] text-white"
                  : "text-[#555555] hover:text-[#0A0A0A]"
              }`}
            >
              {curr === "NGN" ? "₦ NGN" : "$ USD"}
            </button>
          ))}
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((product) => {
          const isCourse = product.type === "video-course";
          const price =
            currency === "NGN" ? product.priceNGN : product.priceUSD;

          return (
            <div
              key={product.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#0A0A0A]/12 bg-white shadow-sm transition-all hover:border-[#FF5500]/60 hover:shadow-xl"
            >
              {/* Visual Cover */}
              <div className="relative h-56 overflow-hidden bg-[#0A0A0A]">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/35 to-transparent" />

                <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0A0A0A]/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {isCourse ? (
                      <PlayCircle className="h-3.5 w-3.5 text-[#FF5500]" />
                    ) : (
                      <BookOpen className="h-3.5 w-3.5 text-[#FF5500]" />
                    )}
                    {isCourse ? "Video Course" : "PDF Playbook"}
                  </span>

                  <span className="whitespace-nowrap rounded-lg bg-[#FF5500] px-3 py-1.5 text-xs font-bold text-white shadow">
                    {formatCurrency(price, currency)}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
                  {isCourse ? (
                    <>
                      <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                        <GraduationCap className="h-3.5 w-3.5 text-[#FF8C52]" />
                        Watch Online + Quiz
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                        <Download className="h-3.5 w-3.5 text-[#FF8C52]" />
                        Downloadable
                      </span>
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      <Download className="h-3.5 w-3.5 text-[#FF8C52]" />
                      Instant PDF Download + Email Copy
                    </span>
                  )}
                </div>
              </div>

              {/* Product Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-display text-2xl font-bold leading-snug text-[#0A0A0A]">
                    {product.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4A4A]">
                    {product.subtitle}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {product.highlights.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#333333]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5500]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#0A0A0A]/10 pt-5">
                  <div>
                    <p className="text-[11px] font-medium text-[#666666]">
                      One-time access
                    </p>
                    <p className="font-display text-xl font-bold text-[#0A0A0A]">
                      {formatCurrency(price, currency)}
                    </p>
                  </div>

                  <Link
                    href={`/store/${product.slug}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#0A0A0A] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#FF5500] sm:text-sm"
                  >
                    {isCourse ? "View Course" : "Get Playbook"}
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
