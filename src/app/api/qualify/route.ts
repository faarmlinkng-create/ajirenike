import { NextResponse } from "next/server";
import { SITE_CONFIG, type CurrencyCode } from "@/lib/config";
import {
  sendBrevoApplicationEmails,
  upsertBrevoContact,
} from "@/lib/brevo";
import { addLeadToDb } from "@/lib/store-db";

interface QualificationPayload {
  name: string;
  email: string;
  whatsapp: string;
  businessName: string;
  website?: string;
  discoverySource: string;
  conversionChannel: string;
  currency: CurrencyCode;
  highestMonthlyRevenue: string;
  monthlyMarketingBudget: number;
  willingnessToInvest: string;
  admiredBrand?: string;
  monthlyCustomerGoal?: string;
  readiness: "now" | "30days" | "enquiring";
  serviceInterest: string;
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

    const qualified =
      Number(body.monthlyMarketingBudget) >= minBudget &&
      body.readiness !== "enquiring";

    const applicationId = `APP-${Date.now().toString(36).toUpperCase()}`;

    addLeadToDb({
      id: applicationId,
      fullName: body.name,
      email: body.email,
      whatsapp: body.whatsapp,
      businessName: body.businessName,
      type: qualified ? "qualified_application" : "nurture_lead",
      status: qualified ? "Qualified" : "New",
      source: body.discoverySource || "Website Application",
      budget: `${body.currency} ${Number(body.monthlyMarketingBudget).toLocaleString()} / mo`,
      serviceInterest: body.serviceInterest,
      notes: body.monthlyCustomerGoal ? `Goal: ${body.monthlyCustomerGoal}` : undefined,
      createdAt: new Date().toISOString(),
    });

    // Save to Brevo CRM & send applicant + owner notification emails
    await Promise.allSettled([
      upsertBrevoContact({
        email: body.email,
        fullName: body.name,
        whatsapp: body.whatsapp,
        businessName: body.businessName,
        leadType: qualified ? "qualified_application" : "nurture_lead",
        serviceInterest: body.serviceInterest,
        monthlyBudget: `${body.currency} ${Number(body.monthlyMarketingBudget).toLocaleString()}`,
        goal: body.monthlyCustomerGoal || "",
        source: body.discoverySource || "website_application",
      }),
      sendBrevoApplicationEmails({
        email: body.email,
        fullName: body.name,
        whatsapp: body.whatsapp,
        businessName: body.businessName,
        qualified,
        serviceInterest: body.serviceInterest,
        highestMonthlyRevenue: body.highestMonthlyRevenue,
        monthlyMarketingBudget: Number(body.monthlyMarketingBudget),
        currency: body.currency,
        readiness: body.readiness,
      }),
    ]);

    // Optional CRM / Weekly Email Automation Webhook (tags brand problem & qualification status)
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: qualified ? "qualified_application" : "nurture_lead",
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
        ? "Congratulations! I would love to help you build a brand people genuinely love."
        : "I have something interesting for you right now. Grab my free guide on getting 1,000 customers monthly without dancing on TikTok.",
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while reviewing your application." },
      { status: 500 }
    );
  }
}
