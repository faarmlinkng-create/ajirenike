"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="relative mt-0 border-t-2 border-[#FF5500]/30 bg-[#050505] text-white shadow-[0_-20px_50px_rgba(0,0,0,0.6)]">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Brand Summary + Direct Contact Pills */}
          <div className="lg:col-span-5">
            <BrandLogo size="md" theme="light" />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
              Marketing strategy, branded media, and complete growth systems
              built by Ajirenike for founders ready to scale with clarity.
            </p>

            {/* Clean Inline Contact & Instagram Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#FF5500] hover:text-[#FF8C52]"
              >
                Instagram ({SITE_CONFIG.handle})
                <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5500]" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#FF5500] hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#FF5500]" />
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          {/* Neat 2-Column Grid on Mobile & Desktop (Half the Vertical Height) */}
          <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6 lg:col-span-7 lg:border-t-0 lg:pt-0">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                Services
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-white/75 sm:text-sm">
                <li>
                  <Link
                    href="/services/growth-system"
                    className="transition-colors hover:text-white"
                  >
                    Eight-Figure System
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/ad-setup"
                    className="transition-colors hover:text-white"
                  >
                    Paid Ad Setup
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/campaigns"
                    className="transition-colors hover:text-white"
                  >
                    Brand Campaigns
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/creatives"
                    className="transition-colors hover:text-white"
                  >
                    Marketing Creatives
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/whatsapp-ai"
                    className="transition-colors hover:text-white"
                  >
                    AI WhatsApp Sales
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/web-and-apps"
                    className="transition-colors hover:text-white"
                  >
                    Websites &amp; Apps
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                Explore
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-white/75 sm:text-sm">
                <li>
                  <Link
                    href="/store"
                    className="transition-colors hover:text-white"
                  >
                    Courses &amp; Playbooks
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work"
                    className="transition-colors hover:text-white"
                  >
                    Work &amp; Results
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="transition-colors hover:text-white"
                  >
                    About Ajirenike
                  </Link>
                </li>
                <li>
                  <Link
                    href="/marketing-agency"
                    className="transition-colors hover:text-white"
                  >
                    Cities (Ibadan, Lagos &amp; More)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/book"
                    className="font-semibold text-white transition-colors hover:text-[#FF5500]"
                  >
                    Work With Me
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Compact Single-Line Bottom Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-[11px] text-white/45 sm:text-xs">
          <p>© {new Date().getFullYear()} Ajirenike. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
