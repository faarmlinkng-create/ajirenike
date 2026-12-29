import { NextResponse } from "next/server";
import {
  deleteRecordInDb,
  fetchAllBookings,
  fetchAllLeads,
  fetchAllOrders,
  fetchAllProducts,
  fetchAllTraffic,
  isSupabaseConfigured,
  saveProductToDb,
  updateRecordInDb,
} from "@/lib/store-db";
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

  const [leads, bookings, orders, products, traffic] = await Promise.all([
    fetchAllLeads(),
    fetchAllBookings(),
    fetchAllOrders(),
    fetchAllProducts(),
    fetchAllTraffic(),
  ]);

  const sourceCounts: Record<string, number> = {};
  const pageCounts: Record<string, number> = {};
  let mobileCount = 0;

  traffic.forEach((ev) => {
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
    leads,
    bookings,
    orders,
    products,
    analytics: {
      totalVisits: traffic.length,
      mobilePercent:
        traffic.length > 0 ? Math.round((mobileCount / traffic.length) * 100) : 0,
      topSources,
      topPages,
    },
    databaseMode: isSupabaseConfigured()
      ? "Supabase Postgres Connected"
      : "Local Preview Mode",
  });
}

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
    return NextResponse.json(
      { error: "Course/Product title is required." },
      { status: 400 }
    );
  }

  const existing = await fetchAllProducts();
  const baseSlug = body.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const slug = existing.some((p) => p.slug === baseSlug)
    ? `${baseSlug}-${Date.now().toString(36).slice(-3)}`
    : baseSlug;

  const isCourse = body.type === "video-course";
  const downloadUrl =
    body.downloadUrl?.trim() || "/guides/How-to-Build-a-Brand-People-Love.pdf";

  const newProduct: StoreProduct = {
    slug,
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
    image: isCourse
      ? "/images/service-growth.jpg"
      : "/images/service-campaigns.jpg",
    priceNGN: Number(body.priceNGN) || 0,
    priceUSD: Number(body.priceUSD) || 0,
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

  await saveProductToDb(newProduct);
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

  if (body.entity === "lead" || body.entity === "booking") {
    await updateRecordInDb(body.entity, body.id, {
      ...(body.status ? { status: body.status } : {}),
      ...(body.notes !== undefined ? { notes: body.notes } : {}),
    });
    return NextResponse.json({ ok: true });
  }

  if (body.entity === "order") {
    const newStatus = body.status || "Paid";
    await updateRecordInDb("order", body.id, { status: newStatus });

    if (newStatus === "Paid") {
      const orders = await fetchAllOrders();
      const target = orders.find((o) => o.id === body.id);
      const products = await fetchAllProducts();
      const product = target
        ? products.find((p) => p.slug === target.productSlug)
        : undefined;

      const apiKey = process.env.BREVO_API_KEY?.trim();
      const senderEmail =
        process.env.BREVO_SENDER_EMAIL?.trim() || "bajirenike@gmail.com";

      if (apiKey && target) {
        const accessLink =
          target.productType === "video-course"
            ? `${SITE_URL}/learn/${target.productSlug}`
            : `${SITE_URL}${product?.downloadUrl || "/guides/How-to-Build-a-Brand-People-Love.pdf"}`;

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

    return NextResponse.json({ ok: true });
  }

  if (body.entity === "product") {
    const products = await fetchAllProducts();
    const target = products.find((p) => p.slug === body.id);
    if (!target) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    const updated: StoreProduct = {
      ...target,
      ...(body.title !== undefined ? { title: body.title } : {}),
      ...(body.priceNGN !== undefined ? { priceNGN: Number(body.priceNGN) } : {}),
      ...(body.priceUSD !== undefined ? { priceUSD: Number(body.priceUSD) } : {}),
      ...(body.paystackUrl !== undefined
        ? { paystackUrl: body.paystackUrl || undefined }
        : {}),
      ...(body.downloadUrl !== undefined ? { downloadUrl: body.downloadUrl } : {}),
    };
    await saveProductToDb(updated);
    return NextResponse.json({ ok: true, product: updated });
  }

  return NextResponse.json({ error: "Invalid entity" }, { status: 400 });
}

export async function DELETE(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const entity = searchParams.get("entity") as
    | "lead"
    | "booking"
    | "product"
    | null;
  const id = searchParams.get("id");

  if (entity && id) {
    await deleteRecordInDb(entity, id);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Invalid request" }, { status: 400 });
}
