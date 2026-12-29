"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function StickyMobileCta({
  label,
  sublabel,
  ctaText,
  href,
}: {
  label: string;
  sublabel: string;
  ctaText: string;
  href: string;
}) {
  const isAnchor = href.startsWith("#");

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0A0A0A]/95 px-4 py-3 shadow-[0_-12px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-white">{label}</p>
          <p className="truncate text-[11px] text-white/60">{sublabel}</p>
        </div>

        {isAnchor ? (
          <a
            href={href}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FF5500] px-4 py-2.5 text-xs font-bold text-white shadow-md"
          >
            {ctaText}
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        ) : (
          <Link
            href={href}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FF5500] px-4 py-2.5 text-xs font-bold text-white shadow-md"
          >
            {ctaText}
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        )}
      </div>
    </div>
  );
}
