import { NextResponse } from "next/server";
import { fetchAllProducts } from "@/lib/store-db";

export async function GET() {
  const products = await fetchAllProducts();
  return NextResponse.json({ products });
}
