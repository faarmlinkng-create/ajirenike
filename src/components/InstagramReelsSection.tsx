"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Instagram } from "lucide-react";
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
              Tap play on any video right here, or open it on Instagram to
              follow along every week.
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

        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#FF5500]">
          Swipe across videos →
        </p>

        {/* Native-width horizontal Reel strip so every Instagram video preview + Play button renders crisp */}
        <div className="-mx-6 mt-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 no-scrollbar sm:mx-0 sm:px-0">
          {reels.map((reel) => {
            const embedUrl = extractInstagramEmbedUrl(reel.instagramUrl);
            return (
              <article
                key={reel.id}
                className="flex w-[86vw] max-w-[336px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#121212]"
              >
                {/* Live Instagram Reel Preview + Native Play Button (No Cover Thumbnail) */}
                <div className="relative h-[460px] w-full overflow-hidden bg-black">
                  {embedUrl ? (
                    <iframe
                      src={`${embedUrl}/`}
                      title={reel.title}
                      loading="lazy"
                      className="h-[540px] w-full -translate-y-[54px] border-0 bg-black"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <a
                      href={reel.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-white/75 hover:text-[#FF5500]"
                    >
                      <Instagram className="h-8 w-8 text-[#FF5500]" />
                      <span className="text-xs font-bold">
                        Watch Reel on Instagram
                      </span>
                    </a>
                  )}
                </div>

                {/* Searchable Title + Short SEO Takeaway */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5500]">
                      {reel.category}
                    </span>
                    <h3 className="font-display mt-1 text-base font-bold leading-snug text-white">
                      {reel.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-white/70">
                      {reel.takeaway}
                    </p>
                  </div>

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
                      Open in IG
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
