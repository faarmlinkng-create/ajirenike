import type { Metadata } from "next";

// Always the real domain, so canonicals never point at the *.netlify.app address.
export const SITE_URL = "https://ajirenike.com";

export const BRAND = {
  name: "Ajirenike",
  fullName: "Ajirenike Babatope",
  handle: "@Ajirenikebabatope",
  jobTitle: "Marketing Strategist & Business Builder",
  email: "bajirenike@gmail.com",
  instagram: "https://instagram.com/Ajirenikebabatope",
  tagline: "Marketing strategy and growth systems for founders in Nigeria and beyond",
  description:
    "Ajirenike is a Nigerian marketing strategist and business builder who helps founders get more customers, keep them, and grow revenue by connecting human psychology to what they sell. Over ₦2B in client revenue driven and 100,000+ customers acquired.",
  // Only list profiles that really exist. Add new ones here as they are created.
  sameAs: ["https://instagram.com/Ajirenikebabatope"],
  knowsAbout: [
    "Marketing strategy",
    "Customer acquisition",
    "Conversion optimisation",
    "Customer retention",
    "WhatsApp sales automation",
    "Paid advertising on Meta, Google and TikTok",
    "Brand campaigns",
    "Offer creation",
    "Buyer psychology",
    "Website and web app development",
  ],
} as const;

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
}

/** One place to build consistent title, canonical, Open Graph and Twitter tags. */
export function buildMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
  type = "website",
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const images = image ? [{ url: absoluteUrl(image) }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: BRAND.name,
      locale: "en_NG",
      type,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images ? { images: images.map((i) => i.url) } : {}),
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
