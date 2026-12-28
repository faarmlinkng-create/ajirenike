import { CheckCircle2, TrendingUp, MessageSquare, Building2 } from "lucide-react";

const RECEIPTS = [
  {
    icon: TrendingUp,
    brand: "LeadDyamond",
    category: "Consumer Brand · Growth System",
    headline: "₦500M+ Revenue & 30,000+ Customers",
    snapshotTitle: "Campaign & Conversion Snapshot",
    rows: [
      { label: "Total Revenue Driven", value: "₦500,000,000+" },
      { label: "Verified Paying Buyers", value: "30,000+" },
      { label: "Core System", value: "Offer + Ads + Retention" },
    ],
  },
  {
    icon: MessageSquare,
    brand: "Cecile Etoile (Sarah AI)",
    category: "Skincare · AI WhatsApp Sales",
    headline: "24/7 Automated WhatsApp Closings",
    snapshotTitle: "Live AI Sales Log",
    rows: [
      { label: "Avg. Reply Speed", value: "Under 4 Seconds" },
      { label: "After-Hours Orders", value: "Automated (11 PM to 6 AM)" },
      { label: "Follow-Up Loop", value: "Auto-Nurtured Unpaid Carts" },
    ],
  },
  {
    icon: Building2,
    brand: "Adeyemi Homes & Properties",
    category: "Real Estate · Story-Led Campaign",
    headline: "₦75M Single Property Closed",
    snapshotTitle: "High-Ticket Pipeline Result",
    rows: [
      { label: "Closed Transaction", value: "₦75,000,000" },
      { label: "Lead Quality", value: "Pre-Qualified Serious Buyers" },
      { label: "Strategy", value: "Trust Narrative + Direct Funnel" },
    ],
  },
];

export function ProofReceiptsSection() {
  return (
    <section className="bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            VERIFIED TRACK RECORD
          </p>
          <h2 className="font-display mt-2.5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
            What the numbers look like when the system clicks.
          </h2>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {RECEIPTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.brand}
                className="flex flex-col justify-between rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF5500]/10 text-[#FF5500]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#0A0A0A]/5 px-2.5 py-1 text-[11px] font-semibold text-[#333333]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#FF5500]" />
                      Verified Result
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#666666]">
                    {item.category}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-[#0A0A0A]">
                    {item.brand}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#FF5500]">
                    {item.headline}
                  </p>
                </div>

                {/* Clean Structured Receipt Box */}
                <div className="mt-5 rounded-xl border border-[#0A0A0A]/10 bg-[#F8F7F4] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#777777]">
                    {item.snapshotTitle}
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {item.rows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-3 border-b border-[#0A0A0A]/8 pb-2 text-xs last:border-b-0 last:pb-0"
                      >
                        <span className="text-[#555555]">{row.label}</span>
                        <span className="text-right font-bold text-[#0A0A0A]">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
