import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowDown,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";
import { STORE_PRODUCTS } from "@/lib/products";
import { getLiveProductBySlug } from "@/lib/store-db";
import { ProductCheckoutBox } from "@/components/ProductCheckoutBox";
import { SalesDoodleExplainer } from "@/components/SalesDoodleExplainer";
import { SalesReviewsStrip } from "@/components/SalesImpactVisual";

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
    title: `${product.title} | Ajirenike`,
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

  return (
    <main className="min-h-screen bg-[#F8F7F4] text-[#0A0A0A]">
      {/* 1. TIGHT, DIRECT SALES HERO */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-10 pt-24 text-white sm:pb-14 sm:pt-32">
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
            All Courses &amp; Playbooks
          </Link>

          <h1 className="font-display mt-4 max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            {product.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {product.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#checkout"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF5500] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#E64C00]"
            >
              Buy Now
              <ArrowDown className="h-4 w-4 shrink-0" />
            </a>
            {isCourse && (
              <Link
                href={`/learn/${product.slug}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white hover:border-[#FF5500]"
              >
                <PlayCircle className="h-4 w-4 text-[#FF5500]" />
                Preview Course
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 2. STORY-DRIVEN DIRECT RESPONSE BODY + STICKY CHECKOUT */}
      <section className="mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Conversational Story -> Doodle -> What You Learn */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-4 text-[15px] leading-[1.8] text-[#2A2A2A] sm:text-base">
              <p className="font-display text-2xl font-bold leading-snug text-[#0A0A0A]">
                Be honest with yourself for one minute.
              </p>
              <p>
                You know your product is good. You know that once somebody
                actually buys from you, they love it. Yet you still find
                yourself posting every week, boosting ads, and getting random
                &ldquo;how much?&rdquo; messages that go quiet the moment you
                mention your price.
              </p>
              <p>
                Trust me, it is not because people do not have money. It is
                because nobody showed you how to connect your offer to how real
                buyers actually think. I built{" "}
                <strong className="text-[#0A0A0A]">{product.title}</strong> to
                hand you that exact system in plain, simple steps you can use
                today.
              </p>
            </div>

            {/* Hand-Drawn Visual Doodle Inside the Story */}
            <SalesDoodleExplainer
              leftTop="Boosting Posts"
              leftBottom="Price Questions"
              arrowLabel="Inside This Guide"
              rightTop="Buyer Psychology"
              rightBottom="Ready Buyers Daily"
              caption="Simple lessons you can watch, download, and apply immediately."
            />

            {/* Compact Breakdown of What They Get */}
            <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-5 sm:p-6">
              <h2 className="font-display text-lg font-bold text-[#0A0A0A]">
                Here is what you will learn inside:
              </h2>

              {isCourse && product.modules ? (
                <div className="mt-4 space-y-2.5">
                  {product.modules.map((mod) => (
                    <div
                      key={mod.id}
                      className="flex items-start gap-3 rounded-xl bg-[#F8F7F4] px-4 py-3"
                    >
                      <span className="mt-0.5 rounded bg-[#0A0A0A] px-2 py-0.5 text-[11px] font-bold text-white">
                        {mod.number}
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-[#0A0A0A]">
                          {mod.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#555555]">
                          {mod.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                product.chapters && (
                  <div className="mt-4 space-y-2.5">
                    {product.chapters.map((ch) => (
                      <div
                        key={ch.number}
                        className="rounded-xl bg-[#F8F7F4] px-4 py-3"
                      >
                        <p className="font-display text-sm font-bold text-[#0A0A0A]">
                          <span className="mr-1.5 text-[#FF5500]">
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
                )
              )}
            </div>

            {/* Who It Is For */}
            <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-5 sm:p-6">
              <h2 className="font-display text-lg font-bold text-[#0A0A0A]">
                This is for you if:
              </h2>
              <ul className="mt-3 space-y-2">
                {product.whoItIsFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#333333]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Clean Sticky Checkout */}
          <div id="checkout" className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <ProductCheckoutBox product={product} />
            </div>
          </div>
        </div>

        {/* 3. BUYER REVIEWS */}
        <div className="mt-10 border-t border-[#0A0A0A]/10 pt-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            REVIEWS
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
            What founders say after going through it.
          </h2>
          <div className="mt-5">
            <SalesReviewsStrip variant="store" />
          </div>
        </div>
      </section>
    </main>
  );
}
