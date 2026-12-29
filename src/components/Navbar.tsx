"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandLogo } from "./BrandLogo";

const SERVICE_LINKS = [
  {
    href: "/services/growth-system",
    label: "The Eight-Figure System (8FS)",
    desc: "End-to-end offers, ads, sales automation & retention",
  },
  {
    href: "/services/ad-setup",
    label: "Paid Ad Setup & Scaling",
    desc: "Meta, Google & TikTok ad setup, tracking & budgets",
  },
  {
    href: "/services/campaigns",
    label: "Brand Campaigns",
    desc: "Product launches, repositioning and getting noticed",
  },
  {
    href: "/services/creatives",
    label: "Marketing Creatives",
    desc: "Ad videos, hooks & visuals that lower ad costs",
  },
  {
    href: "/services/whatsapp-ai",
    label: "AI WhatsApp Sales Assistant",
    desc: "24/7 AI WhatsApp sales, product lookup & follow-up",
  },
  {
    href: "/services/web-and-apps",
    label: "Websites & Apps",
    desc: "Websites and digital products built to sell",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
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
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full -translate-x-1/2 pt-4"
                >
                  <div className="w-80 rounded-2xl border border-white/15 bg-[#111111]/95 p-2.5 shadow-2xl backdrop-blur-xl">
                    {SERVICE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setServicesOpen(false)}
                        className="group block rounded-xl p-3 transition-colors hover:bg-white/[0.06]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-white group-hover:text-[#FF5500]">
                            {item.label}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-white/30 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5500]" />
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-white/55">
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
              pathname === "/work"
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
            Book Growth Audit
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
            Book Audit
          </Link>
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#FF5500]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile App-Style Sheet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2.5 max-w-7xl overflow-hidden rounded-3xl border border-white/15 bg-[#0D0D0D]/95 p-5 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="space-y-5">
              <div>
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF5500]">
                  Services
                </p>
                <div className="space-y-2.5">
                  {SERVICE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5"
                    >
                      <div className="pr-3">
                        <div className="text-sm font-semibold text-white">
                          {item.label}
                        </div>
                        <div className="mt-0.5 text-xs leading-relaxed text-white/55">
                          {item.desc}
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                <Link
                  href="/store"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-[#FF5500]/40 bg-[#FF5500]/10 px-3 py-3 text-center text-xs font-bold text-[#FF8C52]"
                >
                  Courses
                </Link>
                <Link
                  href="/work"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-center text-xs font-semibold text-white"
                >
                  Results
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-center text-xs font-semibold text-white"
                >
                  About
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
