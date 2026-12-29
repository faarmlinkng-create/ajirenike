import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowDown,
  CheckCircle2,
  PlayCircle,
  AlertCircle,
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

const PAIN_QUESTIONS = [
  "Do you post every week and boost ads, only to get 'how much?' DMs that go quiet the second you send your price?",
  "Do you watch competitors with weaker products somehow sell out while your good product sits on the shelf?",
  "Do you feel tired of replying to random messages from morning to night with very little real cash to show for it?",
  "Have you tried watching random free videos online, yet nothing connects into one simple plan you can follow?",
];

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
      {/* 1. DIRECT-RESPONSE HERO (CLEAN BUTTON ONLY — NO FORM CLUTTERING THE TOP) */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-10 pt-24 text-white sm:pb-14 sm:pt-32">
        <img
          src={product.image}
          alt={product.title}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/60" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-8">
          <Link
            href="/store"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/65 hover:text-[#FF5500]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Courses &amp; Playbooks
          </Link>

          <h1 className="font-display mt-4 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            {product.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {product.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#order-now"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF5500] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#E64C00]"
            >
              Buy Now
              <ArrowDown className="h-4 w-4 shrink-0" />
            </a>
            {isCourse && (
              <Link
                href={`/learn/${product.slug}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/[0.06] px-5 py-3.5 text-sm font-bold text-white hover:border-[#FF5500]"
              >
                <PlayCircle className="h-4 w-4 text-[#FF5500]" />
                Preview Course
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 2. "ARE YOU TIRED OF..." PAIN MIRROR (DIRECT-RESPONSE HOOK) */}
      <section className="mx-auto max-w-4xl px-6 py-10 sm:px-8 sm:py-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
          BE HONEST WITH YOURSELF
        </p>
        <h2 className="font-display mt-2 text-2xl font-bold leading-snug text-[#0A0A0A] sm:text-4xl">
          Are you tired of having a great product and still guessing where your
          next sale will come from?
        </h2>

        <div className="mt-5 space-y-3">
          {PAIN_QUESTIONS.map((q) => (
            <div
              key={q}
              className="flex items-start gap-3 rounded-xl border border-[#0A0A0A]/10 bg-white p-4 text-sm leading-relaxed text-[#222222]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
              <span>{q}</span>
            </div>
          ))}
        </div>

        <p className="mt-5 text-[15px] leading-[1.8] text-[#2A2A2A] sm:text-base">
          If you nodded yes to even two of those,{" "}
          <strong className="text-[#0A0A0A]">you are not alone.</strong> Most
          founders think they have a product problem or a traffic problem. Trust
          me, after helping brands cross over ₦2 billion in revenue, I can tell
          you that 9 times out of 10 it is a{" "}
          <strong className="text-[#0A0A0A]">
            buyer psychology and offer problem.
          </strong>
        </p>

        <div className="mt-6">
          <a
            href="#order-now"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF5500] px-6 py-3 text-sm font-bold text-white hover:bg-[#E64C00]"
          >
            Buy Now
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>

        {/* 3. HAND-DRAWN DOODLE EXPLAINING THE ROOT CAUSE & FIX */}
        <div className="my-8">
          <SalesDoodleExplainer
            leftTop="Boosting Posts"
            leftBottom="'How Much?' DMs"
            arrowLabel="What Changes"
            rightTop="Clear Psychology"
            rightBottom="Daily Paying Buyers"
            caption="Once you fix how people see your offer, selling stops feeling like begging."
          />
        </div>

        {/* 4. REAL BUYER REVIEWS RIGHT IN THE MIDDLE OF THE PAGE */}
        <div className="my-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            REAL FEEDBACK FROM FOUNDERS
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
            What happens when people actually apply this.
          </h2>
          <div className="mt-5">
            <SalesReviewsStrip variant="store" />
          </div>
        </div>

        {/* 5. WHAT IS INSIDE + WHO IT IS FOR */}
        <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 shadow-sm sm:p-7">
          <h2 className="font-display text-xl font-bold text-[#0A0A0A] sm:text-2xl">
            Everything you get inside {product.title}:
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
                    <p className="mt-0.5 text-xs text-[#555555]">{ch.detail}</p>
                  </div>
                ))}
              </div>
            )
          )}

          <div className="mt-5 border-t border-[#0A0A0A]/10 pt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF5500]">
              Built for you if:
            </p>
            <ul className="mt-2.5 space-y-2">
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
      </section>

      {/* 6. DEDICATED CLEAN ORDER / PAYMENT SECTION AT THE BOTTOM */}
      <section
        id="order-now"
        className="bg-[#0A0A0A] py-12 text-white sm:py-16"
      >
        <div className="mx-auto max-w-xl px-6 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              GET INSTANT ACCESS
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-4xl">
              Order {product.title} Below
            </h2>
            <p className="mt-2 text-xs text-white/70 sm:text-sm">
              Pay online with Paystack or make a direct bank transfer. Your
              access link goes straight to your email.
            </p>
          </div>

          <div className="mt-6">
            <ProductCheckoutBox product={product} />
          </div>
        </div>
      </section>
    </main>
  );
}
