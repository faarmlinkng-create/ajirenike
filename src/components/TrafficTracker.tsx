"use client";

import { useEffect, useRef } from "react";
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
  if (ref.includes("bing.")) return "Bing / ChatGPT";
  if (ref.includes("chatgpt.com") || ref.includes("perplexity.ai")) {
    return "AI Search";
  }
  if (ref.includes("whatsapp") || ref.includes("wa.me")) return "WhatsApp";
  if (ref.includes("facebook.com") || ref.includes("fb.com")) return "Facebook";
  if (ref.includes("tiktok.com")) return "TikTok";
  if (ref.includes("youtube.com") || ref.includes("youtu.be")) return "YouTube";
  if (
    ref.includes("twitter.com") ||
    ref.includes("t.co") ||
    ref.includes("x.com")
  ) {
    return "X / Twitter";
  }
  return "Referral";
}

function sendEvent(path: string, source: string, device: "Mobile" | "Desktop") {
  fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path, source, device }),
    keepalive: true,
  }).catch(() => {});
}

export function TrafficTracker() {
  const pathname = usePathname();
  const scrollMarksRef = useRef<Set<number>>(new Set());
  const lastClickAtRef = useRef<number>(0);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    const device: "Mobile" | "Desktop" =
      window.innerWidth < 768 ? "Mobile" : "Desktop";
    const source = detectSource();
    scrollMarksRef.current = new Set();

    // 1. Track page view
    sendEvent(pathname, source, device);

    // 2. Track click heatmap on buttons & links
    const handleClick = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastClickAtRef.current < 800) return;

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button") as HTMLElement | null;
      if (!interactive) return;

      const rawLabel =
        interactive.getAttribute("aria-label") ||
        interactive.innerText ||
        interactive.getAttribute("href") ||
        "Button";
      const label = rawLabel
        .replace(/\s+/g, " ")
        .trim()
        .replace(/::/g, " ")
        .slice(0, 48);
      if (!label) return;

      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        window.innerHeight,
        1
      );
      const xPct = Math.min(
        99,
        Math.max(1, Math.round((e.clientX / Math.max(window.innerWidth, 1)) * 100))
      );
      const yPct = Math.min(
        99,
        Math.max(1, Math.round(((e.clientY + window.scrollY) / docHeight) * 100))
      );

      lastClickAtRef.current = now;
      sendEvent(
        `__click::${pathname}::${label}::${xPct}::${yPct}`,
        source,
        device
      );
    };

    // 3. Track scroll depth milestones (50% and 90%)
    const handleScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 120) return;
      const pct = Math.round((window.scrollY / scrollable) * 100);

      for (const milestone of [50, 90]) {
        if (pct >= milestone && !scrollMarksRef.current.has(milestone)) {
          scrollMarksRef.current.add(milestone);
          sendEvent(`__scroll::${pathname}::${milestone}`, source, device);
        }
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  return null;
}
