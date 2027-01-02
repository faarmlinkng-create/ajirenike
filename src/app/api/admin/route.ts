import { NextResponse } from "next/server";
import {
  deleteRecordInDb,
  deleteReelFromDb,
  fetchAllBookings,
  fetchAllCampaigns,
  fetchAllLeads,
  fetchAllOrders,
  fetchAllProducts,
  fetchAllReels,
  fetchAllTraffic,
  fetchCalendarBlocks,
  isSupabaseConfigured,
  saveCalendarBlocks,
  saveProductToDb,
  saveReelToDb,
  updateRecordInDb,
  type CalendarBlocks,
} from "@/lib/store-db";
import type { ProductType, StoreProduct } from "@/lib/products";
import type { InstagramReel } from "@/lib/reels";

const ADMIN_PASS = process.env.ADMIN_PASSWORD || "ajirenike2026";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://ajirenike.com";

function isAuthorized(req: Request): boolean {
  const token = req.headers.get("x-admin-pass");
  return token === ADMIN_PASS;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [
    leads,
    bookings,
    orders,
    products,
    reels,
    campaigns,
    calendarBlocks,
    traffic,
  ] = await Promise.all([
    fetchAllLeads(),
    fetchAllBookings(),
    fetchAllOrders(),
    fetchAllProducts(),
    fetchAllReels(),
    fetchAllCampaigns(),
    fetchCalendarBlocks(),
    fetchAllTraffic(),
  ]);

  const sourceCounts: Record<string, number> = {};
  const pageCounts: Record<string, number> = {};
  const clickLabelCounts: Record<string, { label: string; path: string; count: number }> = {};
  const heatGrid = Array.from({ length: 5 }, () => [0, 0, 0]); // 5 vertical bands x 3 horizontal zones
  const hourlyCounts = Array.from({ length: 24 }, () => 0);

  let pageViews = 0;
  let mobileCount = 0;
  let totalClicks = 0;
  let scroll50Count = 0;
  let scroll90Count = 0;

  traffic.forEach((ev) => {
    if (ev.path.startsWith("__click::")) {
      const parts = ev.path.split("::");
      const clickPath = parts[1] || "/";
      const label = parts[2] || "CTA Button";
      const xPct = Number(parts[3]) || 50;
      const yPct = Number(parts[4]) || 50;
      const key = `${clickPath}::${label}`;
      if (!clickLabelCounts[key]) {
        clickLabelCounts[key] = { label, path: clickPath, count: 0 };
      }
      clickLabelCounts[key].count += 1;
      totalClicks += 1;

      const row = Math.min(4, Math.max(0, Math.floor(yPct / 20)));
      const col = Math.min(2, Math.max(0, Math.floor(xPct / 33.4)));
      heatGrid[row][col] += 1;
      return;
    }

    if (ev.path.startsWith("__scroll::")) {
      const depth = Number(ev.path.split("::")[2]) || 0;
      if (depth >= 90) scroll90Count += 1;
      else if (depth >= 50) scroll50Count += 1;
      return;
    }

    pageViews += 1;
    sourceCounts[ev.source] = (sourceCounts[ev.source] || 0) + 1;
    pageCounts[ev.path] = (pageCounts[ev.path] || 0) + 1;
    if (ev.device === "Mobile") mobileCount += 1;

    const dt = new Date(ev.timestamp);
    if (!Number.isNaN(dt.getTime())) {
      // Shift UTC to WAT (UTC+1 Nigeria)
      const watHour = (dt.getUTCHours() + 1) % 24;
      hourlyCounts[watHour] += 1;
    }
  });

  const topSources = Object.entries(sourceCounts)
    .map(([source, count]) => ({ source, count }))
    .sort((a, b) => b.count - a.count);

  const topPages = Object.entries(pageCounts)
    .map(([path, count]) => ({ path, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const topClickedButtons = Object.values(clickLabelCounts)
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const qualifiedCount = leads.filter(
    (l) => l.type === "qualified_application" || l.status === "Qualified"
  ).length;
  const paidOrders = orders.filter((o) => o.status === "Paid");
  const paidBookings = bookings.filter((b) => b.paymentStatus === "Paid");
  const paidCount = paidOrders.length + paidBookings.length;

  const parseNgnAmount = (raw?: string): number => {
    if (!raw || raw.includes("$") || raw.toLowerCase().includes("free")) return 0;
    const digits = raw.replace(/[^\d.]/g, "");
    const num = Number(digits);
    return Number.isFinite(num) ? num : 0;
  };

  const totalRevenueNGN =
    paidOrders.reduce((sum, o) => sum + parseNgnAmount(o.amount), 0) +
    paidBookings.reduce((sum, b) => sum + parseNgnAmount(b.amount), 0);

  const recentActivity = traffic.slice(0, 14).map((ev, idx) => {
    if (ev.path.startsWith("__click::")) {
      const parts = ev.path.split("::");
      return {
        id: `act-${idx}-${ev.timestamp}`,
        kind: "click" as const,
        label: `Clicked "${parts[2] || "Button"}"`,
        path: parts[1] || "/",
        source: ev.source,
        device: ev.device,
        timestamp: ev.timestamp,
      };
    }
    if (ev.path.startsWith("__scroll::")) {
      const parts = ev.path.split("::");
      return {
        id: `act-${idx}-${ev.timestamp}`,
        kind: "scroll" as const,
        label: `Scrolled ${parts[2] || "50"}% down page`,
        path: parts[1] || "/",
        source: ev.source,
        device: ev.device,
        timestamp: ev.timestamp,
      };
    }
    return {
      id: `act-${idx}-${ev.timestamp}`,
      kind: "visit" as const,
      label: `Visited ${ev.path}`,
      path: ev.path,
      source: ev.source,
      device: ev.device,
      timestamp: ev.timestamp,
    };
  });

  return NextResponse.json({
    leads,
    bookings,
    orders,
    products,
    reels,
    campaigns,
    calendarBlocks,
    analytics: {
      totalVisits: pageViews,
      totalRevenueNGN,
      mobilePercent:
        pageViews > 0 ? Math.round((mobileCount / pageViews) * 100) : 0,
      topSources,
      topPages,
      recentActivity,
      heatmap: {
        totalClicks,
        topClickedButtons,
        heatGrid,
        scroll50Percent:
          pageViews > 0
            ? Math.min(100, Math.round((scroll50Count / pageViews) * 100))
            : 0,
        scroll90Percent:
          pageViews > 0
            ? Math.min(100, Math.round((scroll90Count / pageViews) * 100))
            : 0,
        hourlyCounts,
      },
      funnel: {
        visits: pageViews,
        leads: leads.length,
        qualified: qualifiedCount,
        paid: paidCount,
        leadConversionRate:
          pageViews > 0
            ? Number(((leads.length / pageViews) * 100).toFixed(1))
            : 0,
      },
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
    entity?: "product" | "reel";
    title: string;
    subtitle?: string;
    description?: string;
    type?: ProductType;
    priceNGN?: number;
    priceUSD?: number;
    paystackUrl?: string;
    downloadUrl?: string;
    videoUrl?: string;
    highlights?: string[];
    whoItIsFor?: string[];
    modules?: Array<{
      title: string;
      videoUrl?: string;
      duration?: string;
      summary?: string;
      quizQuestion?: string;
      quizCorrect?: string;
      quizWrong?: string;
    }>;
    // Reel fields
    category?: string;
    instagramUrl?: string;
    takeaway?: string;
    thumbnail?: string;
    duration?: string;
  };

  if (body.entity === "reel") {
    if (!body.title?.trim() || !body.instagramUrl?.trim()) {
      return NextResponse.json(
        { error: "Reel title and Instagram URL are required." },
        { status: 400 }
      );
    }
    const newReel: InstagramReel = {
      id: `reel-${Date.now().toString(36)}`,
      title: body.title.trim(),
      category: body.category?.trim() || "Marketing Psychology",
      instagramUrl: body.instagramUrl.trim(),
      takeaway:
        body.takeaway?.trim() ||
        "Watch this breakdown on Instagram @Ajirenikebabatope to see how buyer psychology drives consistent sales.",
      thumbnail: body.thumbnail?.trim() || "/images/ajirenike-portrait.jpg",
      duration: body.duration?.trim() || "1:00",
      createdAt: new Date().toISOString(),
    };
    await saveReelToDb(newReel);
    return NextResponse.json({ ok: true, reel: newReel });
  }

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

  const customHighlights = (body.highlights || [])
    .map((h) => h.trim())
    .filter(Boolean);
  const customWho = (body.whoItIsFor || [])
    .map((w) => w.trim())
    .filter(Boolean);
  const customModules = (body.modules || []).filter((m) => m.title?.trim());

  const newProduct: StoreProduct = {
    slug,
    type: body.type || "video-course",
    badge: isCourse
      ? "VIDEO COURSE · ONLINE + DOWNLOADABLE"
      : "PDF PLAYBOOK · INSTANT DOWNLOAD",
    title: body.title.trim(),
    subtitle:
      body.subtitle?.trim() ||
      "Practical training built by Ajirenike to help your brand sell consistently.",
    description:
      body.description?.trim() ||
      body.subtitle?.trim() ||
      "Step-by-step training designed for founders ready to grow with clarity.",
    image: isCourse
      ? "/images/service-growth.jpg"
      : "/images/service-campaigns.jpg",
    priceNGN: Number(body.priceNGN) || 0,
    priceUSD: Number(body.priceUSD) || 0,
    paystackUrl: body.paystackUrl?.trim() || undefined,
    downloadUrl,
    highlights:
      customHighlights.length > 0
        ? customHighlights
        : isCourse
          ? [
              "Watch online at your own pace or download offline",
              "Interactive knowledge check quiz to test your mastery",
              "Lifetime access + downloadable workbook",
            ]
          : [
              "Instant PDF download (phone & laptop friendly)",
              "Step-by-step templates you can apply today",
            ],
    whoItIsFor:
      customWho.length > 0
        ? customWho
        : [
            "Founders and business owners who want predictable, repeatable sales",
            "Brands ready to apply real buyer psychology without guesswork",
          ],
    ...(isCourse
      ? {
          modules:
            customModules.length > 0
              ? customModules.map((mod, idx) => ({
                  id: `${slug}-m${idx + 1}`,
                  number: String(idx + 1).padStart(2, "0"),
                  title: mod.title.trim(),
                  duration: mod.duration?.trim() || "15 mins",
                  summary:
                    mod.summary?.trim() ||
                    "Watch this module carefully and apply the exact framework to your brand.",
                  keyTakeaways: [
                    "Focus on buyer psychology before increasing spend.",
                    "Apply one concrete action from this module today.",
                  ],
                  videoUrl: mod.videoUrl?.trim() || undefined,
                  downloadUrl,
                  quiz: mod.quizQuestion?.trim()
                    ? [
                        {
                          id: `${slug}-q${idx + 1}`,
                          question: mod.quizQuestion.trim(),
                          options: [
                            mod.quizCorrect?.trim() ||
                              "Apply the core system taught in this lesson",
                            mod.quizWrong?.trim() ||
                              "Keep guessing without a repeatable framework",
                          ],
                          correctIndex: 0,
                          explanation:
                            "Well done. Applying this consistently is what turns attention into steady revenue.",
                        },
                      ]
                    : [
                        {
                          id: `${slug}-q${idx + 1}`,
                          question: `Have you completed Module ${idx + 1}: ${mod.title.trim()}?`,
                          options: [
                            "Yes, I watched it and noted my action step",
                            "Not yet, I will review it again",
                          ],
                          correctIndex: 0,
                          explanation:
                            "Great! Mark this module done and move to the next part.",
                        },
                      ],
                }))
              : [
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
          chapters:
            customHighlights.length > 0
              ? customHighlights.map((h, i) => ({
                  number: String(i + 1).padStart(2, "0"),
                  title: h,
                  detail:
                    "Step-by-step breakdown ready to apply directly inside your business.",
                }))
              : [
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
    entity: "lead" | "booking" | "order" | "product" | "calendar";
    id?: string;
    calendarBlocks?: CalendarBlocks;
    status?: string;
    notes?: string;
    priceNGN?: number;
    priceUSD?: number;
    paystackUrl?: string;
    downloadUrl?: string;
    title?: string;
    subtitle?: string;
    highlights?: string[];
    whoItIsFor?: string[];
    modules?: Array<{
      title: string;
      videoUrl?: string;
      duration?: string;
      summary?: string;
    }>;
  };

  if (body.entity === "calendar" && body.calendarBlocks) {
    await saveCalendarBlocks({
      blockedDates: Array.isArray(body.calendarBlocks.blockedDates)
        ? body.calendarBlocks.blockedDates
        : [],
      blockedSlots: body.calendarBlocks.blockedSlots || {},
    });
    return NextResponse.json({ ok: true });
  }

  if ((body.entity === "lead" || body.entity === "booking") && body.id) {
    await updateRecordInDb(body.entity, body.id, {
      ...(body.status ? { status: body.status } : {}),
      ...(body.notes !== undefined ? { notes: body.notes } : {}),
    });
    return NextResponse.json({ ok: true });
  }

  if (body.entity === "order" && body.id) {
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

  if (body.entity === "product" && body.id) {
    const products = await fetchAllProducts();
    const target = products.find((p) => p.slug === body.id);
    if (!target) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    const nextDownloadUrl =
      body.downloadUrl !== undefined ? body.downloadUrl : target.downloadUrl;
    const nextModules =
      body.modules && body.modules.length > 0
        ? body.modules.map((mod, idx) => {
            const existingMod = target.modules?.[idx];
            return {
              id: existingMod?.id || `${target.slug}-m${idx + 1}`,
              number: String(idx + 1).padStart(2, "0"),
              title: mod.title.trim() || `Module ${idx + 1}`,
              duration: mod.duration?.trim() || existingMod?.duration || "15 mins",
              summary:
                mod.summary?.trim() ||
                existingMod?.summary ||
                "Watch this module and apply the framework to your brand.",
              keyTakeaways: existingMod?.keyTakeaways || [
                "Apply the exact buyer psychology taught in this lesson.",
              ],
              videoUrl: mod.videoUrl?.trim() || undefined,
              downloadUrl: nextDownloadUrl,
              quiz: existingMod?.quiz || [
                {
                  id: `${target.slug}-q${idx + 1}`,
                  question: `Have you completed Module ${idx + 1}: ${mod.title.trim()}?`,
                  options: [
                    "Yes, I watched it and noted my action step",
                    "Not yet, I will review it again",
                  ],
                  correctIndex: 0,
                  explanation: "Great! Mark this module done and keep moving.",
                },
              ],
            };
          })
        : target.modules;

    const updated: StoreProduct = {
      ...target,
      ...(body.title !== undefined && body.title.trim()
        ? { title: body.title.trim() }
        : {}),
      ...(body.subtitle !== undefined && body.subtitle.trim()
        ? { subtitle: body.subtitle.trim(), description: body.subtitle.trim() }
        : {}),
      ...(body.priceNGN !== undefined ? { priceNGN: Number(body.priceNGN) } : {}),
      ...(body.priceUSD !== undefined ? { priceUSD: Number(body.priceUSD) } : {}),
      ...(body.paystackUrl !== undefined
        ? { paystackUrl: body.paystackUrl || undefined }
        : {}),
      downloadUrl: nextDownloadUrl,
      ...(body.highlights && body.highlights.length > 0
        ? { highlights: body.highlights }
        : {}),
      ...(body.whoItIsFor && body.whoItIsFor.length > 0
        ? { whoItIsFor: body.whoItIsFor }
        : {}),
      ...(target.type === "video-course" ? { modules: nextModules } : {}),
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
    | "reel"
    | null;
  const id = searchParams.get("id");

  if (entity === "reel" && id) {
    await deleteReelFromDb(id);
    return NextResponse.json({ ok: true });
  }

  if (entity && entity !== "reel" && id) {
    await deleteRecordInDb(entity, id);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Invalid request" }, { status: 400 });
}
