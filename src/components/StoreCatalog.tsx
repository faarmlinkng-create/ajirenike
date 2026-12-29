"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, PlayCircle } from "lucide-react";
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
    filter === "all" ? products : products.filter((p) => p.type === filter);

  return (
    <div>
      {/* Clean Filter & Currency Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0A0A0A]/10 pb-5">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: "All" },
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
                  ? "bg-[#0A0A0A] text-white"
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
              className={`whitespace-nowrap rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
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

      {/* Sleek Product Grid */}
      <div className="mt-7 grid gap-5 md:grid-cols-2">
        {filtered.map((product) => {
          const isCourse = product.type === "video-course";
          const isFree = product.priceNGN === 0 && product.priceUSD === 0;
          const price =
            currency === "NGN" ? product.priceNGN : product.priceUSD;

          return (
            <Link
              key={product.slug}
              href={`/store/${product.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#0A0A0A]/12 bg-white shadow-sm transition-all hover:border-[#FF5500]/60 hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden bg-[#0A0A0A]">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent" />

                <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0A0A0A]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {isCourse ? (
                      <PlayCircle className="h-3.5 w-3.5 text-[#FF5500]" />
                    ) : (
                      <BookOpen className="h-3.5 w-3.5 text-[#FF5500]" />
                    )}
                    {isCourse ? "Video Course" : "PDF Playbook"}
                  </span>

                  <span
                    className={`whitespace-nowrap rounded-lg px-3 py-1 text-xs font-bold text-white ${
                      isFree ? "bg-emerald-600" : "bg-[#FF5500]"
                    }`}
                  >
                    {isFree ? "FREE" : formatCurrency(price, currency)}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h2 className="font-display text-xl font-bold leading-snug text-[#0A0A0A] group-hover:text-[#FF5500]">
                    {product.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
                    {product.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#0A0A0A]/10 pt-4">
                  <p className="font-display text-lg font-bold text-[#0A0A0A]">
                    {isFree ? (
                      <span className="text-emerald-600">Free Download</span>
                    ) : (
                      formatCurrency(price, currency)
                    )}
                  </p>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0A0A0A] px-4 py-2 text-xs font-bold text-white transition-colors group-hover:bg-[#FF5500]">
                    {isFree
                      ? "Get Free PDF"
                      : isCourse
                        ? "View Course"
                        : "Buy Now"}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
