import { NextResponse } from "next/server";
import { formatCurrency, type CurrencyCode } from "@/lib/config";
import {
  addLeadToDb,
  addOrderToDb,
  fetchLiveProductBySlug,
} from "@/lib/store-db";
import { upsertBrevoContact } from "@/lib/brevo";

interface OrderPayload {
  fullName: string;
  email: string;
  whatsapp: string;
  productSlug: string;
  currency: CurrencyCode;
  paymentMethod: "Paystack / Card" | "Bank Transfer" | "Free Access";
  transferRef?: string;
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://ajirenike.com";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as OrderPayload;
    const product = await fetchLiveProductBySlug(body.productSlug);

    if (
      !product ||
      !body.fullName?.trim() ||
      !body.email?.trim() ||
      !body.whatsapp?.trim()
    ) {
      return NextResponse.json(
        { error: "Please complete your name, email, and WhatsApp number." },
        { status: 400 }
      );
    }

    const isFreeProduct = product.priceNGN === 0 && product.priceUSD === 0;
    const isTransfer = !isFreeProduct && body.paymentMethod === "Bank Transfer";
    if (isTransfer && !body.transferRef?.trim()) {
      return NextResponse.json(
        {
          error:
            "Please enter your transfer reference or bank sender name so we can verify your payment fast.",
        },
        { status: 400 }
      );
    }

    const currency: CurrencyCode = body.currency === "USD" ? "USD" : "NGN";
    const amountNum = currency === "NGN" ? product.priceNGN : product.priceUSD;
    const amountFormatted = isFreeProduct
      ? "Free"
      : formatCurrency(amountNum, currency);
    const orderId = `${isFreeProduct ? "FREE" : "ORD"}-${Date.now().toString(36).toUpperCase()}`;

    if (!isFreeProduct) {
      addOrderToDb({
        id: orderId,
        buyerName: body.fullName.trim(),
        email: body.email.trim(),
        whatsapp: body.whatsapp.trim(),
        productSlug: product.slug,
        productTitle: product.title,
        productType: product.type,
        amount: amountFormatted,
        paymentMethod: isTransfer ? "Bank Transfer" : "Paystack / Card",
        transferRef: body.transferRef?.trim(),
        status: isTransfer ? "Pending Verification" : "Paid",
        createdAt: new Date().toISOString(),
      });
    }

    addLeadToDb({
      id: orderId,
      fullName: body.fullName.trim(),
      email: body.email.trim(),
      whatsapp: body.whatsapp.trim(),
      type: isFreeProduct ? "lead_magnet" : "paid_buyer",
      status: isFreeProduct ? "New" : isTransfer ? "New" : "Paid",
      source: isFreeProduct
        ? "Store (Free Resource)"
        : isTransfer
          ? "Store (Bank Transfer)"
          : "Store (Paystack)",
      serviceInterest: product.title,
      notes: isFreeProduct
        ? `Unlocked free resource: ${product.title}`
        : isTransfer
          ? `Bank Transfer Ref: ${body.transferRef?.trim()} (${amountFormatted})`
          : `Purchased ${product.title} (${amountFormatted})`,
      createdAt: new Date().toISOString(),
    });

    const accessLink =
      product.type === "video-course"
        ? `${SITE_URL}/learn/${product.slug}?unlocked=1`
        : product.downloadUrl.startsWith("http")
          ? product.downloadUrl
          : `${SITE_URL}${product.downloadUrl}`;

    // Automatic Live Paystack Checkout for any NGN online course/product purchase
    let livePaystackUrl: string | null = isFreeProduct
      ? null
      : product.paystackUrl || null;
    if (
      !isFreeProduct &&
      !isTransfer &&
      currency === "NGN" &&
      amountNum > 0 &&
      process.env.PAYSTACK_SECRET_KEY?.trim()
    ) {
      try {
        const psRes = await fetch(
          "https://api.paystack.co/transaction/initialize",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY.trim()}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: body.email.trim(),
              amount: amountNum * 100, // kobo
              currency: "NGN",
              reference: orderId,
              callback_url: `${accessLink}?paid=true&ref=${orderId}`,
              metadata: {
                buyerName: body.fullName.trim(),
                whatsapp: body.whatsapp.trim(),
                productSlug: product.slug,
                productTitle: product.title,
              },
            }),
          }
        );
        const psData = (await psRes.json()) as {
          status?: boolean;
          data?: { authorization_url?: string };
        };
        if (psData?.status && psData?.data?.authorization_url) {
          livePaystackUrl = psData.data.authorization_url;
        }
      } catch {
        // Fallback to manual paystackUrl if configured
      }
    }

    const apiKey = process.env.BREVO_API_KEY?.trim();
    const senderEmail =
      process.env.BREVO_SENDER_EMAIL?.trim() || "bajirenike@gmail.com";

    await Promise.allSettled([
      upsertBrevoContact({
        email: body.email,
        fullName: body.fullName,
        whatsapp: body.whatsapp,
        leadType: "lead_magnet",
        serviceInterest: product.title,
        source: isTransfer ? "store_bank_transfer" : "store_paystack",
      }),
      apiKey
        ? fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
              "api-key": apiKey,
              "content-type": "application/json",
              accept: "application/json",
            },
            body: JSON.stringify(
              isTransfer
                ? {
                    sender: { email: senderEmail, name: "Ajirenike" },
                    to: [{ email: senderEmail, name: "Ajirenike" }],
                    subject: `[VERIFY TRANSFER] ${product.title} — ${body.fullName.trim()} (${amountFormatted})`,
                    htmlContent: `
                      <div style="font-family: sans-serif; max-width: 560px; padding: 20px; color: #111;">
                        <h2 style="color: #FF5500; margin-top: 0;">New Bank Transfer Waiting Verification</h2>
                        <p><strong>Buyer:</strong> ${body.fullName.trim()}</p>
                        <p><strong>Product:</strong> ${product.title} (${amountFormatted})</p>
                        <p><strong>Transfer Ref / Sender:</strong> ${body.transferRef?.trim()}</p>
                        <p><strong>Email:</strong> ${body.email.trim()}</p>
                        <p><strong>WhatsApp:</strong> ${body.whatsapp.trim()}</p>
                        <p style="margin-top: 18px;">
                          <a href="${SITE_URL}/admin" style="display:inline-block;background:#FF5500;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:700;">
                            Open /admin to Approve &amp; Send Access →
                          </a>
                        </p>
                      </div>
                    `,
                  }
                : {
                    sender: { email: senderEmail, name: "Ajirenike" },
                    to: [
                      { email: body.email.trim(), name: body.fullName.trim() },
                    ],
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
                        <p>Take your time going through it, apply what you learn, and if you ever want me to help you build this directly for your brand 1-on-1, apply anytime at <a href="${SITE_URL}/book" style="color: #FF5500; font-weight: 700;">${SITE_URL}/book</a>.</p>
                        <p style="margin-top: 24px;">Rooting for you,<br/><strong>Ajirenike</strong></p>
                      </div>
                    `,
                  }
            ),
          })
        : Promise.resolve(),
    ]);

    return NextResponse.json({
      success: true,
      orderId,
      paymentMethod: body.paymentMethod,
      pendingVerification: isTransfer,
      accessLink,
      paystackUrl: livePaystackUrl,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not complete order. Please try again." },
      { status: 500 }
    );
  }
}
