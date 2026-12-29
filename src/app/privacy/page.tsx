import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy | Ajirenike",
  description: "How Ajirenike collects, uses, and protects your information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] pb-20 pt-32 text-white">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
          LEGAL
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-white/55">
          Last updated: {new Date().getFullYear()}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-white/75 sm:text-base">
          <p>
            At {SITE_CONFIG.brandName}, your privacy matters. When you download
            a free guide, submit an application, or book a strategy session on
            this website, we collect only the information you voluntarily share
            (such as your name, email address, WhatsApp number, and business
            details).
          </p>
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              How We Use Your Information
            </h2>
            <p className="mt-2">
              We use your details solely to deliver the resources you requested,
              review your application, coordinate your booked strategy session,
              and send relevant marketing insights or updates you can
              unsubscribe from at any time.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              No Selling of Your Data
            </h2>
            <p className="mt-2">
              We never sell, rent, or trade your personal information to third
              parties. Payment processing is handled securely by trusted
              providers (such as Paystack or Stripe), and we never store your
              card details on our servers.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Contact &amp; Data Removal
            </h2>
            <p className="mt-2">
              To update or delete your information at any time, simply email{" "}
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
