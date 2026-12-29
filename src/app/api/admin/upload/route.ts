import { NextResponse } from "next/server";

const ADMIN_PASS = process.env.ADMIN_PASSWORD || "ajirenike2026";
const BUCKET_NAME = "course-files";

function getSupabaseConfig() {
  const rawUrl = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!rawUrl || !key) return null;
  const baseUrl = rawUrl.replace(/\/rest\/v1\/?$/, "").replace(/\/$/, "");
  return { baseUrl, key };
}

async function ensurePublicBucket(baseUrl: string, key: string) {
  await fetch(`${baseUrl}/storage/v1/bucket`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: BUCKET_NAME,
      name: BUCKET_NAME,
      public: true,
    }),
  }).catch(() => {});
}

export async function POST(req: Request) {
  const token = req.headers.get("x-admin-pass");
  if (token !== ADMIN_PASS) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const cfg = getSupabaseConfig();
  if (!cfg) {
    return NextResponse.json(
      { error: "Supabase Storage is not configured." },
      { status: 500 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "Please choose a PDF or image file to upload." },
        { status: 400 }
      );
    }

    if (file.size > 4.5 * 1024 * 1024) {
      return NextResponse.json(
        {
          error:
            "File is larger than 4.5MB. For large files, upload to Google Drive and paste the link instead.",
        },
        { status: 400 }
      );
    }

    await ensurePublicBucket(cfg.baseUrl, cfg.key);

    const safeName = file.name
      .toLowerCase()
      .replace(/[^a-z0-9.\-_]+/g, "-")
      .replace(/-+/g, "-");
    const objectPath = `${Date.now()}-${safeName}`;
    const bytes = await file.arrayBuffer();

    const uploadRes = await fetch(
      `${cfg.baseUrl}/storage/v1/object/${BUCKET_NAME}/${objectPath}`,
      {
        method: "POST",
        headers: {
          apikey: cfg.key,
          Authorization: `Bearer ${cfg.key}`,
          "Content-Type": file.type || "application/octet-stream",
          "x-upsert": "true",
        },
        body: bytes,
      }
    );

    if (!uploadRes.ok) {
      const errText = await uploadRes.text();
      return NextResponse.json(
        { error: `Upload failed: ${errText.slice(0, 140)}` },
        { status: 500 }
      );
    }

    const publicUrl = `${cfg.baseUrl}/storage/v1/object/public/${BUCKET_NAME}/${objectPath}`;
    return NextResponse.json({ ok: true, url: publicUrl, fileName: file.name });
  } catch {
    return NextResponse.json(
      { error: "Could not upload file. Please try again." },
      { status: 500 }
    );
  }
}
