const BREVO_BASE_URL = "https://api.brevo.com/v3";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://ajirenike.vercel.app";

const PDF_DOWNLOAD_URL = `${SITE_URL}/guides/How-to-Get-1000-Customers-Without-Dancing-on-TikTok.pdf`;
const BOOKING_URL = `${SITE_URL}/book`;

function getBrevoHeaders() {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) return null;
  return {
    "api-key": apiKey,
    "content-type": "application/json",
    accept: "application/json",
  };
}

let cachedSender: { email: string; name: string } | null = null;

async function resolveSender(): Promise<{ email: string; name: string } | null> {
  if (process.env.BREVO_SENDER_EMAIL?.trim()) {
    return {
      email: process.env.BREVO_SENDER_EMAIL.trim(),
      name: process.env.BREVO_SENDER_NAME?.trim() || "Ajirenike",
    };
  }
  if (cachedSender) return cachedSender;

  const headers = getBrevoHeaders();
  if (!headers) return null;

  try {
    const res = await fetch(`${BREVO_BASE_URL}/senders`, { headers });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      senders?: Array<{ email: string; name?: string; active?: boolean }>;
    };
    const activeSender =
      data.senders?.find((s) => s.active) || data.senders?.[0];
    if (activeSender?.email) {
      cachedSender = {
        email: activeSender.email,
        name: process.env.BREVO_SENDER_NAME?.trim() || "Ajirenike",
      };
      return cachedSender;
    }
  } catch {
    // Non-blocking
  }
  return null;
}

export interface BrevoContactInput {
  email: string;
  fullName: string;
  whatsapp?: string;
  businessName?: string;
  leadType: "lead_magnet" | "nurture_lead" | "qualified_application";
  serviceInterest?: string;
  monthlyBudget?: string;
  goal?: string;
  source?: string;
}

