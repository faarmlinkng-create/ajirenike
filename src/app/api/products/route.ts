import { NextResponse } from "next/server";
import { getLiveProducts } from "@/lib/store-db";

export async function GET() {
  return NextResponse.json({ products: getLiveProducts() });
}
