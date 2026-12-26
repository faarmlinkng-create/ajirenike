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
    label: "The Growth System",
    desc: "Acquisition, Conversion and Retention built as one engine",
  },
  {
    href: "/services/campaigns",
    label: "Campaign Architecture",
    desc: "Product launches, repositioning and brand awareness",
  },
  {
    href: "/services/branded-media",
    label: "Branded Media Studio",
    desc: "Organic media brands like Locari and The City",
  },
  {
    href: "/services/web-and-apps",
    label: "Web & App Engineering",
    desc: "Interactive websites and custom web applications",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/12 bg-[#0A0A0A]/80 px-5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6">
        {/* .ajirenike Logo */}
        <BrandLogo size="md" theme="light" onClick={() => setMobileOpen(false)} />

        {/* Centered Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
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
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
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
                        <p className="mt-0.5 text-xs text-white/55">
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
            href="/work"
            className={`text-sm font-medium transition-colors ${
              pathname === "/work"
                ? "text-[#FF5500]"
                : "text-white/80 hover:text-white"
            }`}
          >
            Work
          </Link>

          <Link
            href="/about"
            className={`text-sm font-medium transition-colors ${
              pathname === "/about"
                ? "text-[#FF5500]"
                : "text-white/80 hover:text-white"
            }`}
          >
            About
          </Link>
        </nav>

        {/* Right CTA */}
        <div className="hidden md:block">
          <Link
            href="/book"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#FF5500] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#E64C00] hover:shadow-[0_0_24px_rgba(255,85,0,0.45)]"
          >
            Book Growth Audit
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-3xl border border-white/15 bg-[#0D0D0D]/95 p-5 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="space-y-5">
              <div>
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-[#FF5500]">
                  Services
                </p>
                <div className="space-y-2">
                  {SERVICE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
                    >
                      <div className="text-sm font-semibold text-white">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-xs text-white/55">
                        {item.desc}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
                <Link
                  href="/work"
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-semibold text-white/90"
                >
                  Work &amp; Results
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-semibold text-white/90"
                >
                  About Tope
                </Link>
                <Link
                  href="/book"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5500] px-6 py-3.5 text-sm font-semibold text-white"
                >
                  Apply for a Paid Growth Audit
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
