import { NextResponse } from "next/server";
import { sendBrevoPdfEmail, upsertBrevoContact } from "@/lib/brevo";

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

    // Save contact to Brevo CRM & send the PDF email automatically
    await Promise.allSettled([
      upsertBrevoContact({
        email: body.email,
        fullName: body.fullName,
        whatsapp: body.whatsapp,
        leadType: "lead_magnet",
        source: body.source || "website_popup",
      }),
      sendBrevoPdfEmail({
        email: body.email,
        fullName: body.fullName,
      }),
    ]);

    // Optional extra CRM / Automation webhook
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
