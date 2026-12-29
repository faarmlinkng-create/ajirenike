export type CurrencyCode = "NGN" | "USD";

export const SITE_CONFIG = {
  brandName: "Ajirenike",
  handle: "@Ajirenikebabatope",
  email: "bajirenike@gmail.com",
  location: "Lagos & Global",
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
  paystackStrategyLink:
    process.env.NEXT_PUBLIC_PAYSTACK_STRATEGY_LINK ||
    "https://paystack.shop/pay/o25lv2kzuv",
  socials: {
    instagram: "https://instagram.com/Ajirenikebabatope",
  },
  bankTransfer: {
    bankName: "Kuda",
    accountName: "Ajirenike Babatope",
    accountNumber: "1101763933",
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
  "ad-setup",
  "campaigns",
  "creatives",
  "whatsapp-ai",
  "web-and-apps",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];