export async function upsertBrevoContact(
  input: BrevoContactInput
): Promise<boolean> {
  const headers = getBrevoHeaders();
  if (!headers) return false;

  const parts = input.fullName.trim().split(/\s+/);
  const firstName = parts[0] || input.fullName.trim();
  const lastName = parts.slice(1).join(" ");

  const listIdEnv = process.env.BREVO_LIST_ID;
  const listIds =
    listIdEnv && !Number.isNaN(Number(listIdEnv)) ? [Number(listIdEnv)] : undefined;

  const attributes: Record<string, string> = {
    FIRSTNAME: firstName,
  };
  if (lastName) attributes.LASTNAME = lastName;
  if (input.whatsapp) attributes.WHATSAPP = input.whatsapp;
  if (input.businessName) attributes.BUSINESS_NAME = input.businessName;
  if (input.leadType) attributes.LEAD_TYPE = input.leadType;
  if (input.serviceInterest) attributes.SERVICE_INTEREST = input.serviceInterest;
  if (input.monthlyBudget) attributes.MONTHLY_BUDGET = input.monthlyBudget;
  if (input.goal) attributes.GOAL = input.goal;
  if (input.source) attributes.SOURCE = input.source;

  try {
    const res = await fetch(`${BREVO_BASE_URL}/contacts`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        email: input.email.trim().toLowerCase(),
        attributes,
        ...(listIds ? { listIds } : {}),
        updateEnabled: true,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function sendBrevoPdfEmail(params: {
  email: string;
  fullName: string;
}): Promise<boolean> {
  const headers = getBrevoHeaders();
  const sender = await resolveSender();
  if (!headers || !sender) return false;

  const firstName = params.fullName.trim().split(/\s+/)[0] || "there";

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 580px; margin: 0 auto; color: #111111; line-height: 1.7; padding: 24px;">
      <p style="font-size: 18px; font-weight: 700; margin-bottom: 16px;">
        <span style="color: #FF5500;">●</span> ajirenike
      </p>
      <p>Hey ${firstName},</p>
      <p>Glad you grabbed this. Here is your copy of <strong>How to Get 1,000 Customers Monthly Without Dancing on TikTok</strong>.</p>
      <p style="margin: 26px 0;">
        <a href="${PDF_DOWNLOAD_URL}" style="display: inline-block; background-color: #FF5500; color: #ffffff; text-decoration: none; font-weight: 700; padding: 14px 26px; border-radius: 10px;">
          Download Your Free PDF Guide →
        </a>
      </p>
      <p>Take 15 quiet minutes to read through it. By the time you finish, you will clearly see why most brands struggle to turn attention into steady sales, and the exact system that fixes it.</p>
      <p>And if you read through it and think, <em>"This makes complete sense, I just want Ajirenike to help me build this for my brand,"</em> you can apply for a 1-on-1 90-Day Growth Strategy Session right here:</p>
      <p>
        <a href="${BOOKING_URL}" style="color: #FF5500; font-weight: 700;">Apply to Work With Me →</a>
      </p>
      <p style="margin-top: 28px;">Talk soon,<br/><strong>Ajirenike</strong></p>
    </div>
  `;

  try {
    const res = await fetch(`${BREVO_BASE_URL}/smtp/email`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        sender,
        to: [{ email: params.email.trim(), name: params.fullName.trim() }],
        subject:
          "Your copy: How to Get 1,000 Customers Monthly Without Dancing on TikTok",
        htmlContent,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function sendBrevoApplicationEmails(params: {
  email: string;
  fullName: string;
  whatsapp: string;
  businessName: string;
  qualified: boolean;
  serviceInterest: string;
  highestMonthlyRevenue: string;
  monthlyMarketingBudget: number;
  currency: string;
  readiness: string;
}): Promise<void> {
  const headers = getBrevoHeaders();
  const sender = await resolveSender();
  if (!headers || !sender) return;

  const firstName = params.fullName.trim().split(/\s+/)[0] || "there";

  // 1. Email the applicant
  const applicantSubject = params.qualified
    ? `Application received for ${params.businessName} (Next step)`
    : "Here is something helpful for your brand right now";

  const applicantHtml = params.qualified
    ? `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 580px; margin: 0 auto; color: #111111; line-height: 1.7; padding: 24px;">
        <p style="font-size: 18px; font-weight: 700; margin-bottom: 16px;">
          <span style="color: #FF5500;">●</span> ajirenike
        </p>
        <p>Hey ${firstName},</p>
        <p>Congratulations. Based on what you shared about <strong>${params.businessName}</strong>, I would love to sit down with you 1-on-1 and map out your 90-day growth system.</p>
        <p>If you have not locked in your calendar slot yet, you can complete your 90-Day Growth Strategy Session booking anytime right here:</p>
        <p style="margin: 24px 0;">
          <a href="${BOOKING_URL}" style="display: inline-block; background-color: #FF5500; color: #ffffff; text-decoration: none; font-weight: 700; padding: 14px 26px; border-radius: 10px;">
            Complete Your Strategy Session Booking →
          </a>
        </p>
        <p>Remember, even if we decide not to work together on a retainer after our call, you still walk away with your custom 90-Day Growth Map PDF and Do-It-Yourself Execution Guide.</p>
        <p style="margin-top: 28px;">Looking forward to talking,<br/><strong>Ajirenike</strong></p>
      </div>
    `
    : `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 580px; margin: 0 auto; color: #111111; line-height: 1.7; padding: 24px;">
        <p style="font-size: 18px; font-weight: 700; margin-bottom: 16px;">
          <span style="color: #FF5500;">●</span> ajirenike
        </p>
        <p>Hey ${firstName},</p>
        <p>Thank you for sharing your story about <strong>${params.businessName}</strong>. Right now, the smartest move to help you start building steady momentum is my free playbook:</p>
        <p style="margin: 24px 0;">
          <a href="${PDF_DOWNLOAD_URL}" style="display: inline-block; background-color: #FF5500; color: #ffffff; text-decoration: none; font-weight: 700; padding: 14px 26px; border-radius: 10px;">
            Download: How to Get 1,000 Customers Monthly →
          </a>
        </p>
        <p>I will also send you practical weekly stories and marketing breakdowns to help you grow. Whenever you are ready for 1-on-1 work, you can always come back and apply.</p>
        <p style="margin-top: 28px;">Rooting for you,<br/><strong>Ajirenike</strong></p>
      </div>
    `;

  // 2. Notify Ajirenike immediately about the new lead
  const ownerHtml = `
    <div style="font-family: sans-serif; max-width: 580px; padding: 20px; color: #111;">
      <h2 style="color: #FF5500; margin-top: 0;">New Website Application (${params.qualified ? "QUALIFIED" : "NURTURE"})</h2>
      <p><strong>Name:</strong> ${params.fullName}</p>
      <p><strong>Business:</strong> ${params.businessName}</p>
      <p><strong>Email:</strong> ${params.email}</p>
      <p><strong>WhatsApp:</strong> ${params.whatsapp}</p>
      <p><strong>Service:</strong> ${params.serviceInterest}</p>
      <p><strong>Highest Revenue:</strong> ${params.highestMonthlyRevenue}</p>
      <p><strong>Monthly Budget:</strong> ${params.currency} ${params.monthlyMarketingBudget.toLocaleString()}</p>
      <p><strong>Readiness:</strong> ${params.readiness}</p>
    </div>
  `;

  await Promise.allSettled([
    fetch(`${BREVO_BASE_URL}/smtp/email`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        sender,
        to: [{ email: params.email.trim(), name: params.fullName.trim() }],
        subject: applicantSubject,
        htmlContent: applicantHtml,
      }),
    }),
    fetch(`${BREVO_BASE_URL}/smtp/email`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        sender,
        to: [{ email: sender.email, name: "Ajirenike" }],
        subject: `[${params.qualified ? "QUALIFIED LEAD" : "NEW LEAD"}] ${params.businessName} — ${params.fullName}`,
        htmlContent: ownerHtml,
      }),
    }),
  ]);
}
