import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/store-db";

const ADMIN_PASS = process.env.ADMIN_PASSWORD || "ajirenike2026";

function isAuthorized(req: Request): boolean {
  const token = req.headers.get("x-admin-pass");
  return token === ADMIN_PASS;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getAdminDb();

  // Aggregate traffic sources & top pages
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
    analytics: {
      totalVisits: db.traffic.length,
      mobilePercent:
        db.traffic.length > 0
          ? Math.round((mobileCount / db.traffic.length) * 100)
          : 0,
      topSources,
      topPages,
    },
    databaseMode: process.env.SUPABASE_URL ? "Supabase Connected" : "Live Preview Mode (Ready for Supabase)",
  });
}

export async function PATCH(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json()) as {
    entity: "lead" | "booking";
    id: string;
    status?: string;
    notes?: string;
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

  return NextResponse.json({ error: "Invalid request" }, { status: 400 });
}
