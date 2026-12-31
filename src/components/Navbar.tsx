"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG } from "@/lib/config";

const SERVICE_LINKS = [
  {
    href: "/services/growth-system",
    label: "Eight-Figure System",
    shortLabel: "Eight-Figure System",
    desc: "End-to-end offers, ads, sales automation & retention",
  },
  {
    href: "/services/ad-setup",
    label: "Paid Ad Setup & Scaling",
    shortLabel: "Paid Ad Setup",
    desc: "Meta, Google & TikTok ad setup, tracking & budgets",
  },
  {
    href: "/services/campaigns",
    label: "Brand Campaigns",
    shortLabel: "Brand Campaigns",
    desc: "Product launches, repositioning and getting noticed",
  },
  {
    href: "/services/creatives",
    label: "Marketing Creatives",
    shortLabel: "Marketing Creatives",
    desc: "Ad videos, hooks & visuals that lower ad costs",
  },
  {
    href: "/services/whatsapp-ai",
    label: "AI WhatsApp Sales Assistant",
    shortLabel: "AI WhatsApp Sales",
    desc: "24/7 AI WhatsApp sales, product lookup & follow-up",
  },
  {
    href: "/services/web-and-apps",
    label: "Websites & Apps",
    shortLabel: "Websites & Apps",
    desc: "Websites and digital products built to sell",
  },
];

const PRIMARY_MOBILE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/store", label: "Courses & Playbooks", highlight: true },
  { href: "/work", label: "Work & Results" },
  { href: "/about", label: "About Ajirenike" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Lock background page scroll cleanly while mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
        document.documentElement.style.overflow = "";
      };
    }
  }, [mobileOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6 sm:pt-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/12 bg-[#0A0A0A]/85 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6 sm:py-3">
          {/* .ajirenike Logo */}
          <BrandLogo
            size="sm"
            theme="light"
            onClick={() => setMobileOpen(false)}
          />

          {/* Centered Desktop Links */}
          <nav className="hidden items-center gap-7 md:flex">
            <Link
              href="/"
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                pathname === "/"
                  ? "text-[#FF5500]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors ${
                  pathname?.startsWith("/services")
                    ? "text-[#FF5500]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-[#FF5500]" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 top-full mt-3 w-[440px] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/15 bg-[#0D0D0D]/95 p-3 shadow-2xl backdrop-blur-2xl"
                  >
                    <div className="grid gap-1.5">
                      {SERVICE_LINKS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setServicesOpen(false)}
                          className="group rounded-xl p-3 transition-colors hover:bg-white/[0.06]"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-white group-hover:text-[#FF5500]">
                              {item.label}
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-white/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF5500]" />
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-white/55">
                            {item.desc}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/store"
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                pathname?.startsWith("/store") || pathname?.startsWith("/learn")
                  ? "text-[#FF5500]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Courses &amp; Store
            </Link>

            <Link
              href="/work"
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                pathname?.startsWith("/work")
                  ? "text-[#FF5500]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Work
            </Link>

            <Link
              href="/about"
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                pathname === "/about"
                  ? "text-[#FF5500]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              About
            </Link>
          </nav>

          {/* Right Desktop CTA */}
          <div className="hidden md:block">
            <Link
              href="/book"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FF5500] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#E64C00] hover:shadow-[0_0_24px_rgba(255,85,0,0.45)]"
            >
              Work With Me
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          {/* Sleek Compact Mobile Controls */}
          <div className="flex items-center gap-2.5 md:hidden">
            <Link
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="whitespace-nowrap rounded-full bg-[#FF5500] px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              Work With Me
            </Link>
            <button
              type="button"
              aria-label="Open Navigation Menu"
              onClick={() => setMobileOpen(true)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#FF5500]"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Native-App Mobile Navigation Sheet (Zero Background Scroll Bleed) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-[70] flex flex-col bg-[#0A0A0A] text-white md:hidden"
          >
            {/* Pinned Sheet Top Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <BrandLogo
                size="sm"
                theme="light"
                onClick={() => setMobileOpen(false)}
              />
              <button
                type="button"
                aria-label="Close Navigation Menu"
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Clean Internal Scrollable Content */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6">
              {/* Primary Pages Immediately Visible at Top — Sleek & Compact */}
              <div className="space-y-1">
                {PRIMARY_MOBILE_LINKS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname?.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                        isActive
                          ? "bg-[#FF5500]/15 text-[#FF5500]"
                          : item.highlight
                            ? "border border-[#FF5500]/30 bg-[#FF5500]/8 text-white"
                            : "bg-white/[0.03] text-white hover:bg-white/[0.06]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#FF5500]" />
                    </Link>
                  );
                })}
              </div>

              {/* Compact 2-Column Services Grid */}
              <div className="mt-7">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5500]">
                  Services
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {SERVICE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-colors hover:border-[#FF5500]"
                    >
                      <span className="text-xs font-bold leading-snug text-white">
                        {item.shortLabel}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#FF8C52]">
                        Explore <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Pinned Bottom Action Bar */}
            <div className="border-t border-white/10 bg-[#0D0D0D] px-5 py-4">
              <Link
                href="/book"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-5 py-3.5 text-sm font-bold text-white shadow-lg"
              >
                Apply to Work With Me
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <div className="mt-3 flex items-center justify-between text-xs text-white/55">
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Instagram ({SITE_CONFIG.handle})
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
