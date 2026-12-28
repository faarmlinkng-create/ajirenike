"use client";

interface ProofMetric {
  value: string;
  label: string;
}

const PROOF_METRICS: ProofMetric[] = [
  { value: "₦2B+", label: "Client Revenue Driven" },
  { value: "100,000+", label: "Customers Acquired" },
  { value: "50+", label: "Brands Built & Scaled" },
  { value: "₦500M+", label: "Single Brand Revenue (LeadDyamond)" },
  { value: "₦75M", label: "Single Property Sold (Adeyemi Homes)" },
  { value: "100,000+", label: "Organic Media Views (Theecittii)" },
  { value: "Top Industries", label: "Real Estate · Skincare · Consumer · Tech" },
  { value: "24/7 AI Sales", label: "WhatsApp & Web Conversion Systems" },
];

export function ProofStatsScroller() {
  const items = [...PROOF_METRICS, ...PROOF_METRICS];

  return (
    <section
      aria-label="Track record and key numbers"
      className="relative overflow-hidden border-y border-white/10 bg-[#0A0A0A] py-4 text-white sm:py-5"
    >
      {/* Subtle Edge Fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0A0A0A] to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0A0A0A] to-transparent sm:w-20"
      />

      <div className="animate-proof-marquee flex items-center">
        {items.map((item, idx) => (
          <div
            key={`${item.value}-${idx}`}
            className="flex shrink-0 items-center gap-3 px-6 sm:px-8"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF5500]" />
            <span className="font-display whitespace-nowrap text-base font-bold tracking-tight text-white sm:text-lg">
              {item.value}
            </span>
            <span className="whitespace-nowrap text-xs font-medium text-white/65 sm:text-sm">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
