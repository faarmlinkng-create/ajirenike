import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <BrandLogo size="lg" theme="light" />
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/65">
              Marketing strategy, branded media, and complete Acquisition,
              Conversion, and Retention systems built by Ajirenike for ambitious
              brands ready to scale with clarity.
            </p>
            <p className="font-hand mt-4 text-2xl text-[#FF5500]">
              When your story and your system work together, growth stops
              feeling random.
            </p>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#FF5500]">
              Services
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <Link
                  href="/services/growth-system"
                  className="transition-colors hover:text-white"
                >
                  The Eight-Figure System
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
                  AI WhatsApp Sales Assistant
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

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#FF5500]">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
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
                  href="/book"
                  className="font-semibold text-white transition-colors hover:text-[#FF5500]"
                >
                  Book a Growth Audit
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#FF5500]">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  Instagram <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  YouTube <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Ajirenike. All rights reserved.
          </p>
          <p>{SITE_CONFIG.handle}</p>
        </div>
      </div>
    </footer>
  );
}
