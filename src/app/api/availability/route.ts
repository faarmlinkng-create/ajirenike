import { NextResponse } from "next/server";
import { fetchAllBookings, fetchCalendarBlocks } from "@/lib/store-db";

export const dynamic = "force-dynamic";

function normalizeDateToIso(raw: string): string | null {
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw.trim())) return raw.trim();
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return null;
  const y = parsed.getFullYear();
  const m = String(parsed.getMonth() + 1).padStart(2, "0");
  const d = String(parsed.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export async function GET() {
  const [blocks, bookings] = await Promise.all([
    fetchCalendarBlocks(),
    fetchAllBookings(),
  ]);

  // Merge admin-blocked slots + already-booked client slots so double-booking is impossible
  const unavailableSlots: Record<string, string[]> = {};
  for (const [iso, slots] of Object.entries(blocks.blockedSlots || {})) {
    unavailableSlots[iso] = Array.from(new Set(slots));
  }

  for (const bk of bookings) {
    if (bk.status === "Cancelled") continue;
    const iso = normalizeDateToIso(bk.date);
    if (!iso || !bk.time) continue;
    if (!unavailableSlots[iso]) unavailableSlots[iso] = [];
    if (!unavailableSlots[iso].includes(bk.time)) {
      unavailableSlots[iso].push(bk.time);
    }
  }

  return NextResponse.json({
    blockedDates: blocks.blockedDates || [],
    unavailableSlots,
  });
}
