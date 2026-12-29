import { NextResponse } from "next/server";
import { fetchAllReels } from "@/lib/store-db";

export const dynamic = "force-dynamic";

export async function GET() {
  const reels = await fetchAllReels();
  return NextResponse.json({ reels });
}
