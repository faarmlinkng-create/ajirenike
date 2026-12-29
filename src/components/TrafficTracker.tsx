"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function detectSource(): string {
  if (typeof window === "undefined") return "Direct";
  const params = new URLSearchParams(window.location.search);
  const utm = params.get("utm_source");
  if (utm) return utm.charAt(0).toUpperCase() + utm.slice(1);

  const ref = document.referrer.toLowerCase();
  if (!ref) return "Direct";
  if (ref.includes("instagram.com") || ref.includes("l.instagram.com")) {
    return "Instagram";
  }
  if (ref.includes("google.")) return "Google";
  if (ref.includes("whatsapp") || ref.includes("wa.me")) return "WhatsApp";
  if (ref.includes("facebook.com") || ref.includes("fb.com")) return "Facebook";
  if (ref.includes("tiktok.com")) return "TikTok";
  if (ref.includes("youtube.com") || ref.includes("youtu.be")) return "YouTube";
  if (ref.includes("twitter.com") || ref.includes("t.co") || ref.includes("x.com")) {
    return "X / Twitter";
  }
  return "Referral";
}

export function TrafficTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    const device = window.innerWidth < 768 ? "Mobile" : "Desktop";
    const source = detectSource();

    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname, source, device }),
    }).catch(() => {});
  }, [pathname]);

  return null;
}
