import { NextResponse } from "next/server";
import { formatCurrency, type CurrencyCode } from "@/lib/config";
import { getProductBySlug } from "@/lib/products";
import { addLeadToDb, addOrderToDb } from "@/lib/store-db";
import { upsertBrevoContact } from "@/lib/brevo";

interface OrderPayload {
  fullName: string;
  email: string;
  whatsapp: string;
  productSlug: string;
  currency: CurrencyCode;
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://ajirenike.netlify.app";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as OrderPayload;
    const product = getProductBySlug(body.productSlug);

    if (!product || !body.fullName?.trim() || !body.email?.trim() || !body.whatsapp?.trim()) {
      return NextResponse.json(
        { error: "Please complete your name, email, and WhatsApp number." },
        { status: 400 }
      );
    }

    const currency: CurrencyCode = body.currency === "USD" ? "USD" : "NGN";
    const amountNum = currency === "NGN" ? product.priceNGN : product.priceUSD;
    const amountFormatted = formatCurrency(amountNum, currency);
    const orderId = `ORD-${Date.now().toString(36).toUpperCase()}`;

    // Log order & buyer into Admin DB
    addOrderToDb({
      id: orderId,
      buyerName: body.fullName.trim(),
      email: body.email.trim(),
      whatsapp: body.whatsapp.trim(),
      productSlug: product.slug,
      productTitle: product.title,
      productType: product.type,
      amount: amountFormatted,
      status: "Paid",
      createdAt: new Date().toISOString(),
    });

    addLeadToDb({
      id: orderId,
      fullName: body.fullName.trim(),
      email: body.email.trim(),
      whatsapp: body.whatsapp.trim(),
      type: "paid_buyer",
      status: "Paid",
      source: "Website Store",
      serviceInterest: product.title,
      notes: `Purchased ${product.title} (${amountFormatted})`,
      createdAt: new Date().toISOString(),
    });

    // Sync to Brevo CRM & send access email
    const accessLink =
      product.type === "video-course"
        ? `${SITE_URL}/learn/${product.slug}`
        : `${SITE_URL}${product.downloadUrl}`;

    const apiKey = process.env.BREVO_API_KEY?.trim();
    const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim() || "bajirenike@gmail.com";

    await Promise.allSettled([
      upsertBrevoContact({
        email: body.email,
        fullName: body.fullName,
        whatsapp: body.whatsapp,
        leadType: "lead_magnet",
        serviceInterest: product.title,
        source: "store_checkout",
      }),
      apiKey
        ? fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
              "api-key": apiKey,
              "content-type": "application/json",
              accept: "application/json",
            },
            body: JSON.stringify({
              sender: { email: senderEmail, name: "Ajirenike" },
              to: [{ email: body.email.trim(), name: body.fullName.trim() }],
              subject: `Your access is ready: ${product.title}`,
              htmlContent: `
                <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 580px; margin: 0 auto; color: #111; line-height: 1.7; padding: 24px;">
                  <p style="font-size: 18px; font-weight: 700;"><span style="color: #FF5500;">●</span> ajirenike</p>
                  <p>Hey ${body.fullName.trim().split(/\s+/)[0]},</p>
                  <p>Thank you for getting <strong>${product.title}</strong>. Your access is ready right now:</p>
                  <p style="margin: 24px 0;">
                    <a href="${accessLink}" style="display: inline-block; background-color: #FF5500; color: #fff; text-decoration: none; font-weight: 700; padding: 14px 26px; border-radius: 10px;">
                      ${product.type === "video-course" ? "Open Online Course & Quizzes →" : "Download Your PDF Playbook →"}
                    </a>
                  </p>
                  <p>Take your time going through it, apply what you learn, and if you ever want me to help you build this directly for your brand 1-on-1, you can always apply at <a href="${SITE_URL}/book" style="color: #FF5500; font-weight: 700;">${SITE_URL}/book</a>.</p>
                  <p style="margin-top: 24px;">Rooting for you,<br/><strong>Ajirenike</strong></p>
                </div>
              `,
            }),
          })
        : Promise.resolve(),
    ]);

    return NextResponse.json({
      success: true,
      orderId,
      accessLink,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not complete order. Please try again." },
      { status: 500 }
    );
  }
}
