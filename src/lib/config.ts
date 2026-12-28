export type CurrencyCode = "NGN" | "USD";

export const SITE_CONFIG = {
  brandName: "Ajirenike",
  handle: "@bajirenike",
  email: "hello@bajirenike.com",
  location: "Global",
  // Paid Strategy Session pricing (₦50,000 / $35 USD)
  auditPricing: {
    NGN: Number(process.env.NEXT_PUBLIC_AUDIT_PRICE_NGN || 50000),
    USD: Number(process.env.NEXT_PUBLIC_AUDIT_PRICE_USD || 35),
    creditWindowDays: 14,
  },
  // Minimum monthly marketing budget to auto-qualify
  qualification: {
    minMonthlyMarketingBudgetNGN: 500000,
    minMonthlyMarketingBudgetUSD: 350,
  },
  calComLink:
    process.env.NEXT_PUBLIC_CALCOM_LINK ||
    "https://cal.com/bajirenike/growth-audit",
  socials: {
    instagram: "https://instagram.com/bajirenike",
    linkedin: "https://linkedin.com/in/bajirenike",
    youtube: "https://youtube.com/@bajirenike",
  },
} as const;

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  if (currency === "NGN") {
    return `₦${amount.toLocaleString("en-NG")}`;
  }
  return `$${amount.toLocaleString("en-US")}`;
}

export const SERVICE_SLUGS = [
  "growth-system",
  "campaigns",
  "creatives",
  "whatsapp-ai",
  "web-and-apps",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];
