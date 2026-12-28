import { NextResponse } from "next/server";

interface LeadMagnetPayload {
  fullName: string;
  email: string;
  whatsapp: string;
  source?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as LeadMagnetPayload;

    if (!body.fullName?.trim() || !body.email?.trim() || !body.whatsapp?.trim()) {
      return NextResponse.json(
        { error: "Please enter your full name, email, and WhatsApp number." },
        { status: 400 }
      );
    }

    const leadId = `GUIDE-${Date.now().toString(36).toUpperCase()}`;

    // Optional CRM / Email automation webhook (Mailchimp, ConvertKit, Zapier, Make, etc.)
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "lead_magnet_1000_customers",
            leadId,
            submittedAt: new Date().toISOString(),
            ...body,
          }),
        });
      } catch {
        // Non-blocking
      }
    }

    return NextResponse.json({
      leadId,
      success: true,
      guideTitle: "How to Get 1,000 Customers Monthly Without Dancing on TikTok",
      message:
        "Glad you did this. Your copy is on its way to your email right now.",
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
