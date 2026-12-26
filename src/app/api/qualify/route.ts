import { NextResponse } from "next/server";
import { SITE_CONFIG, type CurrencyCode } from "@/lib/config";

interface QualificationPayload {
  name: string;
  email: string;
  whatsapp: string;
  businessName: string;
  website?: string;
  currency: CurrencyCode;
  monthlyRevenue: string;
  monthlyMarketingBudget: number;
  serviceInterest: string;
  marketingHistory: string;
  biggestBottleneck: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as QualificationPayload;

    if (!body.name || !body.email || !body.businessName) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and business name." },
        { status: 400 }
      );
    }

    const minBudget =
      body.currency === "NGN"
        ? SITE_CONFIG.qualification.minMonthlyMarketingBudgetNGN
        : SITE_CONFIG.qualification.minMonthlyMarketingBudgetUSD;

    const qualified = Number(body.monthlyMarketingBudget) >= minBudget;

    const applicationId = `APP-${Date.now().toString(36).toUpperCase()}`;

    // Optional CRM / Webhook forwarding when configured in .env
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            applicationId,
            qualified,
            submittedAt: new Date().toISOString(),
            ...body,
          }),
        });
      } catch {
        // Non-blocking webhook error
      }
    }

    return NextResponse.json({
      applicationId,
      qualified,
      currency: body.currency,
      auditAmount:
        body.currency === "NGN"
          ? SITE_CONFIG.auditPricing.NGN
          : SITE_CONFIG.auditPricing.USD,
      message: qualified
        ? "You qualify for a 60-minute Paid Growth Audit with Ajirenike."
        : "Thanks for sharing your story. Right now a full system retainer may be heavier than you need, so start with Ajirenike's free breakdowns until your marketing budget reaches ₦500k+ per month.",
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while reviewing your application." },
      { status: 500 }
    );
  }
}
