"use client";

import { motion } from "framer-motion";

const BRANDS = [
  { name: "LeadDyamond", tag: "₦500M+ Revenue" },
  { name: "Locari", tag: "Real Estate Platform" },
  { name: "Cecile Etoile", tag: "Skincare" },
  { name: "Adeyemi Homes", tag: "₦75M Property Sold" },
  { name: "NairaTree", tag: "Commerce" },
  { name: "Soya Plus", tag: "Consumer Brand" },
  { name: "Theecittii", tag: "100k+ Organic Views" },
];

export function BrandLogoStrip() {
  const repeated = [...BRANDS, ...BRANDS];

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#0D0D0D] py-8 text-white sm:py-10">
      <div className="mx-auto mb-5 max-w-7xl px-6 sm:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">
          Brands We Have Built &amp; Grown
        </p>
      </div>

      {/* Smooth Infinite Marquee */}
      <div className="relative flex overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0D0D0D] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0D0D0D] to-transparent" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 items-center gap-5 pr-5"
        >
          {repeated.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500]" />
              <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
                {brand.name}
              </span>
              <span className="text-[11px] text-white/45">{brand.tag}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
