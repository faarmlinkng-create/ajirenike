import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Download,
  GraduationCap,
  PlayCircle,
} from "lucide-react";
import { STORE_PRODUCTS } from "@/lib/products";
import { getLiveProductBySlug } from "@/lib/store-db";
import { ProductCheckoutBox } from "@/components/ProductCheckoutBox";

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

  return (
    <main className="min-h-screen bg-[#F8F7F4] text-[#0A0A0A]">
      {/* Dark Header */}
      <section className="bg-[#0A0A0A] pb-14 pt-28 text-white sm:pb-16 sm:pt-32">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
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
          <h1 className="font-display mt-2.5 max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            {product.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-lg">
            {product.description}
          </p>
        </div>
      </section>

      {/* Main Content + Sticky Checkout */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Curriculum / Chapters & Fit */}
          <div className="space-y-8 lg:col-span-7">
            {/* Highlights */}
            <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#0A0A0A]">
                What you get immediately
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {product.highlights.map((item) => (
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

            {/* Course Modules OR PDF Chapters */}
            {isCourse && product.modules ? (
              <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-[#0A0A0A]">
                    Inside This Video Course
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF5500]/10 px-3 py-1 text-xs font-bold text-[#FF5500]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {product.modules.length} Modules + Quizzes
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {product.modules.map((mod) => (
                    <div
                      key={mod.id}
                      className="rounded-xl border border-[#0A0A0A]/10 bg-[#F8F7F4] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="rounded-md bg-[#0A0A0A] px-2 py-0.5 text-[11px] font-bold text-white">
                            {mod.number}
                          </span>
                          <h3 className="font-display text-base font-bold text-[#0A0A0A]">
                            {mod.title}
                          </h3>
                        </div>
                        <span className="text-xs font-semibold text-[#666666]">
                          {mod.duration}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
                        {mod.summary}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] font-semibold text-[#555555]">
                        <span className="inline-flex items-center gap-1">
                          <PlayCircle className="h-3.5 w-3.5 text-[#FF5500]" />
                          Watch Online
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Download className="h-3.5 w-3.5 text-[#FF5500]" />
                          Downloadable
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GraduationCap className="h-3.5 w-3.5 text-[#FF5500]" />
                          {mod.quiz.length} Quiz Question
                          {mod.quiz.length > 1 ? "s" : ""}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              product.chapters && (
                <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 sm:p-7">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-[#FF5500]" />
                    <h2 className="font-display text-xl font-bold text-[#0A0A0A]">
                      Inside This Playbook
                    </h2>
                  </div>
                  <div className="mt-5 space-y-3">
                    {product.chapters.map((ch) => (
                      <div
                        key={ch.number}
                        className="rounded-xl border border-[#0A0A0A]/10 bg-[#F8F7F4] p-4"
                      >
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5500]">
                          Chapter {ch.number}
                        </p>
                        <h3 className="font-display mt-1 text-base font-bold text-[#0A0A0A]">
                          {ch.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
                          {ch.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}

            {/* Who It Is For */}
            <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#0A0A0A]">
                Who I built this for
              </h2>
              <ul className="mt-4 space-y-2.5">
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

          {/* Right: Sticky Checkout Box */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <ProductCheckoutBox product={product} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
