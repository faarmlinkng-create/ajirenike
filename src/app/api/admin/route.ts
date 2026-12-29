import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/store-db";
import type { ProductType, StoreProduct } from "@/lib/products";

const ADMIN_PASS = process.env.ADMIN_PASSWORD || "ajirenike2026";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://ajirenike.netlify.app";

function isAuthorized(req: Request): boolean {
  const token = req.headers.get("x-admin-pass");
  return token === ADMIN_PASS;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getAdminDb();

  const sourceCounts: Record<string, number> = {};
  const pageCounts: Record<string, number> = {};
  let mobileCount = 0;

  db.traffic.forEach((ev) => {
    sourceCounts[ev.source] = (sourceCounts[ev.source] || 0) + 1;
    pageCounts[ev.path] = (pageCounts[ev.path] || 0) + 1;
    if (ev.device === "Mobile") mobileCount += 1;
  });

  const topSources = Object.entries(sourceCounts)
    .map(([source, count]) => ({ source, count }))
    .sort((a, b) => b.count - a.count);

  const topPages = Object.entries(pageCounts)
    .map(([path, count]) => ({ path, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return NextResponse.json({
    leads: db.leads,
    bookings: db.bookings,
    orders: db.orders,
    products: db.products,
    analytics: {
      totalVisits: db.traffic.length,
      mobilePercent:
        db.traffic.length > 0
          ? Math.round((mobileCount / db.traffic.length) * 100)
          : 0,
      topSources,
      topPages,
    },
    databaseMode: process.env.SUPABASE_URL
      ? "Supabase Connected"
      : "Live Preview Mode (Ready for Supabase)",
  });
}

// Create a brand-new Video Course or PDF Playbook from /admin
export async function POST(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json()) as {
    title: string;
    subtitle: string;
    type: ProductType;
    priceNGN: number;
    priceUSD: number;
    paystackUrl?: string;
    downloadUrl?: string;
    videoUrl?: string;
  };

  if (!body.title?.trim()) {
    return NextResponse.json({ error: "Course/Product title is required." }, { status: 400 });
  }

  const slug = body.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const db = getAdminDb();
  const isCourse = body.type === "video-course";
  const downloadUrl =
    body.downloadUrl?.trim() || "/guides/How-to-Build-a-Brand-People-Love.pdf";

  const newProduct: StoreProduct = {
    slug: db.products.some((p) => p.slug === slug)
      ? `${slug}-${Date.now().toString(36).slice(-3)}`
      : slug,
    type: body.type,
    badge: isCourse
      ? "VIDEO COURSE · ONLINE + DOWNLOADABLE"
      : "PDF PLAYBOOK · INSTANT DOWNLOAD",
    title: body.title.trim(),
    subtitle:
      body.subtitle?.trim() ||
      "Practical training built by Ajirenike to help your brand sell consistently.",
    description:
      body.subtitle?.trim() ||
      "Step-by-step training designed for founders ready to grow with clarity.",
    image: isCourse ? "/images/service-growth.jpg" : "/images/service-campaigns.jpg",
    priceNGN: Number(body.priceNGN) || 25000,
    priceUSD: Number(body.priceUSD) || 20,
    paystackUrl: body.paystackUrl?.trim() || undefined,
    downloadUrl,
    highlights: isCourse
      ? [
          "Watch online at your own pace or download offline",
          "Interactive knowledge check quiz to test your mastery",
          "Lifetime access + downloadable workbook",
        ]
      : [
          "Instant PDF download (phone & laptop friendly)",
          "Automatically delivered to your email",
          "Step-by-step templates you can apply today",
        ],
    whoItIsFor: [
      "Founders and business owners who want predictable, repeatable sales",
      "Brands ready to apply real buyer psychology without guesswork",
    ],
    ...(isCourse
      ? {
          modules: [
            {
              id: `${slug}-m1`,
              number: "01",
              title: "Core Foundation & Implementation",
              duration: "15 mins",
              summary:
                body.subtitle?.trim() ||
                "Watch this lesson online or download it for offline study, then test yourself below.",
              keyTakeaways: [
                "Focus on buyer psychology before increasing spend.",
                "Apply one concrete action from this lesson today.",
              ],
              videoUrl: body.videoUrl?.trim() || undefined,
              downloadUrl,
              quiz: [
                {
                  id: `${slug}-q1`,
                  question:
                    "What is the first step before scaling your marketing spend?",
                  options: [
                    "Clarifying your offer and buyer psychology",
                    "Randomly boosting posts without tracking",
                  ],
                  correctIndex: 0,
                  explanation:
                    "A clear offer and real buyer psychology ensure every naira spent produces measurable sales.",
                },
              ],
            },
          ],
        }
      : {
          chapters: [
            {
              number: "01",
              title: "Core Strategy & Step-by-Step Playbook",
              detail: "Actionable framework ready to apply immediately.",
            },
          ],
        }),
  };

  db.products.unshift(newProduct);
  return NextResponse.json({ ok: true, product: newProduct });
}

export async function PATCH(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json()) as {
    entity: "lead" | "booking" | "order" | "product";
    id: string;
    status?: string;
    notes?: string;
    priceNGN?: number;
    priceUSD?: number;
    paystackUrl?: string;
    downloadUrl?: string;
    title?: string;
  };

  const db = getAdminDb();

  if (body.entity === "lead") {
    const target = db.leads.find((l) => l.id === body.id);
    if (!target) return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    if (body.status) target.status = body.status as typeof target.status;
    if (body.notes !== undefined) target.notes = body.notes;
    return NextResponse.json({ ok: true, lead: target });
  }

  if (body.entity === "booking") {
    const target = db.bookings.find((b) => b.id === body.id);
    if (!target) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    if (body.status) target.status = body.status as typeof target.status;
    if (body.notes !== undefined) target.notes = body.notes;
    return NextResponse.json({ ok: true, booking: target });
  }

  if (body.entity === "order") {
    const target = db.orders.find((o) => o.id === body.id);
    if (!target) return NextResponse.json({ error: "Order not found" }, { status: 404 });
    target.status = (body.status as typeof target.status) || "Paid";

    // When approving a Bank Transfer, automatically email the buyer their access link via Brevo!
    if (target.status === "Paid") {
      const apiKey = process.env.BREVO_API_KEY?.trim();
      const senderEmail =
        process.env.BREVO_SENDER_EMAIL?.trim() || "bajirenike@gmail.com";
      const product = db.products.find((p) => p.slug === target.productSlug);
      const accessLink =
        target.productType === "video-course"
          ? `${SITE_URL}/learn/${target.productSlug}`
          : `${SITE_URL}${product?.downloadUrl || "/guides/How-to-Build-a-Brand-People-Love.pdf"}`;

      if (apiKey) {
        await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: {
            "api-key": apiKey,
            "content-type": "application/json",
            accept: "application/json",
          },
          body: JSON.stringify({
            sender: { email: senderEmail, name: "Ajirenike" },
            to: [{ email: target.email, name: target.buyerName }],
            subject: `Payment verified! Your access to ${target.productTitle}`,
            htmlContent: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 580px; margin: 0 auto; color: #111; line-height: 1.7; padding: 24px;">
                <p style="font-size: 18px; font-weight: 700;"><span style="color: #FF5500;">●</span> ajirenike</p>
                <p>Hey ${target.buyerName.split(/\s+/)[0]},</p>
                <p>Your bank transfer has been confirmed! Your full access to <strong>${target.productTitle}</strong> is now live:</p>
                <p style="margin: 24px 0;">
                  <a href="${accessLink}" style="display: inline-block; background-color: #FF5500; color: #fff; text-decoration: none; font-weight: 700; padding: 14px 26px; border-radius: 10px;">
                    ${target.productType === "video-course" ? "Open Online Course & Quizzes →" : "Download Your PDF Playbook →"}
                  </a>
                </p>
                <p>Enjoy learning, and whenever you want me to help build this system directly for your brand 1-on-1, apply anytime at <a href="${SITE_URL}/book" style="color: #FF5500; font-weight: 700;">${SITE_URL}/book</a>.</p>
                <p style="margin-top: 24px;">Rooting for you,<br/><strong>Ajirenike</strong></p>
              </div>
            `,
          }),
        }).catch(() => {});
      }
    }

    return NextResponse.json({ ok: true, order: target });
  }

  if (body.entity === "product") {
    const target = db.products.find((p) => p.slug === body.id);
    if (!target) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    if (body.title !== undefined) target.title = body.title;
    if (body.priceNGN !== undefined) target.priceNGN = Number(body.priceNGN);
    if (body.priceUSD !== undefined) target.priceUSD = Number(body.priceUSD);
    if (body.paystackUrl !== undefined) target.paystackUrl = body.paystackUrl || undefined;
    if (body.downloadUrl !== undefined) target.downloadUrl = body.downloadUrl;
    return NextResponse.json({ ok: true, product: target });
  }

  return NextResponse.json({ error: "Invalid entity" }, { status: 400 });
}

export async function DELETE(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const entity = searchParams.get("entity");
  const id = searchParams.get("id");

  const db = getAdminDb();

  if (entity === "lead" && id) {
    db.leads = db.leads.filter((l) => l.id !== id);
    return NextResponse.json({ ok: true });
  }

  if (entity === "booking" && id) {
    db.bookings = db.bookings.filter((b) => b.id !== id);
    return NextResponse.json({ ok: true });
  }

  if (entity === "product" && id) {
    db.products = db.products.filter((p) => p.slug !== id);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Invalid request" }, { status: 400 });
}
