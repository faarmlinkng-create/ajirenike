import { NextResponse } from "next/server";
import { fetchAllLeads, saveCampaignToDb } from "@/lib/store-db";
import { renderBrandedEmailHtml } from "@/lib/email-sequences";

const ADMIN_PASS = process.env.ADMIN_PASSWORD || "ajirenike2026";

export async function POST(req: Request) {
  const token = req.headers.get("x-admin-pass");
  if (token !== ADMIN_PASS) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiKey = process.env.BREVO_API_KEY?.trim();
  const senderEmail =
    process.env.BREVO_SENDER_EMAIL?.trim() || "bajirenike@gmail.com";

  if (!apiKey) {
    return NextResponse.json(
      { error: "Brevo API key is not configured on the server." },
      { status: 500 }
    );
  }

  const body = (await req.json()) as {
    subject: string;
    bodyText: string;
    ctaLabel?: string;
    ctaUrl?: string;
    audience:
      | "all"
      | "lead_magnet"
      | "qualified_application"
      | "nurture_lead"
      | "test_self";
  };

  if (!body.subject?.trim() || !body.bodyText?.trim()) {
    return NextResponse.json(
      { error: "Subject and email message are required." },
      { status: 400 }
    );
  }

  let recipients: Array<{ email: string; firstName: string }> = [];

  if (body.audience === "test_self") {
    recipients = [{ email: senderEmail, firstName: "Ajirenike" }];
  } else {
    const leads = await fetchAllLeads();
    const filtered =
      body.audience === "all"
        ? leads
        : leads.filter((l) => l.type === body.audience);

    const seen = new Set<string>();
    for (const lead of filtered) {
      const email = lead.email?.trim().toLowerCase();
      if (!email || seen.has(email)) continue;
      seen.add(email);
      recipients.push({
        email,
        firstName: lead.fullName.trim().split(/\s+/)[0] || "there",
      });
    }
  }

  if (recipients.length === 0) {
    return NextResponse.json(
      {
        error:
          "No contacts found in this audience yet. Try 'Send Test Email to Myself' first!",
      },
      { status: 400 }
    );
  }

  let sentCount = 0;
  let failedCount = 0;

  // Send cleanly via Brevo SMTP API
  for (const person of recipients) {
    const htmlContent = renderBrandedEmailHtml({
      firstName: person.firstName,
      bodyText: body.bodyText,
      ctaLabel: body.ctaLabel?.trim() || undefined,
      ctaUrl: body.ctaUrl?.trim() || undefined,
    });

    try {
      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": apiKey,
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({
          sender: { email: senderEmail, name: "Ajirenike" },
          to: [{ email: person.email, name: person.firstName }],
          subject: body.subject.trim(),
          htmlContent,
        }),
      });
      if (res.ok) sentCount += 1;
      else failedCount += 1;
    } catch {
      failedCount += 1;
    }
  }

  if (sentCount > 0 && body.audience !== "test_self") {
    await saveCampaignToDb({
      id: `cmp_${Date.now()}`,
      subject: body.subject.trim(),
      audience: body.audience,
      recipientCount: sentCount,
      sentAt: new Date().toISOString(),
    });
  }

  return NextResponse.json({
    ok: sentCount > 0,
    sentCount,
    failedCount,
  });
}
