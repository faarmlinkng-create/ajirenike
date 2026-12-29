"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Instagram, Play, X } from "lucide-react";
import {
  DEFAULT_INSTAGRAM_REELS,
  extractInstagramEmbedUrl,
  type InstagramReel,
} from "@/lib/reels";

export function InstagramReelsSection({
  initialReels = DEFAULT_INSTAGRAM_REELS,
}: {
  initialReels?: InstagramReel[];
}) {
  const [reels, setReels] = useState<InstagramReel[]>(initialReels);
  const [activeReel, setActiveReel] = useState<InstagramReel | null>(null);

  useEffect(() => {
    fetch("/api/reels")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { reels?: InstagramReel[] } | null) => {
        if (data?.reels && data.reels.length > 0) {
          setReels(data.reels);
        }
      })
      .catch(() => {});
  }, []);

  const embedUrl = activeReel
    ? extractInstagramEmbedUrl(activeReel.instagramUrl)
    : null;

  return (
    <section
      id="watch"
      className="relative bg-[#0A0A0A] py-14 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#FF5500]">
              <Instagram className="h-3.5 w-3.5" />
              WATCH ON INSTAGRAM · @AJIRENIKEBABATOPE
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
              Watch me break down real marketing &amp; sales psychology.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
              Short, straight-to-the-point videos I post on Instagram. No hype,
              no dancing, just real lessons on how buyers think and how brands
              scale.
            </p>
          </div>

          <a
            href="https://www.instagram.com/Ajirenikebabatope/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-xs font-bold text-white transition-colors hover:border-[#FF5500] hover:bg-[#FF5500] sm:text-sm"
          >
            <Instagram className="h-4 w-4" />
            Follow @Ajirenikebabatope
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#FF5500] lg:hidden">
          Swipe across videos →
        </p>

        <div className="-mx-6 mt-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 no-scrollbar lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {reels.map((reel) => {
            const hasDirectEmbed = Boolean(
              extractInstagramEmbedUrl(reel.instagramUrl)
            );
            return (
              <article
                key={reel.id}
                className="group flex w-[80vw] max-w-[300px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121212] transition-transform duration-300 hover:-translate-y-1 lg:w-auto lg:max-w-none"
              >
                {/* 9:16 Vertical Reel Card */}
                <button
                  type="button"
                  onClick={() => {
                    if (hasDirectEmbed) {
                      setActiveReel(reel);
                    } else {
                      window.open(
                        reel.instagramUrl,
                        "_blank",
                        "noopener,noreferrer"
                      );
                    }
                  }}
                  className="relative aspect-[9/13] w-full overflow-hidden bg-[#161616] text-left"
                >
                  <img
                    src={reel.thumbnail || "/images/ajirenike-portrait.jpg"}
                    alt={reel.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/35 to-black/20" />

                  <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      {reel.category}
                    </span>
                    <span className="rounded-full bg-black/65 px-2 py-1 text-[10px] font-bold text-white/90 backdrop-blur-md">
                      {reel.duration || "0:60"}
                    </span>
                  </div>

                  {/* Center Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF5500] text-white shadow-xl shadow-[#FF5500]/30 transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <h3 className="font-display text-base font-bold leading-snug text-white sm:text-lg">
                      {reel.title}
                    </h3>
                  </div>
                </button>

                {/* Short SEO & Human-Readable Takeaway */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <p className="text-xs leading-relaxed text-white/70">
                    {reel.takeaway}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-[11px] font-semibold text-white/50">
                      @Ajirenikebabatope
                    </span>
                    <a
                      href={reel.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#FF5500] hover:underline"
                    >
                      Watch on IG
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Inline Instagram Reel Embed Modal (for direct /reel/ URLs) */}
      {activeReel && embedUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#111111] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <p className="truncate text-xs font-bold text-white">
                {activeReel.title}
              </p>
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-[9/14] w-full bg-black">
              <iframe
                src={embedUrl}
                title={activeReel.title}
                className="h-full w-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
              <p className="text-[11px] text-white/60">
                Like &amp; follow for weekly breakdowns
              </p>
              <a
                href={activeReel.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5500] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#E64C00]"
              >
                Open in Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
