import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowDown,
  BookOpen,
  CheckCircle2,
  Download,
  GraduationCap,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import { STORE_PRODUCTS } from "@/lib/products";
import { getLiveProductBySlug } from "@/lib/store-db";
import { ProductCheckoutBox } from "@/components/ProductCheckoutBox";
import {
  BeforeAfterCostCards,
  SalesImpactChart,
  SalesReviewsStrip,
} from "@/components/SalesImpactVisual";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return STORE_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getLiveProductBySlug(slug);
  if (!product) return { title: "Product | Ajirenike" };
  return {
    title: `${product.title} | Ajirenike Store`,
    description: product.subtitle,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getLiveProductBySlug(slug);
  if (!product) notFound();

  const isCourse = product.type === "video-course";

  const pains = [
    "Boosting posts and hoping for sales without knowing why people scroll past.",
    "Watching competitors with weaker products outsell you every single week.",
    "Spending hours watching random free tips that never connect into one clear system.",
  ];

  const gains = product.highlights;

  return (
    <main className="min-h-screen bg-[#F8F7F4] text-[#0A0A0A]">
      {/* 1. HIGH-CONVERTING SALES HERO */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-14 pt-28 text-white sm:pb-20 sm:pt-36">
        <img
          src={product.image}
          alt={product.title}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/60" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
          <Link
            href="/store"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/65 transition-colors hover:text-[#FF5500]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Courses &amp; Playbooks
          </Link>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            {product.badge}
          </p>
          <h1 className="font-display mt-2.5 max-w-3xl text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            {product.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {product.subtitle}
          </p>

          {/* Instant Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#checkout"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF5500] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#E64C00]"
            >
              {isCourse ? "Get Instant Course Access" : "Get Instant PDF Access"}
              <ArrowDown className="h-4 w-4 shrink-0" />
            </a>
            {isCourse && (
              <Link
                href={`/learn/${product.slug}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/[0.06] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#FF5500]"
              >
                <PlayCircle className="h-4 w-4 text-[#FF5500]" />
                Preview Learning Portal
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 2. SALES STORY, VISUAL IMPACT & CHECKOUT */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Visual Sales Breakdown */}
          <div className="space-y-8 lg:col-span-7">
            {/* Before vs After Pain & Gain */}
            <BeforeAfterCostCards pains={pains} gains={gains} />

            {/* Visual Results Chart */}
            <SalesImpactChart
              title="Why founders apply this right away"
              rows={[
                {
                  label: "Clarity on Offer & Positioning",
                  beforeLabel: "Guessing (20%)",
                  beforePct: 22,
                  afterLabel: "Crystal Clear (94%)",
                  afterPct: 94,
                },
                {
                  label: "Ad & Content Conversion Efficiency",
                  beforeLabel: "Random Boosts (18%)",
                  beforePct: 20,
                  afterLabel: "Buyer Psychology (85%)",
                  afterPct: 85,
                },
              ]}
            />

            {/* Compact Curriculum / Chapters */}
            {isCourse && product.modules ? (
              <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-[#0A0A0A]">
                    What Is Inside This Course
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF5500]/10 px-3 py-1 text-xs font-bold text-[#FF5500]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Watch Online · Download · Quiz
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {product.modules.map((mod) => (
                    <div
                      key={mod.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0A0A0A]/8 bg-[#F8F7F4] px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="rounded-md bg-[#0A0A0A] px-2 py-0.5 text-[11px] font-bold text-white">
                          {mod.number}
                        </span>
                        <span className="font-display text-sm font-bold text-[#0A0A0A] sm:text-base">
                          {mod.title}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#555555]">
                        <span>{mod.duration}</span>
                        <span>·</span>
                        <Download className="h-3 w-3 text-[#FF5500]" />
                        <span>Quiz</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              product.chapters && (
                <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-[#FF5500]" />
                    <h2 className="font-display text-xl font-bold text-[#0A0A0A]">
                      Inside This Playbook
                    </h2>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {product.chapters.map((ch) => (
                      <div
                        key={ch.number}
                        className="rounded-xl border border-[#0A0A0A]/8 bg-[#F8F7F4] px-4 py-3"
                      >
                        <p className="font-display text-sm font-bold text-[#0A0A0A]">
                          <span className="mr-2 text-[#FF5500]">
                            {ch.number}.
                          </span>
                          {ch.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#555555]">
                          {ch.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}

            {/* Who It Is For */}
            <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#0A0A0A]">
                Made specifically for you if...
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {product.whoItIsFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#333333]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Sticky 2-Option Checkout (Paystack + Bank Transfer) */}
          <div id="checkout" className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <ProductCheckoutBox product={product} />

              <div className="mt-4 rounded-xl border border-[#0A0A0A]/10 bg-white p-4 text-xs leading-relaxed text-[#444444]">
                <p className="flex items-center gap-1.5 font-bold text-[#0A0A0A]">
                  <ShieldCheck className="h-4 w-4 text-[#FF5500]" />
                  Instant Support &amp; 1-on-1 Path
                </p>
                <p className="mt-1">
                  Every buyer gets direct email delivery plus a clear path to
                  apply for 1-on-1 strategy with Ajirenike whenever you are
                  ready to scale faster.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. REAL STUDENT & BUYER REVIEWS */}
        <div className="mt-14 border-t border-[#0A0A0A]/10 pt-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            WHAT BUYERS &amp; FOUNDERS ARE SAYING
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-4xl">
            Real feedback from founders applying this.
          </h2>
          <div className="mt-6">
            <SalesReviewsStrip variant="store" />
          </div>
        </div>
      </section>
    </main>
  );
}
