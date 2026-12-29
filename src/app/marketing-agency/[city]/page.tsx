import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { CITY_PAGES, getCityBySlug } from "@/lib/cities";
import { SERVICES } from "@/lib/content";
import { SERVICE_SLUGS } from "@/lib/config";
import {
  BRAND,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { MagneticButton } from "@/components/MagneticButton";
import { OfferFaqAccordion } from "@/components/OfferFaqAccordion";

export function generateStaticParams() {
  return CITY_PAGES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const page = getCityBySlug(city);
  if (!page) return { title: "Not Found | Ajirenike" };
  return buildMetadata({
    title: `Marketing Agency in ${page.name}, Nigeria | Ajirenike`,
    description: page.metaDescription,
    path: `/marketing-agency/${page.slug}`,
    image: page.image,
  });
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const page = getCityBySlug(city);
  if (!page) notFound();

  const url = absoluteUrl(`/marketing-agency/${page.slug}`);
  const otherCities = CITY_PAGES.filter((c) => c.slug !== page.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": ["Service", "LocalBusiness"],
    "@id": `${url}#service`,
    name: `Ajirenike — Marketing Agency in ${page.name}, Nigeria`,
    serviceType: "Marketing Agency & Growth Systems",
    description: page.metaDescription,
    url,
    image: absoluteUrl("/images/ajirenike-portrait.jpg"),
    email: BRAND.email,
    provider: { "@id": `${absoluteUrl("/")}#business` },
    address: {
      "@type": "PostalAddress",
      addressLocality: page.name,
      addressRegion: page.state,
      addressCountry: "NG",
    },
    areaServed: {
      "@type": "City",
      name: page.name,
      containedInPlace: { "@type": "AdministrativeArea", name: page.state },
    },
  };

  return (
    <div className="overflow-x-clip">
      <JsonLd
        data={[
          serviceSchema,
          faqSchema(page.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Marketing Agency", path: "/marketing-agency" },
            { name: page.name, path: `/marketing-agency/${page.slug}` },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
        <img
          src={page.image}
          alt={`Marketing for businesses in ${page.name}`}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/60" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            <MapPin className="h-3.5 w-3.5" />
            {page.name}, {page.state}
          </p>

          <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            Marketing Agency in {page.name}, Nigeria
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-xl">
            {page.heroLine}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <MagneticButton href="/book" variant="primary">
              Work With Me
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
            <MagneticButton href="/store" variant="outline-light">
              Get the Free Guides
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-[#F8F7F4] py-12 text-[#0A0A0A] sm:py-16">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="space-y-4 text-[15px] leading-[1.85] text-[#2A2A2A] sm:text-base">
            {page.intro.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <h2 className="font-display mt-10 text-2xl font-bold leading-snug text-[#0A0A0A] sm:text-4xl">
            What I see with {page.name} businesses.
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {page.localReality.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-5 shadow-sm"
              >
                <h3 className="font-display text-base font-bold text-[#0A0A0A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* How I help */}
          <h2 className="font-display mt-12 text-2xl font-bold leading-snug text-[#0A0A0A] sm:text-4xl">
            How I can help your {page.name} business grow.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.85] text-[#2A2A2A] sm:text-base">
            Every business is different, so we always start with a conversation
            about your product, your buyers and your numbers. From there, these
            are the ways I can help:
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {SERVICE_SLUGS.map((slug) => {
              const s = SERVICES[slug];
              return (
                <Link
                  key={slug}
                  href={`/services/${slug}`}
                  className="group flex items-start justify-between gap-3 rounded-2xl border border-[#0A0A0A]/10 bg-white p-4 transition-colors hover:border-[#FF5500]"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-[#0A0A0A] group-hover:text-[#FF5500]">
                      {s.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#555555]">
                      {s.summary}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#999999] group-hover:text-[#FF5500]" />
                </Link>
              );
            })}
          </div>

          {/* Who + Areas */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[#FF5500]/35 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                BUSINESSES I WORK WITH IN {page.name.toUpperCase()}
              </p>
              <ul className="mt-4 space-y-2.5">
                {page.businessTypes.map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-2.5 text-sm text-[#222222]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
                AREAS I SERVE IN AND AROUND {page.name.toUpperCase()}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {page.areas.map((a) => (
                  <span
                    key={a}
                    className="rounded-lg bg-[#F8F7F4] px-3 py-1.5 text-xs font-semibold text-[#333333]"
                  >
                    {a}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#666666]">
                I work remotely with founders across {page.name} and the rest of
                Nigeria, through video calls and WhatsApp.
              </p>
            </div>
          </div>

          {/* Proof */}
          <div className="mt-10 rounded-2xl bg-[#0A0A0A] p-6 text-white sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              WHO I HAVE HELPED
            </p>
            <p className="font-display mt-2 text-xl font-bold sm:text-2xl">
              Over ₦2B in client revenue driven and 100,000+ customers
              acquired.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              From LeadDyamond&apos;s ₦500M+ in revenue, to a ₦75M property
              closed for Adeyemi Homes &amp; Properties, to building Locari and
              the Theecittii media brand past 100,000 organic views.
            </p>
            <Link
              href="/work"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#FF5500] hover:underline"
            >
              Read the brand stories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* FAQ */}
          <div className="mt-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              QUESTIONS FROM {page.name.toUpperCase()} FOUNDERS
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              Quick answers before you apply.
            </h2>
            <div className="mt-5">
              <OfferFaqAccordion faqs={page.faqs} />
            </div>
          </div>

          {/* Final CTA */}
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#FF5500] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold">
                Ready to build a system that sells for you in {page.name}?
              </h2>
              <p className="mt-1.5 text-sm text-white/90">
                I only work with 5 brands every month, so apply early.
              </p>
            </div>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#0A0A0A] px-6 py-3.5 text-sm font-bold text-white hover:bg-white hover:text-[#0A0A0A]"
            >
              Work With Me
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          {/* Other cities */}
          <div className="mt-10 border-t border-[#0A0A0A]/10 pt-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
              ALSO SERVING
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {otherCities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/marketing-agency/${c.slug}`}
                  className="rounded-xl border border-[#0A0A0A]/12 bg-white px-4 py-2 text-xs font-bold text-[#0A0A0A] hover:border-[#FF5500] hover:text-[#FF5500]"
                >
                  Marketing in {c.name} →
                </Link>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#777777]">
              {BRAND.name} · {BRAND.jobTitle}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
