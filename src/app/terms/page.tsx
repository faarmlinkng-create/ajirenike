import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service | Ajirenike",
  description: "Terms for using Ajirenike resources and booking sessions.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] pb-20 pt-32 text-white">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
          LEGAL
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-white/55">
          Last updated: {new Date().getFullYear()}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-white/75 sm:text-base">
          <p>
            By accessing this website, downloading any guide, or booking a
            strategy session with {SITE_CONFIG.brandName}, you agree to these
            simple terms.
          </p>
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Strategy Session Booking &amp; Fee Policy
            </h2>
            <p className="mt-2">
              The 90-Day Growth Strategy Session fee reserves dedicated 1-on-1
              time, your custom 90-Day Growth Map PDF, and your Do-It-Yourself
              Execution Guide. Because preparation begins immediately, the
              booking fee is non-refundable for no-shows or late cancellations,
              and 100% of the fee can be credited toward a monthly engagement
              started within 14 days of your session.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Results Disclaimer
            </h2>
            <p className="mt-2">
              Client case studies and figures shared on this site represent real
              past engagements. Business results depend on your product, market,
              execution, and ad budget, and no specific revenue figure is
              guaranteed.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Questions
            </h2>
            <p className="mt-2">
              Reach out anytime at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-[#FF5500] underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Link
            href="/"
            className="text-sm font-semibold text-[#FF5500] hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
