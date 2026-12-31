"use client";

import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import type { StoreProduct } from "@/lib/products";
import { ProductCheckoutBox } from "./ProductCheckoutBox";

export function ProductModalTriggerButton({
  product,
  label,
  className,
}: {
  product: StoreProduct;
  label: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ||
          "inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF5500] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#E64C00]"
        }
      >
        {label}
        <ArrowRight className="h-4 w-4 shrink-0" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close popup"
              className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A]/10 text-[#0A0A0A] transition-colors hover:bg-[#FF5500] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <ProductCheckoutBox product={product} />
          </div>
        </div>
      )}
    </>
  );
}

export function ProductStickyModalBar({
  product,
  sublabel,
  ctaText,
}: {
  product: StoreProduct;
  sublabel: string;
  ctaText: string;
}) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/15 bg-[#0A0A0A]/95 px-4 py-3 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-white">
            {product.title}
          </p>
          <p className="text-[11px] font-semibold text-[#FF8C52]">{sublabel}</p>
        </div>
        <ProductModalTriggerButton
          product={product}
          label={ctaText}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FF5500] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#E64C00]"
        />
      </div>
    </div>
  );
}
