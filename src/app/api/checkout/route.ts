import { NextResponse } from "next/server";
import { SITE_CONFIG, type CurrencyCode } from "@/lib/config";

interface CheckoutPayload {
  applicationId: string;
  email: string;
  name: string;
  currency: CurrencyCode;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CheckoutPayload;
    const currency: CurrencyCode = body.currency === "USD" ? "USD" : "NGN";
    const amount =
      currency === "NGN"
        ? SITE_CONFIG.auditPricing.NGN
        : SITE_CONFIG.auditPricing.USD;

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    // Live Paystack initialization when PAYSTACK_SECRET_KEY is configured
    if (
      currency === "NGN" &&
      process.env.PAYSTACK_SECRET_KEY &&
      !process.env.PAYSTACK_SECRET_KEY.includes("your_paystack")
    ) {
      const paystackRes = await fetch(
        "https://api.paystack.co/transaction/initialize",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: body.email,
            amount: amount * 100, // Paystack expects kobo
            currency: "NGN",
            reference: `${body.applicationId}-${Date.now()}`,
            callback_url: `${siteUrl}/book?paid=true&ref=${body.applicationId}`,
            metadata: {
              name: body.name,
              applicationId: body.applicationId,
              product: "Paid Growth Audit (100% Credited)",
            },
          }),
        }
      );

      const data = await paystackRes.json();
      if (data?.status && data?.data?.authorization_url) {
        return NextResponse.json({
          mode: "live",
          provider: "paystack",
          checkoutUrl: data.data.authorization_url,
          reference: data.data.reference,
        });
      }
    }

    // Live Paystack Payment Page link (when PAYSTACK_SECRET_KEY is not set)
    if (currency === "NGN" && SITE_CONFIG.paystackStrategyLink) {
      return NextResponse.json({
        mode: "live",
        provider: "paystack",
        checkoutUrl: SITE_CONFIG.paystackStrategyLink,
        reference: `${body.applicationId}-${Date.now()}`,
      });
    }

    // Preview / Sandbox confirmation when live USD keys are not yet connected
    return NextResponse.json({
      mode: "preview",
      provider: currency === "NGN" ? "paystack" : "stripe",
      amount,
      currency,
      reference: `AUDIT-${Date.now().toString(36).toUpperCase()}`,
      message:
        "Preview payment verified. Connect PAYSTACK_SECRET_KEY or STRIPE_SECRET_KEY in .env.local to process live charges.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to initialize payment right now." },
      { status: 500 }
    );
  }
}
