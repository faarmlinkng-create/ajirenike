import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  CheckCircle2,
  PlayCircle,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { STORE_PRODUCTS } from "@/lib/products";
import { getProductStory } from "@/lib/product-stories";
import { fetchLiveProductBySlug } from "@/lib/store-db";
import { ProductCheckoutBox } from "@/components/ProductCheckoutBox";
import { SalesDoodleExplainer } from "@/components/SalesDoodleExplainer";
import { SalesReviewsStrip } from "@/components/SalesImpactVisual";
import { OfferFaqAccordion } from "@/components/OfferFaqAccordion";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
} from "@/lib/seo";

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
  const product = await fetchLiveProductBySlug(slug);
  if (!product) return { title: "Product | Ajirenike" };
  return buildMetadata({
    title: `${product.title} | Ajirenike`,
    description: product.subtitle,
    path: `/store/${product.slug}`,
    image: product.image,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await fetchLiveProductBySlug(slug);
  if (!product) notFound();

  const isCourse = product.type === "video-course";
  const isFree = product.priceNGN === 0 && product.priceUSD === 0;
  const story = getProductStory(product.slug, product);

  const courseFaqs = [
    {
      question: isCourse
        ? "Can I watch online AND download the lessons to my phone?"
        : "How do I receive the PDF after paying?",
      answer: isCourse
        ? "Yes. As soon as your payment is confirmed, you get lifetime access to the online learning portal (with built-in knowledge quizzes) plus direct download links so you can study offline anywhere."
        : "Immediately. You get a direct download button on screen and an automatic email copy sent straight to your inbox so you never lose it.",
    },
    {
      question: "Can I pay via direct bank transfer instead of using my card?",
      answer:
        "Yes. In the order box below, simply switch to Bank Transfer, send your transfer, and enter your transfer reference or sender name. Once verified, your access link lands in your email and WhatsApp.",
    },
    {
      question: "Will this work for my specific industry or location?",
      answer:
        "Yes. Everything inside is built on real human buying psychology and practical systems used across skincare, real estate, consumer brands, e-commerce, and services in Nigeria, the UK, Canada, and Dubai.",
    },
    {
      question:
        "What if I finish this and want Ajirenike to build the system for my brand 1-on-1?",
      answer:
        "Inside the portal and your email, you always have a direct link to apply for 1-on-1 work whenever you are ready to scale faster.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8F7F4] text-[#0A0A0A]">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": isCourse ? "Course" : "Product",
            name: product.title,
            description: product.description,
            image: absoluteUrl(product.image),
            url: absoluteUrl(`/store/${product.slug}`),
            provider: { "@id": `${SITE_URL}/#business` },
            offers: {
              "@type": "Offer",
              price: product.priceNGN,
              priceCurrency: "NGN",
              availability: "https://schema.org/InStock",
              url: absoluteUrl(`/store/${product.slug}`),
            },
          },
          faqSchema(courseFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Courses & Playbooks", path: "/store" },
            { name: product.title, path: `/store/${product.slug}` },
          ]),
        ]}
      />
      {/* 1. THE PROMISE HERO */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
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
            {isFree ? (
              <a
                href={product.downloadUrl}
                download
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF5500] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#E64C00]"
              >
                Download Free PDF
                <ArrowDown className="h-4 w-4 shrink-0" />
              </a>
            ) : (
              <a
                href="#order-now"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF5500] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#E64C00]"
              >
                Buy Now
                <ArrowDown className="h-4 w-4 shrink-0" />
              </a>
            )}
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

      {/* 2. UNIQUE PRODUCT STORY & PAIN MIRROR + 3. ROOT CAUSE + 4. COST + 5. DOODLE */}
      <section className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
        <h2 className="font-display text-2xl font-bold leading-snug text-[#0A0A0A] sm:text-4xl">
          {story.openingHeadline}
        </h2>

        <div className="mt-4 space-y-4 text-[15px] leading-[1.85] text-[#2A2A2A] sm:text-base">
          {story.openingParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-7 space-y-2.5">
          {story.painQuestions.map((q) => (
            <div
              key={q}
              className="flex items-start gap-3 rounded-xl border border-[#0A0A0A]/10 bg-white p-4 text-sm leading-relaxed text-[#222222]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
              <span>{q}</span>
            </div>
          ))}
        </div>

        {/* 3. Root Cause */}
        <div className="mt-9 border-t border-[#0A0A0A]/10 pt-8">
          <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
            {story.rootCauseHeadline}
          </h3>
          <div className="mt-3 space-y-3 text-[15px] leading-[1.85] text-[#2A2A2A] sm:text-base">
            {story.rootCauseParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        {/* 4. Cost of Waiting */}
        <div className="mt-7 rounded-2xl border border-red-200 bg-white p-6">
          <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
            What waiting another 3 months quietly costs you:
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-[#3A3A3A]">
            {story.costOfWaitingItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <a
            href="#order-now"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF5500] px-6 py-3 text-sm font-bold text-white hover:bg-[#E64C00]"
          >
            Buy Now
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>

        {/* 5. Custom Hand-Drawn Doodle */}
        <div className="my-9">
          <SalesDoodleExplainer
            leftTop={story.doodle.leftTop}
            leftBottom={story.doodle.leftBottom}
            arrowLabel={story.doodle.arrowLabel}
            rightTop={story.doodle.rightTop}
            rightBottom={story.doodle.rightBottom}
            caption={story.doodle.caption}
          />
        </div>

        {/* 6. EVERYTHING INSIDE + 7. IMPLEMENTATION ROADMAP */}
        <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            WHAT IS INSIDE
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
            So instead of leaving you with vague theory, here is everything you
            get inside {product.title}:
          </h2>

          {isCourse && product.modules ? (
            <div className="mt-5 space-y-3">
              {product.modules.map((mod) => (
                <div
                  key={mod.id}
                  className="flex items-start gap-3 rounded-xl bg-[#F8F7F4] p-4"
                >
                  <span className="mt-0.5 rounded bg-[#0A0A0A] px-2 py-0.5 text-[11px] font-bold text-white">
                    {mod.number}
                  </span>
                  <div>
                    <p className="font-display text-base font-bold text-[#0A0A0A]">
                      {mod.title}{" "}
                      <span className="text-xs font-normal text-[#666666]">
                        ({mod.duration})
                      </span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
                      {mod.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            product.chapters && (
              <div className="mt-5 space-y-3">
                {product.chapters.map((ch) => (
                  <div key={ch.number} className="rounded-xl bg-[#F8F7F4] p-4">
                    <p className="font-display text-base font-bold text-[#0A0A0A]">
                      <span className="mr-1.5 text-[#FF5500]">
                        {ch.number}.
                      </span>
                      {ch.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
                      {ch.detail}
                    </p>
                  </div>
                ))}
              </div>
            )
          )}

          <div className="mt-6 border-t border-[#0A0A0A]/10 pt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF5500]">
              What you walk away able to do right away:
            </p>
            <ul className="mt-3 space-y-2">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-[#222222]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 7. Implementation Roadmap */}
        <div className="mt-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            YOUR STEP-BY-STEP PLAN
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
            {story.roadmapTitle}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {story.roadmapSteps.map((step) => (
              <div
                key={step.phase}
                className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-5 shadow-sm"
              >
                <span className="inline-block rounded-md bg-[#FF5500]/10 px-2.5 py-1 text-[11px] font-bold text-[#FF5500]">
                  {step.phase}
                </span>
                <h3 className="font-display mt-3 text-base font-bold text-[#0A0A0A]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A4A4A]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 8. REAL BUYER REVIEWS */}
        <div className="mt-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            REVIEWS FROM FOUNDERS
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
            What happens when people apply this.
          </h2>
          <div className="mt-5">
            <SalesReviewsStrip variant="store" />
          </div>
        </div>

        {/* 9. HOW TO GET STARTED */}
        <div className="mt-12 border-t border-[#0A0A0A]/10 pt-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            HOW TO GET STARTED
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-[#0A0A0A]">
            Three simple steps to start today.
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Choose Pay Online or Bank Transfer",
                detail:
                  "Scroll to the order box below and pick whichever payment method is easiest for you.",
              },
              {
                step: "02",
                title: "Get Your Access Link in Your Email",
                detail: isCourse
                  ? "Receive immediate access to watch online, download offline, and take every quiz."
                  : "Receive your instant PDF download right on screen and in your inbox.",
              },
              {
                step: "03",
                title: "Apply Directly to Your Business",
                detail:
                  "Use the frameworks immediately, and apply for 1-on-1 help anytime you want to scale faster.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-5"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0A0A0A] text-xs font-bold text-[#FF5500]">
                  {s.step}
                </span>
                <h3 className="font-display mt-3 text-sm font-bold text-[#0A0A0A]">
                  {s.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A]">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 10. WHO IT IS FOR / WHO SHOULD WAIT */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#FF5500]/35 bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
              MADE FOR YOU IF
            </p>
            <ul className="mt-3 space-y-2.5">
              {product.whoItIsFor.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-[#222222]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
              DO NOT BUY THIS IF
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-[#555555]">
              <li className="flex items-start gap-2">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#999999]" />
                <span>
                  You are looking for a magic button without applying what you
                  learn.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#999999]" />
                <span>
                  You prefer hoarding courses instead of taking action this
                  week.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 11. OFFER-SPECIFIC FAQ */}
        <div className="mt-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            COMMON QUESTIONS
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-[#0A0A0A]">
            Quick answers before you order.
          </h2>
          <div className="mt-4">
            <OfferFaqAccordion faqs={courseFaqs} />
          </div>
        </div>
      </section>

      {/* 12. DEDICATED CLEAN ORDER / PAYMENT SECTION AT THE BOTTOM */}
      <section
        id="order-now"
        className="bg-[#0A0A0A] pb-24 pt-12 text-white sm:py-16"
      >
        <div className="mx-auto max-w-xl px-6 sm:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              <ShieldCheck className="h-4 w-4" />
              GET INSTANT ACCESS
            </div>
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

      <StickyMobileCta
        label={product.title}
        sublabel={
          isFree
            ? "100% Free PDF · 1-Click Download"
            : `₦${product.priceNGN.toLocaleString()} / $${product.priceUSD}`
        }
        ctaText={isFree ? "Download Free" : "Buy Now"}
        href={isFree ? product.downloadUrl : "#order-now"}
      />
    </main>
  );
}
