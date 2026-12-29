import { NextResponse } from "next/server";
import { addTrafficEventToDb } from "@/lib/store-db";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      path?: string;
      source?: string;
      device?: "Mobile" | "Desktop";
    };

    addTrafficEventToDb({
      path: body.path || "/",
      source: body.source || "Direct",
      device: body.device === "Desktop" ? "Desktop" : "Mobile",
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
